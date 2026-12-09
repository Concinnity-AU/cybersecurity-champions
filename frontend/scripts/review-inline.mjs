// Fold the built review sheet's JS and CSS into one self-contained page:
// review/dist/review-sheet.html (body content only, ready to publish or open).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'review/dist';
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const js = html.match(/<script[^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/);
const css = html.match(/<link[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/);
if (!js || !css) throw new Error('review: could not find built assets in index.html');

// Keep a literal "</script" inside the bundle from closing the tag early.
const code = readFileSync(join(dist, js[1]), 'utf8').replace(/<\/script/gi, '<\\/script');
const style = readFileSync(join(dist, css[1]), 'utf8');

const page = `<meta charset="utf-8">
<title>Quiz question review</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap">
<style>${style}</style>
<div id="root"></div>
<script type="module">${code}</script>
`;
writeFileSync(join(dist, 'review-sheet.html'), page);
console.log(`review: wrote ${join(dist, 'review-sheet.html')} (${Math.round(page.length / 1024)} KB)`);
