import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { readdirSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, 'public');

// 多页入口：public 下的所有 HTML 都作为独立页面打包，URL 与现在保持一致
const pages = readdirSync(rootDir).filter(function (f) { return f.endsWith('.html'); });
const input = {};
pages.forEach(function (f) {
    input[f.replace(/\.html$/, '')] = resolve(rootDir, f);
});

export default defineConfig({
    root: rootDir,
    // 素材页、骨架页、图片、vue.global.js 原样拷贝到产物根目录，不参与打包
    publicDir: resolve(__dirname, 'static'),
    base: '/',
    build: {
        outDir: resolve(__dirname, 'dist'),
        emptyOutDir: true,
        rollupOptions: { input: input }
    },
    server: {
        port: 5173,
        proxy: { '/api': 'http://localhost:3000' }
    }
});
