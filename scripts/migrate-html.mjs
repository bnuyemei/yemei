import fs from 'fs';
import path from 'path';

const root = path.resolve('public');
const files = fs.readdirSync(root).filter(f => f.endsWith('.html'));

files.forEach(function (name) {
    const file = path.join(root, name);
    let s = fs.readFileSync(file, 'utf8');
    const before = s;

    // 1) 去掉手写版本号：Vite 会用内容哈希
    s = s.replace(/((?:href|src)="[^"]*\.(?:css|js))\?v=\d+"/g, '$1"');

    // 2) vue.global.js 统一用绝对路径，交给 publicDir 原样拷贝
    s = s.replace(/src="vue\.global\.js"/g, 'src="/vue.global.js"');

    // 3) 本地 JS 全部改成 ES module（vue.global.js 例外，它是全局构建）
    s = s.replace(/<script src="([^"]*js\/[^"]+\.js)"><\/script>/g, function (m, src) {
        return '<script type="module" src="' + src + '"></script>';
    });

    // 4) 独占一行的内联 <script> 也改成 module，保证与外部模块的执行顺序一致
    s = s.replace(/^(\s*)<script>\s*$/gm, '$1<script type="module">');

    if (s !== before) {
        fs.writeFileSync(file, s, 'utf8');
        console.log('updated ' + name);
    }
});
