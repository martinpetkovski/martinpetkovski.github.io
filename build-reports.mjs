// Builds the pages of the reports in Истражувања for search engines and for
// link previews on social media.
//
// A report is a markdown page in n/pages/ whose back link goes to
// /istrazuvanja/ (<!-- back: /istrazuvanja/ Истражувања -->). For each one
// this writes istrazuvanja/<slug>/:
//   index.html   the article already in the HTML, so search engines and the
//                link previews of Facebook, X, Viber, Telegram, WhatsApp and
//                LinkedIn see it without running scripts, with its title,
//                description, canonical address, Open Graph and Twitter tags
//                and structured data. In the browser n/utils/dev.js lays it
//                out as on /n/?<slug>, which now leads here.
//   cover.png    the 1200×630 image shown when the page is shared, and
//   cover-16x9.png, cover-4x3.png, cover-1x1.png   the shapes Google asks
//                for in an article's structured data.
// The images are drawn with headless Chrome or Edge, and redrawn only when
// their text or design changes. The script also writes the share tags and
// images of /istrazuvanja/, the section's entries in sitemap.xml and the
// feed istrazuvanja/feed.xml.
//
// A report may set its description for search results and previews with
// <!-- description: ... --> (up to about 155 characters); otherwise the bold
// line under its title is used.
//
// Run: node build-reports.mjs   (set CHROME_PATH if Chrome is not found)
// The "Build report pages" workflow runs it on GitHub after every push that
// touches a report, and commits what changed.

import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {spawn, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://www.najjak.com';
const AUTHOR = {
    id: `${SITE}/#martin`,
    name: 'Martin Petkovski',
    localName: 'Мартин Петковски',
    // Shown on the reports and their images: they are written together with Claude agents.
    byline: 'Мартин Петковски + Claude Agents',
    url: `${SITE}/`,
    twitter: '@misteriozen',
};
const SECTION = {
    path: '/istrazuvanja/',
    name: 'Истражувања',
    page: 'istrazuvanja/index.html',
    feed: 'istrazuvanja/feed.xml',
    description: 'Политички мислења и истражувања на Мартин Петковски, засновани на јавно достапни извори и вреднувани според Основните принципи на македонската идеологија.',
};
const TIME_ZONE = 'Europe/Skopje';

// The share image first; the other three are listed in the structured data.
const FORMATS = [
    {suffix: '', width: 1200, height: 630},
    {suffix: '-16x9', width: 1200, height: 675},
    {suffix: '-4x3', width: 1200, height: 900},
    {suffix: '-1x1', width: 1200, height: 1200},
];
// Raise to redraw every image after a change to coverHtml().
const COVER_DESIGN = 3;
// WhatsApp leaves out preview images larger than this.
const SHARE_IMAGE_LIMIT = 300 * 1024;

const MONTHS = ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули',
    'август', 'септември', 'октомври', 'ноември', 'декември'];

const {marked} = await import(pathToFileURL(path.join(ROOT, 'n/utils/lib/marked-es6.js')).href);
marked.setOptions({langPrefix: ''});

const read = file => readFile(path.join(ROOT, file), 'utf8').then(text => text.replace(/^\uFEFF/, ''));
const exists = file => existsSync(path.join(ROOT, file));
const pad = n => String(n).padStart(2, '0');

async function write(file, data) {
    const full = path.join(ROOT, file);
    if (existsSync(full) && (await readFile(full)).equals(Buffer.from(data))) return false;
    await mkdir(path.dirname(full), {recursive: true});
    await writeFile(full, data);
    console.log(`  wrote ${file}`);
    return true;
}

function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// JSON inside <script> must not be able to close the element.
function jsonLd(data) {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}

function longDate(day) {
    const [year, month, date] = day.split('-').map(Number);
    return `${date} ${MONTHS[month - 1]} ${year}`;
}

// The day in Skopje, as 2026-12-20.
function dayOf(time) {
    const parts = new Intl.DateTimeFormat('en-CA', {timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'})
        .formatToParts(time);
    const get = type => parts.find(part => part.type === type).value;
    return `${get('year')}-${get('month')}-${get('day')}`;
}

const today = () => dayOf(new Date());

// The start of a day in Skopje as a full ISO 8601 time: 2026-12-20T00:00:00+01:00.
function isoTime(day) {
    const zone = new Intl.DateTimeFormat('en', {timeZone: TIME_ZONE, timeZoneName: 'longOffset'})
        .formatToParts(new Date(`${day}T12:00:00Z`)).find(part => part.type === 'timeZoneName').value;
    return `${day}T00:00:00${zone === 'GMT' ? '+00:00' : zone.replace('GMT', '')}`;
}

// Markdown inline text to plain text: links keep their words, marks go.
function plain(markdown) {
    return markdown
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[(\d+)\]/g, '')
        .replace(/[*_`]+/g, '')
        .replace(/\s+([,.;:])/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
}

function shorten(text, max) {
    if (text.length <= max) return text;
    const cut = text.slice(0, max - 1);
    return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}…`;
}

function git(args) {
    const result = spawnSync('git', args, {cwd: ROOT, encoding: 'utf8'});
    return result.status === 0 ? result.stdout.trim() : '';
}

// The day a page last changed: today while its files have uncommitted
// changes, otherwise the day of the last commit that touched them.
function lastChanged(files) {
    const present = files.filter(exists);
    if (present.length === 0) return today();
    if (git(['status', '--porcelain', '--', ...present])) return today();
    const time = git(['log', '-1', '--format=%cI', '--', ...present]);
    return time ? dayOf(new Date(time)) : today();
}

const latest = (...days) => days.filter(Boolean).sort().pop();

// The styles and scripts the /n/ viewer loads, with their versions, so a
// report's page loads the same files and can start fetching them early.
async function viewerAssets() {
    const shell = await read('n/index.html');
    const devJs = await read('n/utils/dev.js');
    const css = shell.match(/href="docs\/assets\/css\/(main\.css[^"]*)"/);
    const js = shell.match(/src="\.\/utils\/(dev\.js[^"]*)"/);
    const fonts = shell.match(/href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/);
    const imports = [...devJs.matchAll(/^import\s[^'"]*['"](\.\/[^'"]+)['"]/gm)]
        .map(match => `/n/utils/${match[1].slice(2)}`);
    return {
        css: `/n/docs/assets/css/${css ? css[1] : 'main.css'}`,
        js: `/n/utils/${js ? js[1] : 'dev.js'}`,
        fonts: fonts ? fonts[1].replace(/&amp;/g, '&') : null,
        imports,
    };
}

// ---------------------------------------------------------------- reports

async function findReports() {
    const files = (await readdir(path.join(ROOT, 'n/pages'))).filter(file => file.endsWith('.md')).sort();
    const reports = [];
    for (const file of files) {
        const slug = file.slice(0, -3);
        const markdown = await read(`n/pages/${file}`);
        const back = markdown.match(/<!--\s*back:\s*(\S+)\s+(.+?)\s*-->/);
        if (!back || back[1] !== SECTION.path) continue;
        reports.push(parseReport(slug, markdown, back[2]));
    }
    return reports.sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
}

function parseReport(slug, markdown, backName) {
    const where = `n/pages/${slug}.md`;
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`${where}: a report's file name may hold only a-z, 0-9 and -`);
    const lines = markdown.split(/\r?\n/);
    const titleAt = lines.findIndex(line => /^# /.test(line));
    if (titleAt < 0) throw new Error(`${where} has no title (# ...)`);
    const title = plain(lines[titleAt].slice(2));

    let at = titleAt + 1;
    const nextParagraph = () => {
        while (at < lines.length && !lines[at].trim()) at++;
        const start = at;
        while (at < lines.length && lines[at].trim()) at++;
        return lines.slice(start, at).join(' ').trim();
    };
    let deck = '';
    let paragraph = nextParagraph();
    if (/^\*\*[^*].*\*\*$/.test(paragraph)) {
        deck = plain(paragraph);
        paragraph = nextParagraph();
    }
    const dated = paragraph.match(/^(\d{1,2})\.?\s+(\p{L}+)\s+(\d{4})\s*·/u);
    const month = dated ? MONTHS.indexOf(dated[2].toLowerCase()) + 1 : 0;
    if (!month) throw new Error(`${where}: the paragraph after the title must start with the report's date, such as "20 декември 2026 · ..."`);
    const published = `${dated[3]}-${pad(month)}-${pad(Number(dated[1]))}`;

    const given = markdown.match(/<!--\s*description:\s*([\s\S]+?)\s*-->/);
    const description = given ? given[1].replace(/\s+/g, ' ') : shorten(deck || title, 158);

    const body = markdown.split(/^## (?:Референци|References)\s*$/m)[0];
    const wordCount = plain(body).split(/\s+/).filter(word => /\p{L}/u.test(word)).length;
    const cyrillic = (markdown.match(/[\u0400-\u04FF]/g) || []).length;
    const latin = (markdown.match(/[A-Za-z]/g) || []).length;

    const sources = [`n/pages/${slug}.md`, `n/pages/${slug}.refs.json`, `n/pages/${slug}.people.json`];
    return {
        slug, markdown, backName, title, deck, description, published, wordCount,
        lang: cyrillic > latin ? 'mk' : 'en',
        modified: latest(published, lastChanged(sources)),
        url: `${SITE}${SECTION.path}${slug}/`,
        dir: `${SECTION.path.slice(1)}${slug}`,
        refs: exists(sources[1]) ? `/${sources[1]}` : null,
        people: exists(sources[2]) && /<!--\s*people\s*-->/.test(markdown) ? `/${sources[2]}` : null,
        ideology: markdown.includes('](/id/#clen-'),
        // <!-- draft --> marks a report that is not finished.
        draft: /<!--\s*draft\b/i.test(markdown),
    };
}

function shareTags({url, title, description, image, imageAlt, type, lang}) {
    return [
        `<meta property="og:type" content="${type}">`,
        '<meta property="og:site_name" content="NAJJAK.COM">',
        `<meta property="og:locale" content="${lang === 'mk' ? 'mk_MK' : 'en_US'}">`,
        `<meta property="og:url" content="${escapeHtml(url)}">`,
        `<meta property="og:title" content="${escapeHtml(title)}">`,
        `<meta property="og:description" content="${escapeHtml(description)}">`,
        `<meta property="og:image" content="${escapeHtml(image.url)}">`,
        `<meta property="og:image:secure_url" content="${escapeHtml(image.url)}">`,
        '<meta property="og:image:type" content="image/png">',
        `<meta property="og:image:width" content="${image.width}">`,
        `<meta property="og:image:height" content="${image.height}">`,
        `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}">`,
        '<meta name="twitter:card" content="summary_large_image">',
        `<meta name="twitter:site" content="${AUTHOR.twitter}">`,
        `<meta name="twitter:creator" content="${AUTHOR.twitter}">`,
        `<meta name="twitter:title" content="${escapeHtml(title)}">`,
        `<meta name="twitter:description" content="${escapeHtml(description)}">`,
        `<meta name="twitter:image" content="${escapeHtml(image.url)}">`,
        `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}">`,
    ];
}

const authorLd = {
    '@type': 'Person',
    '@id': AUTHOR.id,
    name: AUTHOR.name,
    alternateName: AUTHOR.localName,
    url: AUTHOR.url,
};

const imageLd = image => ({'@type': 'ImageObject', url: image.url, width: image.width, height: image.height});

function breadcrumbLd(id, trail) {
    return {
        '@type': 'BreadcrumbList',
        '@id': id,
        itemListElement: trail.map(([name, item], i) => ({
            '@type': 'ListItem', position: i + 1, name, ...(item ? {item} : {}),
        })),
    };
}

function reportPage(report, assets, section) {
    const {slug, title, description, url, lang, images} = report;
    const published = isoTime(report.published);
    const modified = isoTime(report.modified);
    const imageAlt = `${title} — ${SECTION.name}, najjak.com`;
    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Article',
                '@id': `${url}#article`,
                headline: title,
                description,
                image: images.slice(1).map(imageLd),
                datePublished: published,
                dateModified: modified,
                author: authorLd,
                publisher: {'@id': AUTHOR.id},
                inLanguage: lang,
                articleSection: SECTION.name,
                wordCount: report.wordCount,
                isAccessibleForFree: true,
                ...(report.draft ? {creativeWorkStatus: 'Draft'} : {}),
                mainEntityOfPage: {'@id': url},
                isPartOf: {'@id': `${SITE}${SECTION.path}#collection`},
            },
            {
                '@type': 'WebPage',
                '@id': url,
                url,
                name: title,
                description,
                inLanguage: lang,
                datePublished: published,
                dateModified: modified,
                primaryImageOfPage: imageLd(images[0]),
                breadcrumb: {'@id': `${url}#breadcrumb`},
                isPartOf: {'@id': `${SITE}/#website`},
            },
            breadcrumbLd(`${url}#breadcrumb`, [
                ['NAJJAK.COM', `${SITE}/`],
                [section.title, `${SITE}${SECTION.path}`],
                [title, null],
            ]),
        ],
    };
    const preload = [report.refs, report.people, report.ideology ? '/id/ideology.md' : null].filter(Boolean);
    const head = [
        '<meta charset="UTF-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
        `<title>${escapeHtml(title)} — najjak.com</title>`,
        `<meta name="description" content="${escapeHtml(description)}">`,
        `<link rel="canonical" href="${url}">`,
        `<meta name="author" content="${AUTHOR.byline}">`,
        '<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">',
        '<meta name="theme-color" content="#ffffff">',
        '<link rel="icon" type="image/png" href="/n/docs/assets/images/favicon.png">',
        `<link rel="alternate" type="application/atom+xml" title="${escapeHtml(section.title)} — najjak.com" href="/${SECTION.feed}">`,
        ...shareTags({url, title, description, image: images[0], imageAlt, type: 'article', lang}),
        `<meta property="article:published_time" content="${published}">`,
        `<meta property="article:modified_time" content="${modified}">`,
        `<meta property="article:author" content="${AUTHOR.url}">`,
        `<meta property="article:section" content="${SECTION.name}">`,
        `<script type="application/ld+json">${jsonLd(data)}</script>`,
        // The article shows once utils/dev.js has laid it out (main.css);
        // without scripts it shows at once.
        "<script>document.documentElement.classList.add('js')</script>",
        '<link rel="preconnect" href="https://fonts.googleapis.com">',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        ...(assets.fonts ? [`<link href="${escapeHtml(assets.fonts)}" rel="stylesheet">`] : []),
        `<link href="${assets.css}" rel="stylesheet">`,
        `<script type="module" src="${assets.js}"></script>`,
        ...assets.imports.map(href => `<link rel="modulepreload" href="${href}">`),
        ...preload.map(href => `<link rel="preload" href="${href}" as="fetch" crossorigin>`),
    ];
    return `<!DOCTYPE html>
<!-- Built by build-reports.mjs from n/pages/${slug}.md: change the markdown, not this file. -->
<html lang="${lang}" prefix="og: https://ogp.me/ns# article: https://ogp.me/ns/article#">
    <head>
        ${head.join('\n        ')}
    </head>
    <body>
        <div class="page">
            <header class="topbar"><a class="home-btn" href="${SECTION.path}">[ ← ${escapeHtml(report.backName)} ]</a></header>
            <main id="n-content" class="content" data-page="${slug}" data-prerendered>
${marked(report.markdown).trim()}
            </main>
        </div>
    </body>
</html>
`;
}

// ---------------------------------------------------------------- covers

// The card: a label, the title as large as fits, and a footer line, in the
// typefaces of the site. window.coverReady says whether the fonts loaded and
// the text fits.
function coverHtml({label, title, left, right}, {width, height}) {
    const scale = Math.min(1.25, height / 630);
    const small = Math.min(1.15, scale);
    const pad = Math.round(64 * scale);
    const maxSize = Math.round(76 * Math.min(1.3, scale));
    return `<!DOCTYPE html>
<html lang="mk">
<head>
<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Source+Serif+4:opsz,wght@8..60,700&display=block" rel="stylesheet">
<style>
html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden;background:#ffffff}
.card{box-sizing:border-box;display:flex;flex-direction:column;width:${width}px;height:${height}px;padding:${pad}px 80px ${Math.round(pad * .9)}px;border-top:18px solid #1f4e9c;color:#1a1a1a;font-family:"Source Serif 4",serif}
.label{color:#1f4e9c;font:500 ${Math.round(23 * small)}px/1.2 "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase}
.title{display:flex;flex:1;align-items:center;min-height:0;padding:${Math.round(24 * scale)}px 0}
h1{margin:0;font-size:${maxSize}px;font-weight:700;line-height:1.1;letter-spacing:-.01em;text-wrap:balance;font-optical-sizing:auto}
.foot{display:flex;justify-content:space-between;align-items:baseline;gap:40px;padding-top:${Math.round(24 * small)}px;border-top:2px solid #1a1a1a;color:#555555;font:400 ${Math.round(25 * small)}px/1.2 "IBM Plex Mono",monospace;white-space:nowrap}
.foot b{color:#1a1a1a;font-weight:500}
</style>
</head>
<body>
<div class="card">
<div class="label">${escapeHtml(label)}</div>
<div class="title"><h1 id="title">${/^[„“”"«»‚‘’']/.test(title)
        ? `<span id="quote">${escapeHtml(title[0])}</span>${escapeHtml(title.slice(1))}`
        : escapeHtml(title)}</h1></div>
<div class="foot"><b>${escapeHtml(left)}</b><span>${escapeHtml(right)}</span></div>
</div>
<script>
window.coverReady = (async () => {
    const sample = ${JSON.stringify(title + label.toUpperCase() + left + right).replace(/</g, '\\u003c')};
    await Promise.all([
        document.fonts.load('700 ${maxSize}px "Source Serif 4"', sample),
        document.fonts.load('500 25px "IBM Plex Mono"', sample),
        document.fonts.load('400 25px "IBM Plex Mono"', sample),
    ]);
    await document.fonts.ready;
    // The site's fonts, with their Cyrillic letters (а is U+0430), not a fallback.
    const hasCyrillic = range => range.split(',').some(part => {
        const [low, high = low] = part.trim().replace(/^U\\+/i, '').split('-');
        return parseInt(low.replace(/\\?/g, '0'), 16) <= 0x430 && 0x430 <= parseInt(high.replace(/\\?/g, 'F'), 16);
    });
    const loaded = family => [...document.fonts].some(face =>
        face.family.replace(/"/g, '') === family && face.status === 'loaded' && hasCyrillic(face.unicodeRange));
    // The footer line keeps one line: its type shrinks until the line fits.
    const foot = document.querySelector('.foot');
    for (let footSize = parseFloat(getComputedStyle(foot).fontSize); foot.scrollWidth > foot.clientWidth && footSize > 16; footSize--) {
        foot.style.fontSize = (footSize - 1) + 'px';
    }
    const title = document.getElementById('title');
    const box = title.parentElement;
    const room = box.clientHeight - parseFloat(getComputedStyle(box).paddingTop) * 2;
    // An opening quote hangs in the margin, so the letters line up with the label.
    const quote = document.getElementById('quote');
    let size = ${maxSize};
    for (; size >= 30; size -= 2) {
        title.style.fontSize = size + 'px';
        if (quote) {
            quote.style.marginLeft = '0';
            quote.style.marginLeft = -quote.getBoundingClientRect().width + 'px';
        }
        if (title.offsetHeight <= room && title.scrollWidth <= box.clientWidth) break;
    }
    return {
        fonts: loaded('Source Serif 4') && loaded('IBM Plex Mono'),
        fits: size >= 30 && foot.scrollWidth <= foot.clientWidth,
        size,
    };
})();
</script>
</body>
</html>
`;
}

function coverHash(spec) {
    return createHash('sha256').update(JSON.stringify({design: COVER_DESIGN, formats: FORMATS, ...spec})).digest('hex').slice(0, 10);
}

function findChrome() {
    if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
    const candidates = [];
    if (process.platform === 'win32') {
        for (const base of [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]) {
            if (!base) continue;
            candidates.push(path.join(base, 'Google/Chrome/Application/chrome.exe'));
            candidates.push(path.join(base, 'Microsoft/Edge/Application/msedge.exe'));
        }
    } else if (process.platform === 'darwin') {
        candidates.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
        candidates.push('/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge');
    } else {
        for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']) {
            const found = spawnSync('which', [name], {encoding: 'utf8'});
            if (found.status === 0 && found.stdout.trim()) candidates.push(found.stdout.trim());
        }
    }
    const chrome = candidates.find(existsSync);
    if (!chrome) throw new Error('Chrome or Edge was not found to draw the share images; set CHROME_PATH.');
    return chrome;
}

function withTimeout(promise, ms, what) {
    let timer;
    return Promise.race([
        promise,
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`${what} took longer than ${ms / 1000} s`)), ms); }),
    ]).finally(() => clearTimeout(timer));
}

// Headless Chrome, driven over its DevTools protocol.
class Browser {
    async start() {
        this.temp = await mkdtemp(path.join(os.tmpdir(), 'najjak-covers-'));
        const args = [
            '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(this.temp, 'profile')}`,
            '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
            '--mute-audio', '--disable-extensions', '--force-device-scale-factor=1',
        ];
        if (process.platform === 'linux') args.push('--no-sandbox');
        args.push('about:blank');
        this.process = spawn(findChrome(), args, {stdio: ['ignore', 'ignore', 'pipe']});
        const endpoint = await withTimeout(new Promise((resolve, reject) => {
            let log = '';
            this.process.stderr.on('data', chunk => {
                log += chunk;
                const found = log.match(/DevTools listening on (ws:\/\/\S+)/);
                if (found) resolve(found[1]);
            });
            this.process.on('exit', code => reject(new Error(`Chrome stopped (${code}): ${log.trim()}`)));
            this.process.on('error', reject);
        }), 30000, 'Starting Chrome');
        const port = new URL(endpoint).port;
        const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        const tab = targets.find(target => target.type === 'page');
        this.socket = new WebSocket(tab.webSocketDebuggerUrl);
        await withTimeout(new Promise((resolve, reject) => {
            this.socket.onopen = resolve;
            this.socket.onerror = () => reject(new Error('Could not connect to Chrome'));
        }), 15000, 'Connecting to Chrome');
        this.nextId = 0;
        this.waiting = new Map();
        this.listeners = [];
        this.socket.onmessage = event => {
            const message = JSON.parse(event.data);
            if (message.id && this.waiting.has(message.id)) {
                const {resolve, reject} = this.waiting.get(message.id);
                this.waiting.delete(message.id);
                if (message.error) reject(new Error(message.error.message));
                else resolve(message.result);
            } else if (message.method) {
                this.listeners = this.listeners.filter(listener => !listener(message));
            }
        };
        await this.send('Page.enable');
    }

    send(method, params = {}) {
        const id = ++this.nextId;
        const reply = new Promise((resolve, reject) => this.waiting.set(id, {resolve, reject}));
        this.socket.send(JSON.stringify({id, method, params}));
        return withTimeout(reply, 60000, method);
    }

    once(method) {
        return new Promise(resolve => this.listeners.push(message => {
            if (message.method !== method) return false;
            resolve(message.params);
            return true;
        }));
    }

    async draw(htmlFile, {width, height}) {
        await this.send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
        const loaded = this.once('Page.loadEventFired');
        await this.send('Page.navigate', {url: pathToFileURL(htmlFile).href});
        await withTimeout(loaded, 60000, 'Loading the cover');
        const {result, exceptionDetails} = await this.send('Runtime.evaluate', {
            expression: 'window.coverReady', awaitPromise: true, returnByValue: true,
        });
        if (exceptionDetails) throw new Error(`The cover's script failed: ${exceptionDetails.text}`);
        const state = result.value;
        if (!state.fonts) throw new Error('The cover fonts did not load from Google Fonts (is the computer online?)');
        if (!state.fits) throw new Error(`The cover text does not fit ${width}×${height}`);
        const shot = await this.send('Page.captureScreenshot', {format: 'png', clip: {x: 0, y: 0, width, height, scale: 1}});
        return Buffer.from(shot.data, 'base64');
    }

    async close() {
        try { this.socket?.close(); } catch { /* already closed */ }
        if (this.process && this.process.exitCode === null) {
            const exited = new Promise(resolve => this.process.once('exit', resolve));
            this.process.kill();
            await withTimeout(exited, 10000, 'Closing Chrome').catch(() => {});
        }
        if (this.temp) await rm(this.temp, {recursive: true, force: true, maxRetries: 5, retryDelay: 200}).catch(() => {});
    }
}

let browser = null;

function pngSize(buffer) {
    if (buffer.length < 24 || buffer.toString('ascii', 1, 4) !== 'PNG') return null;
    return {width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20)};
}

// Draws a page's image in every format, unless those in place were drawn from
// the same text and design: the page's tags record that as cover.png?v=<hash>.
async function covers(dir, pageFile, spec, pageUrl) {
    const hash = coverHash(spec);
    const files = FORMATS.map(format => `${dir}/cover${format.suffix}.png`);
    const images = FORMATS.map(format => ({...format, url: `${pageUrl}cover${format.suffix}.png?v=${hash}`}));
    const page = exists(pageFile) ? await read(pageFile) : '';
    if (page.includes(`cover.png?v=${hash}`) && files.every(exists)) return images;

    if (!browser) {
        browser = new Browser();
        await browser.start();
    }
    const html = path.join(browser.temp, 'cover.html');
    for (const [i, format] of FORMATS.entries()) {
        await writeFile(html, coverHtml(spec, format));
        const image = await browser.draw(html, format);
        const size = pngSize(image);
        if (!size || size.width !== format.width || size.height !== format.height) {
            throw new Error(`${files[i]} came out ${size ? `${size.width}×${size.height}` : 'empty'}`);
        }
        if (i === 0 && image.length > SHARE_IMAGE_LIMIT) {
            console.warn(`  note: ${files[i]} has ${Math.round(image.length / 1024)} KB; WhatsApp shows no image over 300 KB`);
        }
        await write(files[i], image);
    }
    return images;
}

// ---------------------------------------------------- the section's page

// /istrazuvanja/ is written by hand, apart from the block of tags between
// its <!-- seo --> markers; its links to /n/?<slug> become the reports' own
// addresses.
async function updateSectionPage(reports, images, section) {
    const url = `${SITE}${SECTION.path}`;
    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${url}#collection`,
                url,
                name: section.title,
                description: SECTION.description,
                inLanguage: 'mk',
                isPartOf: {'@id': `${SITE}/#website`},
                author: authorLd,
                primaryImageOfPage: imageLd(images[0]),
                breadcrumb: {'@id': `${url}#breadcrumb`},
                mainEntity: {
                    '@type': 'ItemList',
                    itemListOrder: 'https://schema.org/ItemListOrderDescending',
                    numberOfItems: reports.length,
                    itemListElement: reports.map((report, i) => ({
                        '@type': 'ListItem', position: i + 1, url: report.url, name: report.title,
                    })),
                },
            },
            breadcrumbLd(`${url}#breadcrumb`, [['NAJJAK.COM', `${SITE}/`], [section.title, null]]),
        ],
    };
    const tags = [
        `<meta name="description" content="${escapeHtml(SECTION.description)}">`,
        `<link rel="canonical" href="${url}">`,
        '<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">',
        `<link rel="alternate" type="application/atom+xml" title="${escapeHtml(section.title)} — najjak.com" href="/${SECTION.feed}">`,
        ...shareTags({url, title: section.title, description: SECTION.description, image: images[0],
            imageAlt: `${section.title} — ${AUTHOR.byline}, najjak.com`, type: 'website', lang: 'mk'}),
        `<script type="application/ld+json">${jsonLd(data)}</script>`,
    ];

    let html = section.html;
    for (const {slug, draft} of reports) {
        html = html.replaceAll(`href="/n/?${slug}"`, `href="${SECTION.path}${slug}/"`);
        // A draft is labelled in the list, in front of its authors.
        const entry = new RegExp(`(<li><a href="${SECTION.path}${slug}/">[^\n]*?<span class="meta">)(?:<span class="draft">[^<]*</span> )?`);
        html = html.replace(entry, (_, start) => start + (draft ? '<span class="draft">Нацрт</span> ' : ''));
    }
    const block = /^([ \t]*)<!-- seo: written by build-reports\.mjs -->[\s\S]*?<!-- \/seo -->\r?\n/m;
    const indent = (html.match(block) || html.match(/^([ \t]*)<title>/m) || [, ''])[1];
    const text = ['<!-- seo: written by build-reports.mjs -->', ...tags, '<!-- /seo -->']
        .map(line => indent + line).join('\n') + '\n';
    if (block.test(html)) {
        html = html.replace(block, () => text);
    } else {
        html = html.replace(/^[ \t]*<meta name="description"[^>]*>\r?\n/m, '');
        html = html.replace(/^[ \t]*<title>.*<\/title>\r?\n/m, line => line + text);
    }
    return write(SECTION.page, html);
}

// ---------------------------------------------------------- sitemap, feed

async function updateSitemap(entries) {
    let xml = await read('sitemap.xml');
    if (!xml.includes('xmlns:image=')) {
        xml = xml.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    }
    const lines = xml.split('\n');
    const ours = line => {
        const loc = line.match(/<loc>([^<]+)<\/loc>/);
        return loc && loc[1].startsWith(`${SITE}${SECTION.path}`);
    };
    const first = lines.findIndex(ours);
    const kept = lines.filter(line => !ours(line));
    const at = first >= 0 ? first : kept.findIndex(line => line.includes('</urlset>'));
    kept.splice(at, 0, ...entries.map(({loc, lastmod, image}) =>
        `  <url><loc>${escapeHtml(loc)}</loc><lastmod>${lastmod}</lastmod><image:image><image:loc>${escapeHtml(image)}</image:loc></image:image></url>`));
    return write('sitemap.xml', kept.join('\n'));
}

function feedXml(reports, section, updated) {
    const url = `${SITE}${SECTION.path}`;
    const entries = reports.map(report => `  <entry>
    <title>${escapeHtml(report.title)}</title>
    <link rel="alternate" type="text/html" href="${report.url}"/>
    <id>${report.url}</id>
    <published>${isoTime(report.published)}</published>
    <updated>${isoTime(report.modified)}</updated>
    <summary>${escapeHtml(report.description)}</summary>
  </entry>`);
    return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="mk">
  <title>${escapeHtml(section.title)} — najjak.com</title>
  <subtitle>${escapeHtml(SECTION.description)}</subtitle>
  <link rel="self" type="application/atom+xml" href="${SITE}/${SECTION.feed}"/>
  <link rel="alternate" type="text/html" href="${url}"/>
  <id>${url}</id>
  <updated>${isoTime(updated)}</updated>
  <author><name>${AUTHOR.name}</name><uri>${AUTHOR.url}</uri></author>
  <icon>${SITE}/n/docs/assets/images/favicon.png</icon>
${entries.join('\n')}
</feed>
`;
}

// ------------------------------------------------------------------- main

try {
    const assets = await viewerAssets();
    const reports = await findReports();
    console.log(`Reports: ${reports.map(report => report.slug).join(', ') || 'none'}`);

    const sectionHtml = await read(SECTION.page);
    const named = sectionHtml.match(/<title>\s*([^<]+?)(?:\s+—\s+najjak\.com)?\s*<\/title>/);
    const section = {html: sectionHtml, title: named ? named[1] : SECTION.name};

    for (const report of reports) {
        if (report.description.length > 160) {
            console.warn(`  note: the description of ${report.slug} has ${report.description.length} characters; search results show about 155`);
        }
        report.images = await covers(report.dir, `${report.dir}/index.html`, {
            label: report.draft ? `${SECTION.name} · Нацрт` : SECTION.name, title: report.title, left: 'najjak.com', right: `${AUTHOR.byline} · ${longDate(report.published)}`,
        }, report.url);
        await write(`${report.dir}/index.html`, reportPage(report, assets, section));
    }

    const sectionImages = await covers('istrazuvanja', SECTION.page, {
        label: 'najjak.com', title: section.title, left: AUTHOR.byline, right: 'najjak.com/istrazuvanja',
    }, `${SITE}${SECTION.path}`);
    await updateSectionPage(reports, sectionImages, section);
    const sectionChanged = latest(lastChanged([SECTION.page]), ...reports.map(report => report.modified));

    await updateSitemap([
        {loc: `${SITE}${SECTION.path}`, lastmod: sectionChanged, image: sectionImages[0].url},
        ...reports.map(report => ({loc: report.url, lastmod: report.modified, image: report.images[0].url})),
    ]);
    await write(SECTION.feed, feedXml(reports, section, sectionChanged));
    console.log('Done.');
} finally {
    await browser?.close();
}
