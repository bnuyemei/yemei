#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
docx_layout_guard.py —— 检查 / 修复「WPS 保存后只剩第一页和最后一页」的排版损坏

问题特征（WPS 走旧版布局引擎保存时产生）：
  1. 几乎所有段落被写入 <w:framePr w:wrap="auto" w:vAnchor="margin" w:hAnchor="text" w:y="1"/>
     → 全篇变成浮动文本框，分页计算失效，预览只能渲染首页和末页
  2. 粘贴的截图被存成 VML <w:pict><v:shape o:spt="75"><v:imagedata/></w:pict>
     → 部分预览器/转换器直接丢弃，图片显示空白

用法：
  python docx_layout_guard.py check  a.docx [b.docx ...]
  python docx_layout_guard.py fix    a.docx            # 自动备份到 .cache/docx_backup/
  python docx_layout_guard.py fix    a.docx -o out.docx
"""
import io
import os
import re
import sys
import time
import zipfile

DRAWING_TMPL = (
    '<w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0">'
    '<wp:extent cx="{cx}" cy="{cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/>'
    '<wp:docPr id="{id}" name="{name}"/><wp:cNvGraphicFramePr/>'
    '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
    '<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">'
    '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">'
    '<pic:nvPicPr><pic:cNvPr id="{id}" name="{name}"/><pic:cNvPicPr/></pic:nvPicPr>'
    '<pic:blipFill><a:blip r:embed="{rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>'
    '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>'
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>'
    '</a:graphicData></a:graphic></wp:inline></w:drawing>'
)


def _read(path):
    with zipfile.ZipFile(path) as z:
        return z.read('word/document.xml').decode('utf-8')


def _app_info(path):
    """返回 (Documents 无意义) -> app 名称、pages 数、lastModifiedBy"""
    info = {'app': None, 'pages': None, 'by': None}
    try:
        with zipfile.ZipFile(path) as z:
            app = z.read('docProps/app.xml').decode('utf-8')
            core = z.read('docProps/core.xml').decode('utf-8')
        m = re.search(r'<Application>(.*?)</Application>', app)
        info['app'] = m.group(1) if m else None
        m = re.search(r'<Pages>(\d+)</Pages>', app)
        info['pages'] = int(m.group(1)) if m else None
        m = re.search(r'<cp:lastModifiedBy>(.*?)</cp:lastModifiedBy>', core)
        info['by'] = m.group(1) if m else None
    except Exception:
        pass
    return info


def check(path):
    x = _read(path)
    n_fp = len(re.findall(r'<w:framePr', x))
    n_pict = x.count('<w:pict')
    n_draw = x.count('<w:drawing')
    paras = re.findall(r'<w:p\b[^>]*>.*?</w:p>|<w:p\b[^>]*/>', x, flags=re.S)
    info = _app_info(path)
    bad = n_fp > 20 or (n_pict > 0 and n_draw < n_pict)
    print(f"文件: {os.path.basename(path)}")
    print(f"  体积 {os.path.getsize(path)/1024/1024:.2f}MB | 保存程序 {info['app']} | 最后修改人 {info['by']}")
    print(f"  段落 {len(paras)} | 浮动框属性(framePr) {n_fp} | VML图片(pict) {n_pict} | 标准图片(drawing) {n_draw}")
    print(f"  app.xml 记录页数 {info['pages']}")
    if n_fp > 20:
        print("  [异常] 全篇段落被写成浮动文本框 —— 会出现「只看到第一页和最后一页」")
    if n_pict > 0 and n_draw < n_pict:
        print("  [异常] 存在 VML 图片 —— 部分预览器/转换器不显示这些图")
    print("  结论:", "需要修复 (运行 fix)" if bad else "正常")
    return bad


def fix(src, out=None):
    x = _read(src)
    x2, n_fp = re.subn(r'<w:framePr[^>]*/>', '', x)

    cnt = [0]

    def conv(m):
        blk = m.group(0)
        rid = re.search(r'<v:imagedata[^>]*r:id="([^"]+)"', blk)
        st = re.search(r'style="([^"]*)"', blk)
        if not rid or not st:
            return blk
        wm = re.search(r'width:([\d.]+)pt', st.group(1))
        hm = re.search(r'height:([\d.]+)pt', st.group(1))
        if not wm or not hm:
            return blk
        cnt[0] += 1
        i = cnt[0]
        return DRAWING_TMPL.format(
            cx=int(round(float(wm.group(1)) * 12700)),
            cy=int(round(float(hm.group(1)) * 12700)),
            id=200 + i, name=f"image{i}.png", rid=rid.group(1))

    x2, n_pict = re.subn(r'<w:pict>.*?</w:pict>', conv, x2, flags=re.S)

    # 无损重打包（其余条目原样复制）
    buf = io.BytesIO()
    with zipfile.ZipFile(src) as zin, zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename == 'word/document.xml':
                data = x2.encode('utf-8')
            zout.writestr(item, data)

    target = out or src
    if out is None:
        bak_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '.cache', 'docx_backup')
        os.makedirs(bak_dir, exist_ok=True)
        stamp = time.strftime('%Y%m%d-%H%M%S')
        bak = os.path.join(bak_dir, f"{os.path.splitext(os.path.basename(src))[0]}.{stamp}.docx")
        with open(bak, 'wb') as f:
            f.write(open(src, 'rb').read())
        print("  已备份:", os.path.abspath(bak))

    # 先写临时文件，能打开再替换（避免文件被 WPS 占用时写坏）
    tmp = target + '.tmp'
    with open(tmp, 'wb') as f:
        f.write(buf.getvalue())
    try:
        import docx  # noqa: F401
        import docx as _d
        _d.Document(tmp)
    except ImportError:
        pass
    except Exception as e:
        os.remove(tmp)
        raise SystemExit(f"  修复结果无法打开，已放弃：{e}")
    try:
        os.replace(tmp, target)
    except PermissionError:
        os.remove(tmp)
        raise SystemExit(f"  目标文件被 WPS/Word 占用，请先关闭再重试。修复结果可另存：fix \"{src}\" -o 新文件名.docx")

    print(f"  已清除浮动框 {n_fp} 处，转换 VML 图片 {cnt[0]} 张")
    print("  输出:", os.path.abspath(target))


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 1
    cmd, files = sys.argv[1], sys.argv[2:]
    out = None
    if '-o' in files:
        i = files.index('-o')
        out = files[i + 1]
        files = files[:i] + files[i + 2:]
    if cmd == 'check':
        bad = [f for f in files if check(f)]
        return 1 if bad else 0
    if cmd == 'fix':
        for f in files:
            fix(f, out if len(files) == 1 else None)
        return 0
    print(__doc__)
    return 1


if __name__ == '__main__':
    sys.exit(main())
