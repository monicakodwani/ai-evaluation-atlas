// The AI Evaluation Atlas as a machine-read answer sheet. The front page is
// marked from the atlas's own entries: what each one measures, and how far
// its sources have been checked.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { inside } from './inside.mjs';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let seed = 11; const rnd = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const f1 = (n) => +n.toFixed(1);

// A pencil mark: filled in by hand, so never quite the bubble's shape.
function mark(x, y, a, b) {
  const n = 9, p = Array.from({ length: n }, (_, i) => { const t = (i / n) * 2 * Math.PI, q = .92 + rnd() * .3; return [x + a * q * Math.cos(t), y + b * q * Math.sin(t)]; });
  const mid = (u, v) => `${f1((u[0] + v[0]) / 2)} ${f1((u[1] + v[1]) / 2)}`;
  return `M${mid(p[n - 1], p[0])}${p.map((c, i) => `Q${f1(c[0])} ${f1(c[1])} ${mid(c, p[(i + 1) % n])}`).join('')}Z`;
}

function nameGrid() {
  const words = 'AI EVALUATION ATLAS', W = 40, H = 19.5, top = 52, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let out = '', pencil = '';
  [...words].forEach((ch, c) => {
    const x = 1 + c * W;
    out += `<path class="box" d="M${x} 1h${W}v42h${-W}z"/>`;
    if (c % 2 === 0) out += `<path class="band" d="M${x} 43h${W}v${26 * H + 12}h${-W}z"/>`;
    if (ch !== ' ') out += `<text class="big" x="${x + W / 2}" y="34">${ch}</text>`;
    [...A].forEach((l, r) => {
      const y = top + r * H + H / 2 - 3;
      out += `<ellipse cx="${x + W / 2}" cy="${f1(y)}" rx="11" ry="7.4"/>`;
      if (l === ch) pencil += mark(x + W / 2, y, 11.6, 7.9); else out += `<text x="${x + W / 2}" y="${f1(y + 3.6)}">${l}</text>`;
    });
  });
  return `<svg class="namegrid" viewBox="0 0 ${words.length * W + 2} ${26 * H + 57}" aria-hidden="true">${out}<path class="pencil" d="${pencil}"/></svg>`;
}

export function prepare({ to, base }) {
  const { entries } = JSON.parse(readFileSync(join(to, 'search-index.json'), 'utf8'));
  const explore = readFileSync(join(to, 'explore/index.html'), 'utf8');
  const slugs = new Map([...explore.matchAll(/data-facet="(type|construct)" value="([^"]+)">\s*<span>([^<]+)<\/span>/g)].map((m) => [m[3].trim(), m[2]]));
  const tally = new Map(); for (const e of entries) for (const c of e.constructs) tally.set(c, (tally.get(c) ?? 0) + 1);
  const cols = [...tally].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([c]) => c);
  for (const c of cols) if (!slugs.has(c)) throw new Error('ai look: no filter for ' + c);
  const types = [...new Set(entries.map((e) => e.type))].map((t) => [t, entries.filter((e) => e.type === t).sort((a, b) => a.title.localeCompare(b.title))]).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  const known = { 'Partially verified': 'part', 'Needs source verification': 'needs' };
  for (const e of entries) if (!known[e.status]) throw new Error('ai look: new status ' + e.status);
  const n = (k) => entries.filter((e) => known[e.status] === k).length;
  const bub = (on, st, v) => (on ? `<i class="on ${st} v${v}"></i><span class="visually-hidden">yes</span>` : '<i></i>');
  let i = 0;
  const table = `<div class="answers-wrap" tabindex="0" role="region" aria-label="What each entry claims to measure"><table class="answers">
<thead><tr><td></td>${cols.map((c) => `<th scope="col"><a href="${base}explore/?construct=${slugs.get(c)}"><span>${esc(c)}</span></a></th>`).join('')}</tr></thead>
${types.map(([t, list]) => `<tbody><tr class="group"><th colspan="${cols.length + 1}" scope="colgroup">${esc(t)} <b>${list.length}</b></th></tr>
${list.map((e) => `<tr><th scope="row"><a href="${esc(e.url)}">${esc(e.title)}</a></th>${cols.map((c) => `<td>${bub(e.constructs.includes(c), known[e.status], 1 + (i++ % 4))}</td>`).join('')}</tr>`).join('\n')}</tbody>`).join('\n')}
</table></div>`;
  const hero = `<div class="sheet-top">
<h1 class="visually-hidden">AI Evaluation Atlas</h1>
${nameGrid()}
<div class="sheet-words">
<p class="subheading">A public map of how AI systems are tested, judged, audited, and monitored.</p>
<p>A benchmark score is evidence about a defined task, scoring method, model configuration, and test population. It is not, by itself, evidence that a deployed system is safe, fair, reliable, or trustworthy.</p>
<p class="go"><a class="btn btn-primary" href="${base}how-to-use/">Start here</a> <a class="btn btn-secondary" href="${base}explore/">Explore the Atlas</a></p>
</div></div>
<section class="answer-section" aria-labelledby="answers-heading"><h2 id="answers-heading">What does each one claim to measure?</h2>
<div class="how-marked"><p>${entries.length} entries down the side, ${cols.length} things to measure across the top. A row with no marks has none listed.</p>
<ul><li><i class="on part v1"></i>Sources partly checked <b>${n('part')}</b></li><li><i class="on needs v2"></i>Sources still to be checked <b>${n('needs')}</b></li></ul></div>
${table}</section>`;
  return { hero, within: inside({ entries, base, to, mark, cols }) };
}

export function look(html, { page, base, hero, within }) {
  html = html.replace('</head>', () => `<link rel="stylesheet" href="${base}look/look.css">\n</head>`);
  // Cases sits before Guides in the menu.
  html = html.replace(/<a href="[^"]*guides\/"([^>]*)>\s*Guides\s*<\/a>/, (m) => { const plain = m.replace(/ aria-current="[^"]*"/, ''), own = plain.replace('guides/', 'cases/').replace('Guides', 'Cases'); return page === 'cases/index.html' ? own.replace('<a ', '<a aria-current="page" ') + plain : own + m; });
  if (page !== 'index.html') return within(html, page);
  const a = html.indexOf('<div class="atlas-hero">'), b = html.indexOf('<section aria-labelledby="purpose-heading">');
  if (a < 0 || b < 0) throw new Error('ai look: the front page has changed shape');
  return html.slice(0, a) + hero + html.slice(b);
}
