#!/usr/bin/env node
// Сообщает Bing и другим участникам IndexNow адреса из sitemap.xml. Запускать после открытия сайта
// поиску и после изменения страниц. Личные адреса сюда попасть не могут: берётся только sitemap.
import fs from 'node:fs';
const config = JSON.parse(fs.readFileSync(new URL('../site-src/config.json', import.meta.url), 'utf8'));
if (!config.index) { console.log('Индексация закрыта, ничего не отправляю.'); process.exit(1); }
const xml = fs.readFileSync(new URL('../site/sitemap.xml', import.meta.url), 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.some((u) => /\/(i|download)\//.test(u))) throw new Error('В sitemap личный или файловый адрес.');
const answer = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(config.origin).host, key: config.indexNowKey,
    keyLocation: `${config.origin}/${config.indexNowKey}.txt`, urlList }),
});
console.log(`Отправлено адресов: ${urlList.length}, ответ ${answer.status}`);
process.exit(answer.ok ? 0 : 1);
