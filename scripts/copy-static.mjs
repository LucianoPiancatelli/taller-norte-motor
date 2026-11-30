// Copies only the files the site needs into dist/, so source files are never published.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const entries = ['index.html', 'robots.txt', 'sitemap.xml', 'js', 'img', 'fonts'];

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');

for (const entry of entries) {
  cpSync(entry, `dist/${entry}`, { recursive: true });
}

// The original source photo stays local; only the optimized WebP versions ship.
rmSync('dist/img/taller.jpg', { force: true });
