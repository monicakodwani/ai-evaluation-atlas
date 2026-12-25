// The pages inside the AI atlas, as an exam: claims you can mark yourself, wrong
// answers with the red pen on them, and things that really happened.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { cases } from '../cases/cases.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const f1 = (n) => +n.toFixed(1);

// Sorts a list the same way on every build, without showing which answers are which.
const mixed = (list, salt) => list.map((v, i) => [[...salt + i].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261) * 2654435761 % 1000003, v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

// "That X, because Y" gives the claim X, and Y to be read once it is answered.
export function split(text) {
  const t = text.replace(/^That /, ''), pair = t.split(' — ').length > 2;
  const at = t.search(pair ? /; |\. |, or that / : /(?<=.{28}) — |; |\. |(?<=.{28}), (?:given|since) |, or that /);
  if (at < 0) return [cap(t), ''];
  return [cap(t.slice(0, at).replace(/\.$/, '')) + '.', cap(t.slice(at).replace(/^( — |; |\. |, )/, '').replace(/^or that .*/, ''))];
}
// What the red pen says when the atlas gives no reason of its own.
const short = ['Not from this alone.', 'You’d need something else for that.', 'Not on this evidence.'];

export function inside({ entries, base, to, mark, cols }) {
  const caseFor = (slug) => cases.find((c) => c.on.includes(slug)), known = new Set(entries.map((e) => e.url.split('/').at(-2)));
  for (const c of cases) if (!known.has(c.on[0])) throw new Error('ai look: a case for no entry, ' + c.on[0]);

  const rows = ([label, n, on, how]) => {
    const per = Math.min(n, n > 60 ? 20 : 14), W = 26, H = 18; let blank = '', pen = '';
    const chosen = new Set(mixed(Array.from({ length: n }, (_, i) => i), label).slice(0, on));
    for (let i = 0; i < n; i++) { const x = 13 + (i % per) * W, y = 9 + Math.floor(i / per) * H; blank += `M${x - 9} ${y}a9 6 0 1 0 18 0a9 6 0 1 0 -18 0`; if (how === 'ok' || how === 'faint' ? chosen.has(i) : false) pen += mark(x, y, 9.4, 6.4); if (how === 'no' && chosen.has(i)) pen += `M${x - 8} ${y - 7}l16 14M${x + 8} ${y - 7}l-16 14`; }
    return `<figure><svg viewBox="0 0 ${per * W} ${Math.ceil(n / per) * H}" style="max-width:${per * W * (per > 14 ? 1.15 : 1.5)}px" aria-hidden="true"><path class="o" d="${blank}"/><path class="${how}" d="${pen}"/></svg><figcaption>${esc(label)}</figcaption></figure>`;
  };
  const picture = (c) => (c.marks ? c.marks.map(rows).join('') : `<div class="typed" aria-hidden="true">${c.typed.map((t, i) => `<span${c.struck === i ? ' class="ringed"' : ''}>${esc(t)}</span>`).join('')}${c.ticked ? '<svg viewBox="0 0 60 50"><path d="M6 28c4 4 8 9 11 16C24 26 36 12 54 5"/></svg>' : ''}</div>`);
  const tell = (c, h) => `<div class="case-pic">${picture(c)}</div><div class="case-say"><p class="when">${esc(c.when)}</p><${h}>${esc(c.head)}</${h}>${c.text.map((t) => `<p>${esc(t)}</p>`).join('')}<p class="ask">${esc(c.ask)}</p><p class="src">From <a href="${c.source.url}">${esc(c.source.title)}</a></p>`;
  const byUrl = new Map(entries.map((e) => [e.url.split('/').at(-2), e]));

  const quiz = (e) => {
    const yes = e.appropriate_claims.slice(0, 2).map((t) => [cap(t), '', true]), no = e.inappropriate_claims.filter((t) => t.startsWith('That ')).slice(0, 3).map((t) => [...split(t), false]);
    const list = mixed([...yes, ...no], e.id);
    return `<section class="quiz" aria-labelledby="quiz-h"><h2 id="quiz-h">Could you say this?</h2><p class="lead">Things somebody might say about ${esc(e.title)}. Some of them hold up.</p><ol>${list.map(([t, why, ok], i) => `<li class="${ok ? 'can' : 'cannot'}"><p id="q${i}">${esc(t)}</p><div class="pick" role="radiogroup" aria-labelledby="q${i}"><label><input type="radio" name="q${i}" value="y"><span>Yes</span></label><label><input type="radio" name="q${i}" value="n"><span>No</span></label></div><p class="red" role="status"><b class="r">Right.</b><b class="w">No.</b> ${ok ? 'The atlas says this one holds.' : esc(why || short[i % 3])}</p></li>`).join('')}</ol><p class="tally" role="status" hidden></p></section>`;
  };

  // The bubble row from the front page, for one entry.
  const measured = (e) => (e.constructs.length ? `<p class="measured"><span>Claims to measure</span> ${cols.map((c, i) => (e.constructs.includes(c) ? `<b><i class="on part v${1 + (i % 4)}"></i>${esc(c)}</b>` : '')).join('')}</p>` : '');

  const entry = (html, e) => {
    const c = caseFor(e.id) ?? caseFor(e.url.split('/').at(-2));
    const story = c ? `<section class="case one" aria-label="Something that happened">${tell(c, 'h2')}<p class="more"><a href="${base}cases/">More things that happened</a></p></div></section>` : '';
    return html.replace(/<p class="review-line">\s*Last reviewed/, (m) => measured(e) + m)
      .replace(/(<\/aside>)?\s*<div class="entry-body">/, (m) => `${m.replace(/<div class="entry-body">$/, '')}${story}${quiz(e)}<div class="entry-body">`)
      .replace('</body>', () => `<script src="${base}look/quiz.js" defer></script></body>`);
  };

  // A guide's number, filled in like a candidate number.
  const number = (n) => { let o = '', p = '', t = ''; [...n].forEach((d, c) => { const x = 14 + c * 30; t += `<text class="big" x="${x}" y="21">${d}</text>`; for (let r = 0; r < 10; r++) { const y = 40 + r * 16; o += `<ellipse cx="${x}" cy="${y}" rx="9.500" ry="6"/>`.replace('.500', '.5'); if (String(r) === d) p += mark(x, y, 10, 6.6); else t += `<text x="${x}" y="${y + 3}">${r}</text>`; } }); return `<svg class="number" viewBox="0 0 ${n.length * 30} 194" aria-hidden="true">${o}${t}<path class="pencil" d="${p}"/></svg>`; };
  const guides = (html) => html.replace(/(<li class="entry-card guide-card">)([\s\S]*?Guide (\d\d)[\s\S]*?)<\/li>/g, (m, a, b, n) => `${a}${number(n)}<div>${b}</div></li>`);
  const guide = (html, slug) => {
    const c = caseFor(slug), n = html.match(/<p class="kicker">Guide (\d\d)<\/p>/)?.[1];
    if (n) html = html.replace(/<header class="entry-header">/, (m) => `<header class="entry-header with-number">${number(n)}<div>`).replace('</header>', '</div></header>').replace(/(<header class="atlas-header[\s\S]*?)<\/div><\/header>/, '$1</header>');
    return c ? html.replace(/<div class="guide-layout"/, (m) => `<section class="case one" aria-label="Something that happened">${tell(c, 'h2')}<p class="more"><a href="${base}cases/">More things that happened</a></p></div></section>${m}`) : html;
  };

  const lifecycle = (html) => { let i = 0; return html.replace(/<article class="stage-block"[\s\S]*?<\/article>/g, (art) => {
    const k = i++, fail = art.match(/<p class="common-failure">\s*<strong>Common failure:<\/strong>\s*([\s\S]*?)<\/p>/);
    const nine = `<svg class="nine" viewBox="0 0 234 18" aria-hidden="true">${Array.from({ length: 9 }, (_, j) => `<ellipse cx="${13 + j * 26}" cy="9" rx="9" ry="6"/>`).join('')}<path class="pencil" d="${mark(13 + k * 26, 9, 9.6, 6.5)}"/></svg>`;
    return art.replace(fail[0], '').replace(/<p class="stage-no">/, (m) => nine + m).replace(/<\/h2>\s*<p>[\s\S]*?<\/p>/, (m) => `${m}<p class="wrong"><span class="visually-hidden">Common failure: </span>${fail[1].trim()}</p>`);
  }); };

  // Each level sits inside the next, so the pictures do too.
  const taxonomy = (html) => { const n = html.match(/<article class="tax-level"/g).length; let i = 0; return html.replace(/<article class="tax-level"[^>]*>/g, (m) => { const k = i++, ring = (j) => `cx="75" cy="${f1(100 - 6 - j * 5.2)}" rx="${f1(9 + j * 7)}" ry="${f1(6 + j * 5.2)}"`;
    return `${m}<svg class="nest" viewBox="${64 - n * 7} ${f1(92 - n * 10.4)} ${n * 14 + 22} ${f1(10 + n * 10.4)}" aria-hidden="true">${Array.from({ length: n }, (_, j) => n - 1 - j).map((j) => `<ellipse ${ring(j)}${j === k ? ' class="here"' : j < k ? ' class="in"' : ''}/>`).join('')}</svg>`; }); };

  const casesPage = (html) => {
    const desc = 'Tests of machines, and one horse, that did not mean what people thought they meant.';
    return html.replace(/<title>[\s\S]*?<\/title>/, '<title>Cases · AI Evaluation Atlas</title>').replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, `$1${desc}`)
      .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, '$1Cases · AI Evaluation Atlas')
      .replace(/<head>[\s\S]*?<\/head>/, (h) => h.replace(/atlas\/guides\//g, 'atlas/cases/').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, ''))
      .replace(/(<main[^>]*>)[\s\S]*?<\/main>/, (m, a) => `${a}<header class="entry-header"><h1>Things that happened</h1><p class="summary">${cases.length} tests, one of them of a horse, and what each one turned out to be testing.</p></header>
${cases.map((c) => `<article class="case" id="${c.id}">${tell(c, 'h2')}<p class="more">In the atlas: ${c.on.filter((s) => byUrl.has(s)).map((s) => `<a href="${byUrl.get(s).url}">${esc(byUrl.get(s).title)}</a>`).join(', ')}</p></div></article>`).join('\n')}
<p class="foot-note">Each of these is told from the page named under it. They are here to make the entries easier to remember, and are not part of what the atlas has reviewed.</p></main>`);
  };
  mkdirSync(join(to, 'cases'), { recursive: true });
  writeFileSync(join(to, 'cases/index.html'), casesPage(readFileSync(join(to, 'guides/index.html'), 'utf8')));
  const map = join(to, 'sitemap-0.xml'), xml = readFileSync(map, 'utf8');
  writeFileSync(map, xml.replace(/<url><loc>([^<]*)guides\/<\/loc>/, (m, a) => `<url><loc>${a}cases/</loc></url>${m}`));

  const pages = new Map(entries.map((e) => [e.url.replace(base, '') + 'index.html', e]));
  return (html, page) => {
    // Misconceptions become a wrong answer in pencil and a correction in red.
    html = html.replace(/<p class="mc-label mc-label-(myth|reality)">/g, '<p class="mc-label mc-label-$1 visually-hidden">');
    if (pages.has(page)) return entry(html, pages.get(page));
    if (page === 'guides/index.html') return guides(html);
    if (page.startsWith('guides/')) return guide(html, page.split('/')[1]);
    // Start Here opens with the horse.
    if (page === 'how-to-use/index.html') return html.replace('<section aria-labelledby="reading-order">', (m) => `<section class="case one" aria-label="Something that happened">${tell(cases[0], 'h2')}<p class="more"><a href="${base}cases/">More things that happened</a></p></div></section>${m}`);
    if (page === 'taxonomy/index.html') return taxonomy(html);
    return page === 'lifecycle/index.html' ? lifecycle(html) : html;
  };
}
