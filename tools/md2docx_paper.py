# -*- coding: utf-8 -*-
"""把论文 Markdown 转为规范排版的 .docx（学术论文体例：黑体标题 + 宋体正文 + 三线表）"""
import re
import sys
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

SRC = sys.argv[1]
DST = sys.argv[2]

BODY_FONT = '宋体'
HEAD_FONT = '黑体'
CODE_FONT = 'Consolas'


def set_run_font(run, name=BODY_FONT, size=12, bold=False, color=None):
    run.font.name = name
    run.font.size = Pt(size)
    run.bold = bold
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.append(rfonts)
    rfonts.set(qn('w:eastAsia'), name)
    rfonts.set(qn('w:ascii'), name if name != BODY_FONT else 'Times New Roman')
    rfonts.set(qn('w:hAnsi'), name if name != BODY_FONT else 'Times New Roman')
    if color:
        run.font.color.rgb = color


def add_inline(par, text, size=12, base_bold=False, base_font=BODY_FONT, color=None):
    """处理 **粗体** 与 `代码` 两种行内标记"""
    for seg in re.split(r'(\*\*[^*]+\*\*|`[^`]+`)', text):
        if not seg:
            continue
        if seg.startswith('**') and seg.endswith('**') and len(seg) > 4:
            r = par.add_run(seg[2:-2])
            set_run_font(r, base_font, size, True, color)
        elif seg.startswith('`') and seg.endswith('`') and len(seg) > 2:
            r = par.add_run(seg[1:-1])
            set_run_font(r, CODE_FONT, size - 1, base_bold, color)
        else:
            r = par.add_run(seg)
            set_run_font(r, base_font, size, base_bold, color)


def body_par(doc, text, size=12, indent=True, spacing=1.5, before=0, after=0,
             align=WD_ALIGN_PARAGRAPH.JUSTIFY, font=BODY_FONT, bold=False, color=None):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.line_spacing = spacing
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    if indent:
        pf.first_line_indent = Pt(size * 2)
    p.alignment = align
    add_inline(p, text, size=size, base_bold=bold, base_font=font, color=color)
    return p


def set_table_borders(table):
    tbl = table._tbl
    tblPr = tbl.tblPr
    borders = OxmlElement('w:tblBorders')
    for edge, sz in (('top', 12), ('bottom', 12)):
        el = OxmlElement('w:' + edge)
        el.set(qn('w:val'), 'single')
        el.set(qn('w:sz'), str(sz))
        el.set(qn('w:color'), '000000')
        borders.append(el)
    for edge in ('left', 'right', 'insideH', 'insideV'):
        el = OxmlElement('w:' + edge)
        el.set(qn('w:val'), 'none')
        el.set(qn('w:sz'), '0')
        borders.append(el)
    tblPr.append(borders)


def set_cell_bottom_border(cell, sz=6):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = OxmlElement('w:tcBorders')
    el = OxmlElement('w:bottom')
    el.set(qn('w:val'), 'single')
    el.set(qn('w:sz'), str(sz))
    el.set(qn('w:color'), '000000')
    borders.append(el)
    tcPr.append(borders)


def set_cell_margins(table, top=40, bottom=40, left=80, right=80):
    tblPr = table._tbl.tblPr
    mar = OxmlElement('w:tblCellMar')
    for k, v in (('top', top), ('left', left), ('bottom', bottom), ('right', right)):
        el = OxmlElement('w:' + k)
        el.set(qn('w:w'), str(v))
        el.set(qn('w:type'), 'dxa')
        mar.append(el)
    tblPr.append(mar)


def add_table(doc, rows):
    header, body = rows[0], rows[1:]
    ncol = len(header)
    fs = 9 if ncol >= 6 else 9.5
    table = doc.add_table(rows=1, cols=ncol)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders(table)
    set_cell_margins(table)
    # 固定列宽布局，避免 Word 重新分配导致列被挤压
    tblPr = table._tbl.tblPr
    layout = OxmlElement('w:tblLayout')
    layout.set(qn('w:type'), 'fixed')
    tblPr.append(layout)
    tblW = OxmlElement('w:tblW')
    tblW.set(qn('w:w'), '5000')
    tblW.set(qn('w:type'), 'pct')
    tblPr.append(tblW)

    total = 16.0
    if ncol == 3:
        widths = [3.2, 4.0, 8.8]
    elif ncol == 4:
        widths = [2.6, 3.6, 5.6, 4.2]
    elif ncol == 5:
        widths = [3.6, 3.1, 3.1, 3.1, 3.1]
    elif ncol == 6:
        widths = [4.2] + [2.36] * 5
    else:
        widths = [3.2] + [2.13] * (ncol - 1)
    if sum(widths) > total:
        widths = [w * total / sum(widths) for w in widths]

    hdr = table.rows[0]
    for i, txt in enumerate(header):
        cell = hdr.cells[i]
        cell.width = Cm(widths[i])
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(2)
        add_inline(p, txt.replace('**', ''), size=fs, base_bold=True, base_font=HEAD_FONT)
        set_cell_bottom_border(cell, 8)

    for row in body:
        cells = table.add_row().cells
        for i, txt in enumerate(row[:ncol]):
            cells[i].width = Cm(widths[i])
            p = cells[i].paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT if i > 0 or ncol <= 3 else WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(1)
            p.paragraph_format.space_after = Pt(1)
            p.paragraph_format.line_spacing = 1.15
            add_inline(p, txt.replace('**', ''), size=fs)
    return table


def add_page_number_footer(section):
    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run()
    fld1 = OxmlElement('w:fldChar')
    fld1.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText')
    instr.set(qn('xml:space'), 'preserve')
    instr.text = 'PAGE'
    fld2 = OxmlElement('w:fldChar')
    fld2.set(qn('w:fldCharType'), 'end')
    run._r.append(fld1)
    run._r.append(instr)
    run._r.append(fld2)
    set_run_font(run, BODY_FONT, 10.5)


def main():
    md = open(SRC, encoding='utf-8').read()
    lines = md.split('\n')

    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Cm(21.0), Cm(29.7)
    sec.top_margin = Cm(2.54)
    sec.bottom_margin = Cm(2.54)
    sec.left_margin = Cm(2.6)
    sec.right_margin = Cm(2.6)
    add_page_number_footer(sec)

    normal = doc.styles['Normal']
    normal.font.name = BODY_FONT
    normal.font.size = Pt(12)
    normal._element.rPr.rFonts.set(qn('w:eastAsia'), BODY_FONT)

    i = 0
    n = len(lines)
    in_refs = False

    while i < n:
        line = lines[i].rstrip()
        stripped = line.strip()

        if not stripped or stripped == '---':
            i += 1
            continue

        # 表格
        if stripped.startswith('|'):
            rows = []
            while i < n and lines[i].strip().startswith('|'):
                raw = lines[i].strip()
                if not re.match(r'^\|[\s:\-\|]+\|$', raw):
                    cells = [c.strip() for c in raw.strip('|').split('|')]
                    rows.append(cells)
                i += 1
            if rows:
                add_table(doc, rows)
                doc.add_paragraph().paragraph_format.space_after = Pt(0)
            continue

        # 主标题
        if stripped.startswith('# '):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.space_after = Pt(6)
            add_inline(p, stripped[2:], size=20, base_bold=True, base_font=HEAD_FONT)
            i += 1
            continue

        # 副标题 与 一级标题
        if stripped.startswith('## '):
            txt = stripped[3:]
            if txt.startswith('——'):
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p.paragraph_format.space_after = Pt(14)
                add_inline(p, txt, size=14, base_bold=True, base_font=HEAD_FONT)
            else:
                in_refs = ('参考文献' in txt)
                p = doc.add_paragraph()
                p.paragraph_format.space_before = Pt(14)
                p.paragraph_format.space_after = Pt(8)
                p.paragraph_format.line_spacing = 1.4
                add_inline(p, txt, size=14, base_bold=True, base_font=HEAD_FONT)
            i += 1
            continue

        # 二级标题
        if stripped.startswith('### '):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(10)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.line_spacing = 1.4
            add_inline(p, stripped[4:], size=12, base_bold=True, base_font=HEAD_FONT)
            i += 1
            continue

        # 摘要 / 关键词
        if stripped.startswith('**摘要**') or stripped.startswith('**关键词**'):
            label_end = stripped.index('**', 2) + 2
            label = stripped[2:label_end - 2]
            rest = stripped[label_end:].lstrip('：:')
            p = doc.add_paragraph()
            pf = p.paragraph_format
            pf.line_spacing = 1.4
            pf.space_before = Pt(4)
            pf.space_after = Pt(4)
            pf.first_line_indent = Pt(21)
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            r = p.add_run(label + '：')
            set_run_font(r, HEAD_FONT, 10.5, True)
            add_inline(p, rest.strip(), size=10.5)
            i += 1
            continue

        # 表题
        if stripped.startswith('**表'):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(3)
            add_inline(p, stripped.strip('*'), size=10.5, base_bold=True, base_font=HEAD_FONT)
            i += 1
            continue

        # 引用说明
        if stripped.startswith('> '):
            p = doc.add_paragraph()
            pf = p.paragraph_format
            pf.line_spacing = 1.3
            pf.left_indent = Cm(0.5)
            pf.space_before = Pt(6)
            pf.space_after = Pt(6)
            add_inline(p, stripped[2:], size=9.5, color=RGBColor(0x44, 0x44, 0x44))
            i += 1
            continue

        # 无序列表
        if re.match(r'^[-*]\s+', stripped):
            p = doc.add_paragraph()
            pf = p.paragraph_format
            pf.line_spacing = 1.5
            pf.left_indent = Cm(0.9)
            pf.first_line_indent = Cm(-0.35)
            pf.space_after = Pt(2)
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            r = p.add_run('· ')
            set_run_font(r, BODY_FONT, 12)
            add_inline(p, re.sub(r'^[-*]\s+', '', stripped), size=12)
            i += 1
            continue

        # 参考文献条目
        if in_refs and re.match(r'^\[\d+\]', stripped):
            p = doc.add_paragraph()
            pf = p.paragraph_format
            pf.line_spacing = 1.3
            pf.left_indent = Cm(0.85)
            pf.first_line_indent = Cm(-0.85)
            pf.space_after = Pt(3)
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            add_inline(p, stripped, size=10.5)
            i += 1
            continue

        # 普通正文
        body_par(doc, stripped)
        i += 1

    doc.save(DST)
    print('saved:', DST)


main()
