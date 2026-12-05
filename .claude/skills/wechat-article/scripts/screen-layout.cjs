// Channel-only layout, based on the author's published Shawshank screenshots.
module.exports = function screenLayout(tokens, parser, { field, title, theme }) {
  const s = theme.screen;
  const esc = parser.utils.escapeHtml;
  parser.renderer.rules.screen_fragment = (ts, i) => ts[i].content;
  const fragment = content => ({ type: 'screen_fragment', content });
  const info = tokens.findIndex((t, i) => t.type === 'blockquote_open'
    && /^\*\*(电影信息|作品信息)\*\*(?:\n|$)/.test(tokens[i + 2]?.content || ''));
  if (info < 0) throw Error('Screen profile requires a film/work information blockquote');
  const infoEnd = tokens.findIndex((t, i) => i > info && t.type === 'blockquote_close');
  const lines = tokens[info + 2].content.split('\n').slice(1).map(line => line.trim().replace(/\\$/, '').trim()).filter(Boolean);
  const metadata = `<section style="${s.infoGroupStyle}">${lines.map(line => `<p style="${s.infoStyle}">${esc(line)}</p>`).join('')}</section>`;
  tokens.splice(info, infoEnd - info + 1, fragment(metadata));

  const rating = tokens.findIndex((t, i) => t.type === 'heading_open' && t.tag === 'h2' && tokens[i + 1]?.content === '评分推荐');
  if (rating < 0 || tokens[rating + 3]?.type !== 'table_open') throw Error('Screen profile requires a rating table immediately after 评分推荐');
  const ratingEnd = tokens.findIndex((t, i) => i > rating && t.type === 'table_close');
  const table = tokens.slice(rating + 3, ratingEnd + 1);
  const labels = [];
  const values = [];
  let inHead = false;
  let rows = 0;
  for (const token of table) {
    if (token.type === 'thead_open') inHead = true;
    if (token.type === 'thead_close') inHead = false;
    if (token.type === 'tr_open' && !inHead) rows++;
    if (token.type === 'inline') (inHead ? labels : values).push(token.children.filter(t => t.type === 'text').map(t => t.content).join(''));
  }
  if (labels.join('|') !== '剧情|主题|表演|配乐|综合' || values.length !== 5 || rows !== 1) throw Error('Screen rating card requires the five standard columns and one score row');
  const detail = labels.slice(0, 4).map((label, i) => esc(label + ' ' + values[i])).join(' · ');
  const card = `<section style="${s.cardStyle}"><p style="${s.ratingLabelStyle}">评分推荐</p><p style="${s.ratingDetailStyle}">${detail}</p><p style="${s.ratingTotalStyle}">${esc(labels[4] + ' ' + values[4])}</p></section>`;
  tokens.splice(rating, ratingEnd - rating + 1, fragment(card));
  const work = field('work_title') || title;
  const workLabel = work.startsWith('《') ? work : '《' + work + '》';
  return {
    header: `<p style="${s.seriesStyle}">${esc(s.series)}</p><p style="${s.workStyle}">${esc(workLabel)}</p><hr style="${s.dividerStyle}">`,
    footer: `<p style="${s.footerStyle}">${esc(s.footer)}</p>`,
    ratingCards: 1
  };
};
