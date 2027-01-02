#!/usr/bin/env node
// Собирает страницы для поисковиков из site/index.html, TEXT в site/site.js, velimit.json и site-src/.
//   node tools/build-site.mjs           собрать
//   node tools/build-site.mjs --check   проверить, что в репозитории лежит свежая сборка
// Открывать сайт поиску: "index": true в site-src/config.json. Только по прямому слову владельца,
// и вместе с этим на сервере нужен другой заголовок X-Robots-Tag (см. docs/SEO.md).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { LANGS, PAGES, DOCS, HOME, LINKS, UPDATED, BACK, VERSIONS_TITLE } from '../site-src/content.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const check = process.argv.includes('--check');
const config = JSON.parse(read('site-src/config.json'));
const info = JSON.parse(read('velimit.json'));
const origin = config.origin;
const js = read('site/site.js');
const pick = (re) => { const m = re.exec(js); if (!m) throw new Error(`Нет в site.js: ${re}`); return m[1]; };
const TEXT = new Function(`return ${pick(/const TEXT = (\{[\s\S]*?\n\});/)}`)();
const WINDOWS = new Function(`return ${pick(/const WINDOWS = (\{.*\});/)}`)();
const PICTURES = pick(/const PICTURES = '([^']*)'/);
const CERT = pick(/const CERT = '([^']*)'/);
const app = info.open || info.app;
if (app.url.includes('{invite}')) throw new Error('Открытой версии нет: страницы скачивания собирать не из чего.');
const appPath = new URL(app.url).pathname;
const LABELS = new Function(`return ${pick(/const LABELS = (\{.*\});/)}`)();
const LOCALE = { da: 'da-DK', en: 'en-GB', uk: 'uk-UA', ru: 'ru-RU' };
const OG_LOCALE = { da: 'da_DK', en: 'en_GB', uk: 'uk_UA', ru: 'ru_RU' };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (d, lang) => new Date(`${d}T12:00:00Z`).toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---------- выходные файлы ----------
const out = new Map();
const lastmodFile = 'site-src/lastmod.json';
const lastmod = fs.existsSync(path.join(root, lastmodFile)) ? JSON.parse(read(lastmodFile)) : {};
const today = new Date().toISOString().slice(0, 10);
const sitemap = [];
// Дата меняется, только когда меняется содержимое страницы, а не настройка индексации.
function stamp(url, content) {
  const hash = crypto.createHash('sha256').update(content.replace(/<meta name="robots"[^>]*>\n/, '')).digest('hex').slice(0, 16);
  if (lastmod[url]?.hash !== hash) lastmod[url] = { hash, date: today };
  return lastmod[url].date;
}

// ---------- история версий ----------
const history = JSON.parse(read('site-src/history.json'));
if (info.app.notes && !history.some((v) => v.code === info.app.code)) {
  const { code, name, date, notes } = info.app;
  history.unshift({ code, name, date, notes });
}
out.set('site-src/history.json', `${JSON.stringify(history, null, 1)}\n`);

// ---------- общее для head ----------
const urlOf = (lang, page) => `/${lang}/${page ? `${page}/` : ''}`;
function alternates(page) {
  const list = LANGS.map((l) => [l, urlOf(l, page)]);
  list.push(['x-default', page ? urlOf('en', page) : '/']);
  return list.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${origin}${u}">`).join('\n');
}
const robots = config.index ? '' : '<meta name="robots" content="noindex,nofollow">\n';
function social(lang, title, description, url) {
  return [
    ['og:type', 'website'], ['og:site_name', 'Velimit'], ['og:title', title], ['og:description', description],
    ['og:locale', OG_LOCALE[lang]], ...(url ? [['og:url', url]] : []),
    ['og:image', `${origin}/og/${lang}.png`], ['og:image:width', '1200'], ['og:image:height', '630'],
  ].map(([p, c]) => `<meta property="${p}" content="${esc(c)}">`).join('\n') + '\n<meta name="twitter:card" content="summary_large_image">';
}
function jsonLd(lang) {
  const data = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Velimit',
    description: HOME[lang].description, url: `${origin}${urlOf(lang)}`,
    operatingSystem: 'Android 8.0+', applicationCategory: 'TravelApplication',
    softwareVersion: app.name, dateModified: app.date, inLanguage: ['da', 'en', 'uk', 'ru'],
    image: `${origin}/icon.png`, screenshot: `${origin}/img/main-${lang}.webp`,
    author: { '@type': 'Organization', name: 'Velimit', url: `${origin}/` },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'DKK' },
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

// ---------- главная: из site/index.html ----------
const template = read('site/index.html');

function shots(lang) {
  return TEXT[lang].shots.map(([name, title, text]) => {
    const wide = WINDOWS[name];
    const suffix = !wide ? lang : lang === 'ru' || lang === 'uk' ? 'cyr' : 'lat';
    const [w, h] = wide ? wide.size : [720, 1480];
    const pictures = (wide ? wide.files : [name]).map((file) => {
      const src = `/img/${file}-${suffix}.webp${PICTURES}`;
      return `<a href="${src}"><img loading="lazy" width="${w}" height="${h}" alt="${esc(title)}" src="${src}"></a>`;
    }).join('');
    return `<article class="${wide ? `wide ${name}` : ''}"><div class="pictures">${pictures}</div><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></article>`;
  }).join('\n');
}

const FOOTER = (lang) => PAGES.map((p) => `<a href="${urlOf(lang, p)}">${esc(p === 'versions' ? VERSIONS_TITLE[lang] : DOCS[p][lang][0])}</a>`).join(' ');

/** lang: язык страницы; fixed: отдельный адрес языка (/da/), иначе это корень и личные страницы. */
function home(lang, fixed) {
  const t = TEXT[lang];
  const url = `${origin}${fixed ? urlOf(lang) : '/'}`;
  const head = ['<!--seo-->', `<title>${esc(HOME[lang].title)}</title>`,
    `<meta name="description" content="${esc(HOME[lang].description)}">`,
    robots.trim(),
    // У корня нет canonical и og:url: этот же файл открывается по личному приглашению.
    fixed ? `<link rel="canonical" href="${url}">` : '',
    alternates(''), social(lang, HOME[lang].title, HOME[lang].description, fixed ? url : ''),
    !fixed && config.verification.google ? `<meta name="google-site-verification" content="${esc(config.verification.google)}">` : '',
    !fixed && config.verification.bing ? `<meta name="msvalidate.01" content="${esc(config.verification.bing)}">` : '',
    fixed ? jsonLd(lang) : '', '<!--/seo-->'].filter(Boolean).join('\n');
  let html = template.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head);
  html = html.replace(/<html lang="\w+"[^>]*>/, `<html lang="${lang}"${fixed ? ` data-lang="${lang}"` : ''}>`);

  const manual = !!info.open;
  html = html.replace(/<(\w+)([^>]*\sdata-t="(\w+)"[^>]*)>[\s\S]*?<\/\1>/g, (_, tag, attrs, key) => {
    const value = t[key === 'keepText' && manual ? 'keepManual' : key];
    return `<${tag}${attrs}>${esc(value ?? '')}</${tag}>`;
  });
  html = html.replace(/(<img id="screen" src=")[^"]*(")/, `$1/img/main-${lang}.webp${PICTURES}$2`)
    .replace(/(<img id="screen"[^>]*\salt=")[^"]*(")/, (_, a, b) => a + esc(t.alt) + b);
  const inside = (id, tag, body) => {
    html = html.replace(new RegExp(`(<${tag}\\b[^>]*\\sid="${id}"[^>]*>)[\\s\\S]*?(</${tag}>)`), (_, a, b) => a + body + b);
  };
  inside('facts', 'ul', t.list.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('\n'));
  inside('how', 'ol', ['get', 'open', 'allow', 'closedMaybe'].map((s) => `<li>${esc(t.steps[s])}</li>`).join('')
    + `<li>${esc(t.protectPublic)}</li>`);
  inside('problems', 'dl', t.problems.map(([h, p], i) => `<dt>${esc(h)}</dt><dd>${esc(i === t.problems.length - 1 ? t.stuckPublic : p)}</dd>`).join(''));
  html = html.replace(/<!--shots-->[\s\S]*?<!--\/shots-->/, () => `<!--shots-->${shots(lang)}<!--/shots-->`);

  const show = (re, visible) => {
    html = html.replace(re, (tag) => visible ? tag.replace(/ hidden(?=[ >])/, '') : / hidden[ >]/.test(tag) ? tag : tag.replace(/>$/, ' hidden>'));
  };
  show(/<p id="closed"[^>]*>/, !info.open);
  // Без JavaScript на языковых страницах всё для скачивания уже на месте.
  show(/<a class="get" id="get"[^>]*>/, fixed);
  for (const id of ['install', 'check', 'about', 'tester']) show(new RegExp(`<section id="${id}"[^>]*>`), fixed);
  show(/<a class="get second" id="connect"[^>]*>/, false);
  show(/<a class="get outline" id="applyTop"[^>]*>/, fixed);
  show(/<p id="own"[^>]*>/, false);
  show(/<p id="contact"[^>]*>/, fixed);
  show(/<a id="privacy"[^>]*>/, fixed);
  html = html.replace(/<a class="get" id="get"[^>]*>/, (tag) => tag.replace(/ href="[^"]*"/, '').replace('id="get"', fixed ? `id="get" href="${appPath}"` : 'id="get"'));
  for (const id of ['apply', 'applyTop']) {
    if (fixed) html = html.replace(`id="${id}"`, `id="${id}" href="${pick(/const TESTER_FORM = '([^']*)'/)}?lang=${lang}"`);
  }
  inside('sha', 'code', fixed ? app.sha256 : '');
  inside('cert', 'code', fixed ? CERT : '');
  html = html.replace(/<a id="mail"[^>]*>[\s\S]*?<\/a>/, fixed && info.contact ? `<a id="mail" href="mailto:${info.contact}">${info.contact}</a>` : '<a id="mail"></a>')
    .replace(/<a id="privacy"([^>]*)>/, (_, a) => `<a id="privacy"${a.replace(/ href="[^"]*"/, '')}${fixed ? ` href="/privacy.html${lang === 'ru' ? '#ru' : ''}"` : ''}>`);
  inside('version', 'p', fixed ? esc(t.version(app.name, day(app.date, lang), (app.size / 1e6).toLocaleString(LOCALE[lang], { maximumFractionDigits: 1 }))) : '');
  inside('langs', 'nav', LANGS.map((l) => `<a href="${urlOf(l)}" hreflang="${l}"${fixed && l === lang ? ' aria-current="page"' : ''}>${LABELS[l]}</a>`).join(''));
  inside('pages', 'nav', LANGS.map((l) => `<span lang="${l}"${l === lang ? '' : ' hidden'}>${FOOTER(l)}</span>`).join('\n'));
  return html;
}

const rootPage = home('da', false);
out.set('site/index.html', rootPage);
const homeDates = [stamp('/', rootPage)];
sitemap.push(['/', homeDates[0]]);
for (const lang of LANGS) {
  const page = home(lang, true);
  out.set(`site${urlOf(lang)}index.html`, page);
  sitemap.push([urlOf(lang), stamp(urlOf(lang), page)]);
}

// ---------- информационные страницы ----------
function inline(text, lang) {
  return esc(text)
    .replace('{contact}', () => (info.contact ? `<a href="mailto:${esc(info.contact)}">${esc(info.contact)}</a>` : ''))
    .replace(/\[([^\]]+)\]\((\w+)\)/g, (_, label, key) => {
      const href = key === 'privacy' ? `/privacy.html${lang === 'ru' ? '#ru' : ''}` : PAGES.includes(key) ? urlOf(lang, key) : LINKS[key];
      if (!href) throw new Error(`Нет ссылки ${key}`);
      return `<a href="${esc(href)}"${href.startsWith('http') ? ' rel="noopener"' : ''}>${label}</a>`;
    });
}
function blocks(lines, lang) {
  let html = '';
  let list = [];
  const flush = () => { if (list.length) html += `<ul class="plain">${list.join('')}</ul>\n`; list = []; };
  for (const line of lines) {
    if (line.startsWith('- ')) { list.push(`<li>${inline(line.slice(2), lang)}</li>`); continue; }
    flush();
    html += `<p>${inline(line, lang)}</p>\n`;
  }
  flush();
  return html;
}
for (const page of PAGES) {
  for (const lang of LANGS) {
    const url = urlOf(lang, page);
    const title = page === 'versions' ? VERSIONS_TITLE[lang] : DOCS[page][lang][0];
    const body = page === 'versions'
      ? history.map((v) => `<h2>${esc(v.name)}, <time datetime="${v.date}">${esc(day(v.date, lang))}</time></h2>\n<p>${esc(v.notes[lang])}</p>`).join('\n')
      : DOCS[page][lang][1].map(([h, lines]) => `<h2>${esc(h)}</h2>\n${blocks(lines, lang)}`).join('');
    const first = page === 'versions' ? history[0].notes[lang] : DOCS[page][lang][1][0][1][0];
    const description = `Velimit: ${title}. ${first.replace(/^- /, '').replace(/\[([^\]]+)\]\(\w+\)/g, '$1').replace('{contact}', info.contact || '')}`.slice(0, 160);
    const render = (date) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} – Velimit</title>
<meta name="description" content="${esc(description)}">
${robots}<link rel="canonical" href="${origin}${url}">
${alternates(page)}
${social(lang, `${title} – Velimit`, description, `${origin}${url}`)}
<link rel="icon" href="/icon.png">
<link rel="stylesheet" href="/site.css">
</head>
<body>
<header>
  <a class="brand" href="${urlOf(lang)}"><img src="/icon.png" alt="" width="36" height="36">Velimit</a>
  <nav aria-label="Language">${LANGS.map((l) => `<a href="${urlOf(l, page)}" hreflang="${l}"${l === lang ? ' aria-current="page"' : ''}>${LABELS[l]}</a>`).join('')}</nav>
</header>
<main class="doc">
<section>
<h1>${esc(title)}</h1>
${date ? `<p class="small">${UPDATED[lang]}: ${esc(day(date, lang))}</p>\n` : ''}${body}
</section>
</main>
<footer>
  <nav class="pages">${FOOTER(lang)}</nav>
  <p><a href="${urlOf(lang)}">${BACK[lang]}</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, ODbL</a></p>
</footer>
</body>
</html>
`;
    const date = stamp(url, render(''));
    out.set(`site${url}index.html`, render(date));
    sitemap.push([url, date]);
  }
}

// ---------- политика конфиденциальности: только head и почта, текст не меняем ----------
let privacy = read('site/privacy.html').replace(/<meta name="robots"[^>]*>\n/, '').replace(/<link rel="canonical"[^>]*>\n/, '');
privacy = privacy.replace('<link rel="icon"', () => `${robots}<link rel="canonical" href="${origin}/privacy.html">\n<link rel="icon"`);
if (info.contact) privacy = privacy.replace(/<a class="mail"[^>]*>[^<]*<\/a>/g, `<a class="mail" href="mailto:${info.contact}">${info.contact}</a>`);
out.set('site/privacy.html', privacy);
sitemap.push(['/privacy.html', stamp('/privacy.html', privacy)]);

// ---------- robots.txt, sitemap.xml, IndexNow ----------
// /i/ и /download/ сюда не пишем: их закрывает заголовок X-Robots-Tag, а его виден только без запрета обхода.
out.set('site/robots.txt', config.index ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
out.set('site/sitemap.xml', config.index ? `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(([u, d]) => `<url><loc>${origin}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
` : null);
out.set(`site/${config.indexNowKey}.txt`, `${config.indexNowKey}\n`);
out.set(lastmodFile, `${JSON.stringify(lastmod, null, 1)}\n`);

let stale = 0;
for (const [file, content] of out) {
  const full = path.join(root, file);
  const old = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
  if (old === content) continue;
  stale++;
  if (check) { console.log(`устарел: ${file}`); continue; }
  if (content === null) { fs.unlinkSync(full); continue; }
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}
console.log(`${check ? 'Устарело' : 'Записано'}: ${stale}. Индексация: ${config.index ? 'ОТКРЫТА' : 'закрыта'}.`);
if (check && stale) process.exit(1);
