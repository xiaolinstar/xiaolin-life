const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const MarkdownIt = createRequire(require.resolve('markdownlint-cli2', { paths: [process.cwd()] }))('markdown-it');
if (!process.argv[2] || !process.argv[3]) throw Error('Usage: node export.cjs <source.md> <output-dir>');
const input = path.resolve(process.argv[2]);
const out = path.resolve(process.argv[3]);
const assets = path.resolve(__dirname, '../assets');
const theme = JSON.parse(fs.readFileSync(path.join(assets, 'theme.json'), 'utf8'));
const source = fs.readFileSync(input, 'utf8').replace(/\r\n/g, '\n');
const fm = source.match(/^---\n([\s\S]*?)\n---\n?/);
const field = key => {
  const value = fm?.[1].match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim();
  return value?.replace(/^(["'])(.*)\1$/, '$2') || '';
};
const profile = field('profile');
if (profile && profile !== 'screen') throw Error('Unsupported profile: ' + profile);
if (profile === 'screen') Object.assign(theme, JSON.parse(fs.readFileSync(path.join(assets, 'screen-theme.json'), 'utf8')));
let body = source.slice(fm?.[0].length || 0).replace(/<!--[^]*?-->/g, '');
const images = [];
const warnings = [];
const parser = new MarkdownIt({ html: false, breaks: false, linkify: false });
const esc = parser.utils.escapeHtml;
body = body.replace(/{{<\s*figure\s+([^]*?)>}}/g, (_, attrs) => {
  const f = Object.fromEntries([...attrs.matchAll(/(\w+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
  if (!f.src) throw Error('figure requires src');
  return `![${f.alt || ''}](${f.src}${f.caption ? ' "' + f.caption + '"' : ''})\n`;
});
if (/{{[<%]/.test(body)) throw Error('Unsupported Hugo shortcode; adapt explicitly before export');
const tokens = parser.parse(body, {});
const sourceTables = tokens.filter(t => t.type === 'table_open').length;
const h1s = tokens.filter(t => t.type === 'heading_open' && t.tag === 'h1');
if (h1s.length > 1) throw Error('Only one article H1 is supported');
const title = field('title') || (h1s.length ? tokens[tokens.indexOf(h1s[0]) + 1].content : '');
if (!title) throw Error('Provide a single-line title field or one H1');
if (h1s.length) {
  body = body.replace(/^# .+\n?/m, '');
  const i = tokens.indexOf(h1s[0]);
  if (tokens[i + 1].content !== title) throw Error('Front matter title and H1 differ');
  tokens.splice(i, 3);
}
const forbidden = tokens.find(t => t.type === 'heading_open' && !(profile === 'screen' ? ['h2', 'h3', 'h4'] : ['h2', 'h3']).includes(t.tag));
if (forbidden) throw Error(profile === 'screen' ? 'Screen body supports H2/H3/H4 only' : 'Body supports H2/H3 only');
const screen = profile === 'screen'
  ? require('./screen-layout.cjs')(tokens, parser, { field, title, theme })
  : { header: '', footer: '', ratingCards: 0 };
for (const t of tokens) {
  if (t.type === 'fence' && /^(mermaid|plantuml|math|latex)\b/i.test(t.info)) throw Error('Diagram/math fences require reviewed PNG before export');
  if (t.type === 'fence') {
    const lines = t.content.trimEnd().split('\n');
    if (lines.length > 20 || lines.some(l => [...l].length > 72)) warnings.push('Code exceeds reference budget: 20 lines / 72 characters');
  }
}
fs.mkdirSync(path.join(out, 'media'), { recursive: true });
const imageRule = (ts, i) => {
  const token = ts[i];
  const original = token.attrGet('src');
  const caption = token.attrGet('title') || token.content;
  let src = original;
  if (!/^https:\/\//i.test(src)) {
    if (/^[a-z]+:|^\/\//i.test(src)) throw Error('Only HTTPS or local raster images supported');
    let local = src.startsWith('/') ? path.resolve('static', '.' + src) : path.resolve(path.dirname(input), src);
    if (/\.svg$/i.test(local)) local = path.join(path.dirname(input), 'gallery', path.basename(local, '.svg') + '.png');
    if (!/\.(png|jpe?g|webp)$/i.test(local) || !fs.existsSync(local)) throw Error('Missing supported raster image: ' + local);
    src = 'media/' + String(images.length + 1).padStart(2, '0') + '-' + path.basename(local);
    fs.copyFileSync(local, path.join(out, src));
    images.push({ source: original, local, export: src, alt: token.content, caption, status: 'local-preview-only' });
  } else {
    images.push({ source: original, export: src, alt: token.content, caption, status: 'cdn-unverified' });
  }
  if ([...caption].length > 40) warnings.push('Caption exceeds reference budget: 40 characters');
  return `<img src="${esc(src)}" alt="${esc(token.content)}" style="${theme.styles.img}">${caption ? `<span style="${theme.styles.caption}">${esc(caption)}</span>` : ''}`;
};
parser.renderer.rules.image = imageRule;
const referenceStyle = 'margin:0 0 8px;font-size:13px;line-height:1.6;color:#666;text-align:left;overflow-wrap:anywhere;';
let inReferences = false;
for (let i = 0; i < tokens.length; i++) {
  const token = tokens[i];
  if (token.type === 'heading_open' && token.tag === 'h2') {
    inReferences = tokens[i + 1]?.content === '参考资料';
    if (inReferences) {
      token.meta = { referenceHeading: true };
      tokens[i + 2].meta = { referenceHeading: true };
    }
  }
  if (inReferences && token.type === 'paragraph_open') token.attrSet('style', referenceStyle);
}
let heading = 0;
parser.renderer.rules.heading_open = (ts, i) => profile === 'screen'
  ? `<p style="${theme.styles[ts[i].tag]}">`
  : ts[i].meta?.referenceHeading
  ? '<p style="margin:28px 0 12px;padding-top:16px;border-top:1px solid #dce2e8;font-size:15px;line-height:1.6;font-weight:700;color:#555;">'
  : ts[i].tag === 'h2'
  ? `<section style="${theme.styles.h2}"><p style="margin:0;text-align:center;line-height:1.4;"><span style="display:inline-block;margin-right:8px;font-size:20px;font-weight:700;color:#175da4;vertical-align:middle;">${String(++heading).padStart(2, '0')}</span><span style="display:inline-block;max-width:80%;vertical-align:middle;font-size:15px;line-height:1.55;font-weight:700;color:#175da4;">`
  : `<p style="${theme.styles.h3}">`;
parser.renderer.rules.heading_close = (ts, i) => profile === 'screen' ? '</p>\n' : ts[i].meta?.referenceHeading ? '</p>\n' : ts[i].tag === 'h2'
  ? '</span></p><section style="margin:3px 0 0;border-top:3px solid #b8c6cf;height:0;font-size:0;line-height:0;"></section></section>\n'
  : '</p>\n';
parser.renderer.rules.fence = (ts, i) => `<pre style="${theme.styles.codeBlock}"><code style="${theme.styles.codeContent}">${esc(ts[i].content)}</code></pre>\n`;
let html = parser.renderer.render(tokens, parser.options, {});
for (const [tag, style] of Object.entries(theme.styles)) {
  if (['section', 'caption', 'codeBlock', 'codeContent', 'img'].includes(tag)) continue;
  html = html.replace(new RegExp(`<${tag}(\\s[^>]*?)?>`, 'g'), (match, attrs = '') => {
    if (attrs.includes('style=')) {
      if (['th', 'td'].includes(tag)) return match.replace(/style="([^"]*)"/, (_, existing) => `style="${style}${existing}"`);
      return match;
    }
    return `<${tag}${attrs} style="${style}">`;
  });
}
const tables = tokens.filter(t => t.type === 'table_open').length;
for (let i = 0; i < tokens.length; i++) {
  if (tokens[i].type !== 'thead_open') continue;
  let columns = 0;
  for (let j = i + 1; tokens[j].type !== 'thead_close'; j++) if (tokens[j].type === 'th_open') columns++;
  if (columns > 2) warnings.push(`Table has ${columns} columns: outside xiaolin-docs two-column acceptance; preserved for review`);
}
html = `<section style="${theme.styles.section}">${screen.header}${html}${screen.footer}</section>`;
const report = {
  input, title, summary: field('summary') || field('description'), template: theme.name,
  tables: sourceTables, rendered_tables: tables, rating_cards: screen.ratingCards, images: images.length, static_status: 'generated', warnings,
  local_preview: 'not-visually-verified', wechat_paste: 'not-verified', saved_reopen: 'not-verified', mobile_preview: 'not-verified',
  distribution: images.some(i => i.status === 'local-preview-only') ? 'local-preview-only' : 'cdn-requires-verification'
};
const outputs = {
  'wechat.html': fs.readFileSync(path.join(assets, 'page.html'), 'utf8').replaceAll('{{title}}', esc(title)).replace('{{body}}', html),
  'wechat-body.html': html,
  'wechat.md': (fm ? fm[0].trimEnd() + '\n\n' : '') + '# ' + title + '\n\n' + body,
  'images.json': JSON.stringify({ input, title, images }, null, 2) + '\n',
  'wechat-review.json': JSON.stringify(report, null, 2) + '\n'
};
for (const [name, content] of Object.entries(outputs)) fs.writeFileSync(path.join(out, name), content);
console.log(JSON.stringify(report, null, 2));
