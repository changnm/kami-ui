import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const src = (p: string) => fileURLToPath(new URL(`../src/${p}`, import.meta.url));

// Docs đọc thẳng src để sửa component là thấy ngay, không cần build.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@nmeowt\/kami-ui\/(calendar|carousel|chart|chart-dialog|command|date-range-picker|image-crop|markdown|rich-text-editor)$/, replacement: src('$1.tsx') },
      { find: /^@nmeowt\/kami-ui$/, replacement: src('index.ts') },
      { find: /^@nmeowt\/kami-ui\/(theme|fonts)\.css$/, replacement: src('$1.css') },
    ],
  },
});
