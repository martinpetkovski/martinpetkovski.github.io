import {hyphenateMacedonian, stripSoftHyphensOnCopy} from './hyphenate-mk.js?v=4';

// The markdown pages, for the viewer (/n/?page) and for the reports' own
// pages (/istrazuvanja/<page>/) alike.
const PAGES = '/n/pages/';

// marked, loaded only by the viewer, which renders the markdown itself.
let markedLibrary = null;
function loadMarked() {
    markedLibrary ??= import('./lib/marked-es6.js').then(({marked}) => {
        marked.setOptions({langPrefix: ''});
        return marked;
    });
    return markedLibrary;
}

// highlight.js, loaded only by pages with code blocks. A block whose fence
// names a language highlight.js knows (```css) is highlighted as that
// language; the others are guessed, which tries every language and is slower.
async function highlightCode(content) {
    const blocks = content.querySelectorAll('pre > code');
    if (blocks.length === 0) return;
    const {hljs} = await import('./lib/highlight-es6.js');
    for (const block of blocks) {
        const language = block.className.trim();
        block.innerHTML = language && hljs.getLanguage(language)
            ? hljs.highlight(language, block.textContent).value
            : hljs.highlightAuto(block.textContent).value;
    }
}

const tocBox = macedonian =>
    `<div id="toc" class="toc" aria-label="${macedonian ? 'Содржина' : 'Contents'}" hidden></div>`;

// Runs at the end of this file, once every constant below is defined.
async function main() {
    const content = document.getElementById('n-content');
    let page, text, macedonian;

    if (content.hasAttribute('data-prerendered')) {
        // A report's own page, built by build-reports.mjs, already holds the
        // article, for search engines and link previews; it only needs laying out.
        page = content.dataset.page;
        // Links shared elsewhere pick up parameters such as Facebook's fbclid;
        // show the page's own address, so a link copied from it is clean.
        if (location.search) history.replaceState(null, '', location.pathname + location.hash);
        macedonian = document.documentElement.lang === 'mk';
        // marked keeps HTML comments, such as <!-- people -->.
        text = content.innerHTML;
        content.insertAdjacentHTML('afterbegin', tocBox(macedonian));
    } else {
        // The page is the one bare word in the address: ?sloboden-pecat. Links
        // shared elsewhere pick up parameters of their own, such as Facebook's
        // fbclid or utm_source, and older links may carry lang; any key=value
        // part is ignored.
        const words = location.search.substring(1).split('&')
            .filter(part => part && !part.includes('='));
        page = words.length > 0 ? safeDecode(words[0]) : 'index';

        // Pages that were renamed keep their old address working.
        const renamed = {'sloboden-pecat-sporot-za-imeto': 'sloboden-pecat'};
        if (renamed[page]) page = renamed[page];

        // Show the page's own address, so a link copied from it is clean.
        if (page !== 'index' && location.search !== `?${page}`) {
            history.replaceState(null, '', `?${page}${location.hash}`);
        }

        // The viewer has no front page of its own: without a page, or with one
        // that does not exist, it leads to the list of reports.
        const frontPage = '/istrazuvanja/';
        if (page === 'index') {
            location.replace(frontPage);
            return;
        }

        // Load marked while the page itself downloads.
        loadMarked();
        const response = await fetch(`${PAGES}${page}.md`);
        if (!response.ok) {
            location.replace(frontPage);
            return;
        }
        text = await response.text();

        // A report in Истражувања has a page of its own (build-reports.mjs),
        // which search engines and link previews read: lead there.
        if (/^[a-z0-9-]+$/.test(page) && /<!--\s*back:\s*\/istrazuvanja\/\s/.test(text)) {
            const own = `/istrazuvanja/${page}/`;
            const check = await fetch(own, {method: 'HEAD'}).catch(() => null);
            if (check && check.ok) {
                location.replace(own + location.hash);
                return;
            }
        }

        // The shell is marked English; a page written mostly in Cyrillic is
        // Macedonian, which matters for screen readers and for hyphenation.
        const cyrillic = (text.match(/[\u0400-\u04FF]/g) || []).length;
        const latin = (text.match(/[A-Za-z]/g) || []).length;
        macedonian = cyrillic > latin;
        if (macedonian) document.documentElement.lang = 'mk';

        // Keep the shared site shell intact and replace only the article body.
        const marked = await loadMarked();
        content.innerHTML = tocBox(macedonian) + marked(text);
        setBackLink(text);
    }

    await highlightCode(content);
    const filename = page;
    buildArticleHead(content);
    // The tab shows the title of a page that opens with one; a report's own
    // page has its title in the HTML already.
    const title = content.querySelector('.article-head > h1');
    if (title && !content.hasAttribute('data-prerendered')) {
        document.title = `${title.textContent.trim()} — najjak.com`;
    }
    markSectionNumbering(content);
    buildContentsTable();
    setupReferences(content, filename);
    addIdeologyTooltips(content);
    await linkPeople(content, filename, text);
    if (macedonian) {
        hyphenateMacedonian(content);
        stripSoftHyphensOnCopy();
    }
    // After hyphenation: a table's width depends on where its words may break.
    wrapTables(content);
    // A report's own page keeps its article hidden until here (main.css).
    content.classList.add('ready');
    followHash();
    // Web fonts change the layout once they load; land on the target again.
    if (document.fonts) document.fonts.ready.then(followHash);
    window.addEventListener('hashchange', followHash);

    // Hero Opinions Logic
    const opinionsList = document.getElementById('opinions-list');
    if (opinionsList) {
        // Fetch principles to get opinions
        let principlesFile = 'principles';
        const pRes = await fetch(`${PAGES}${principlesFile}.md`);
        if (pRes.ok) {
            const pText = await pRes.text();
            const opinions = extractOpinions(pText);
            
            // Sort by date descending
            opinions.sort((a, b) => new Date(b.date) - new Date(a.date));
            
            const listHtml = opinions.map(op => `<div><small>${op.date}</small> ${op.title}</div>`).join('');
            opinionsList.innerHTML = listHtml;
            
            const hero = document.getElementById('hero-opinions');
            hero.addEventListener('mouseenter', () => {
                opinionsList.style.display = 'block';
            });
            hero.addEventListener('mouseleave', () => {
                opinionsList.style.display = 'none';
            });
        }
    }
}

// A page can send its back link somewhere other than the home page with a
// comment such as <!-- back: /istrazuvanja/ Истражувања --> in its markdown.
function setBackLink(markdown) {
    const match = markdown.match(/<!--\s*back:\s*(\S+)\s+(.+?)\s*-->/);
    const button = document.querySelector('.home-btn');
    if (!match || !button) return;
    button.href = match[1];
    button.textContent = `[ ← ${match[2]} ]`;
}

// A page that opens with its title (a # heading) gets a header that
// holds the title, with the contents box below it. A report also has a bold
// line that sums it up and a paragraph that starts with its date:
// "20 декември 2026 · Извештајот ...". These join the header, where the
// author and the date get a line of their own, apart from the title and from
// the text. Pages without a title at the top keep their usual layout.
// The reports are written by Martin Petkovski together with Claude agents.
const AUTHOR = {mk: 'Мартин Петковски', en: 'Martin Petkovski', href: '/', with: 'Claude Agents'};
const MONTHS = {
    'јануари': 1, 'февруари': 2, 'март': 3, 'април': 4, 'мај': 5, 'јуни': 6,
    'јули': 7, 'август': 8, 'септември': 9, 'октомври': 10, 'ноември': 11, 'декември': 12,
    january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
    july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
};

function buildArticleHead(content) {
    const title = Array.from(content.children).find(el => el.id !== 'toc');
    if (!title || title.tagName !== 'H1') return;

    let deck = title.nextElementSibling;
    const strong = deck && deck.tagName === 'P' && deck.children.length === 1 ? deck.firstElementChild : null;
    if (!strong || strong.tagName !== 'STRONG' || deck.textContent.trim() !== strong.textContent.trim()) deck = null;

    let dated = (deck || title).nextElementSibling;
    const first = dated && dated.tagName === 'P' ? dated.firstChild : null;
    const match = first && first.nodeType === Node.TEXT_NODE
        ? first.textContent.match(/^\s*(\d{1,2})\.?\s+(\p{L}+)\s+(\d{4})\s*·\s*/u)
        : null;
    const month = match ? MONTHS[match[2].toLowerCase()] : 0;
    if (!month) dated = null;

    const head = document.createElement('header');
    head.className = 'article-head';
    title.before(head);
    // A page that is not finished has <!-- draft --> in its markdown and is
    // labelled as a draft above its title.
    const draft = Array.from(content.childNodes).some(node =>
        node.nodeType === Node.COMMENT_NODE && /^\s*draft\b/i.test(node.data));
    if (draft) {
        const status = document.createElement('p');
        status.className = 'article-status';
        status.textContent = document.documentElement.lang === 'mk' ? 'Нацрт' : 'Draft';
        head.appendChild(status);
    }
    head.appendChild(title);
    if (deck) {
        deck.classList.add('deck');
        head.appendChild(deck);
    }
    if (dated) {
        const [, day, name, year] = match;
        const time = document.createElement('time');
        time.dateTime = `${year}-${String(month).padStart(2, '0')}-${day.padStart(2, '0')}`;
        time.textContent = `${day} ${name} ${year}`;
        const person = document.createElement('a');
        person.href = AUTHOR.href;
        person.rel = 'author';
        person.textContent = document.documentElement.lang === 'mk' ? AUTHOR.mk : AUTHOR.en;
        const author = document.createElement('span');
        author.className = 'byline';
        author.append(person, ` + ${AUTHOR.with}`);
        const line = document.createElement('p');
        line.className = 'article-byline';
        line.append(author, ' · ', time);
        head.appendChild(line);
        first.textContent = first.textContent.slice(match[0].length);
    }

    const toc = document.getElementById('toc');
    if (toc) head.after(toc);
}

// Number sections (1, 1.1, ...) on pages that read like a single document:
// at most one title, at least two sections, and no hand-numbered headings.
function markSectionNumbering(content) {
    const titles = content.querySelectorAll('h1').length;
    const sections = content.querySelectorAll('h2').length;
    const handNumbered = Array.from(content.querySelectorAll('h2, h3'))
        .some(h => /^\s*\d/.test(h.textContent || ''));

    content.classList.toggle('has-title', titles === 1);
    content.classList.toggle('numbered', titles <= 1 && sections >= 2 && !handNumbered);
}

// Put every table in a wrapper and mark as .wide the ones with WIDE_TABLE_COLS
// or more columns and the ones too wide for the text column. In main.css a
// wide table breaks out to the full window width on desktop. On mobile every
// table takes the full screen width, and those with MANY_TABLE_COLS or more
// columns (.many) keep a readable minimum width and scroll sideways.
const WIDE_TABLE_COLS = 4;
const MANY_TABLE_COLS = 5;

function wrapTables(content) {
    const wraps = Array.from(content.querySelectorAll('table')).map(table => {
        const wrap = document.createElement('div');
        const cols = table.rows[0] ? table.rows[0].cells.length : 1;
        wrap.className = cols >= MANY_TABLE_COLS ? 'table-wrap many' : 'table-wrap';
        wrap.dataset.cols = cols;
        wrap.style.setProperty('--cols', cols);
        table.replaceWith(wrap);
        wrap.appendChild(table);
        return wrap;
    });
    if (wraps.length === 0) return;

    const root = document.documentElement;
    const fit = () => {
        // clientWidth leaves out the scrollbar, unlike 100vw.
        root.style.setProperty('--page-w', `${root.clientWidth}px`);
        for (const wrap of wraps) {
            const table = wrap.firstElementChild;
            wrap.classList.remove('wide', 'tight');
            const manyColumns = Number(wrap.dataset.cols) >= WIDE_TABLE_COLS;
            const overflows = table.offsetWidth > wrap.clientWidth + 1;
            wrap.classList.toggle('wide', manyColumns || overflows);
            // A table that is still too wide may also break the words of its
            // header row (main.css allows it on phones), so that it fits.
            const stillOverflows = table.offsetWidth > wrap.clientWidth + 1;
            wrap.classList.toggle('tight', stillOverflows && !wrap.classList.contains('many'));
        }
    };

    fit();
    if (document.fonts) document.fonts.ready.then(fit);

    let frame = 0;
    window.addEventListener('resize', () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fit);
    });
}

// Links to an article of the Macedonian ideology (/id/#clen-N) show that
// article's text in a tooltip on hover or keyboard focus. The text comes from
// /id/ideology.md, so it always matches the published wording.
async function addIdeologyTooltips(content) {
    const links = Array.from(content.querySelectorAll('a[href^="/id/#clen-"]'));
    if (links.length === 0) return;

    let articles;
    try {
        const response = await fetch('/id/ideology.md');
        if (!response.ok) return;
        articles = parseIdeologyArticles(await response.text());
    } catch {
        return;
    }

    for (const link of links) {
        attachTooltip(link, () => {
            const number = Number(link.hash.replace('#clen-', ''));
            const paragraphs = articles[number - 1];
            if (!paragraphs) return null;
            return [
                tipTitle(`Член ${number}`),
                ...paragraphs.map(text => tipParagraph(text)),
                tipSources([{href: link.href, label: `Основни принципи на македонската идеологија, чл. ${number}`, sameTab: true}]),
            ];
        });
    }
}

// Scientific-style references. On a page with a "Референци" or "References"
// heading, each item of the numbered lists under it becomes reference [n]
// (id ref-n), links to #ref-n become bracketed citations, long URLs in the
// list are shortened, and hovering a citation shows the reference together
// with a short summary of the source from pages/<page>.refs.json, if present.
async function setupReferences(content, page) {
    const heading = Array.from(content.querySelectorAll('h2'))
        .find(h => /^(Референци|References)$/i.test(h.textContent.trim()));
    if (!heading) return;

    const entries = new Map();
    for (let node = heading.nextElementSibling; node && node.tagName !== 'H2'; node = node.nextElementSibling) {
        if (node.tagName !== 'OL') continue;
        node.classList.add('refs');
        Array.from(node.children).forEach((li, i) => {
            const n = node.start + i;
            li.id = `ref-${n}`;
            li.dataset.n = n;
            entries.set(n, li);
            for (const a of li.querySelectorAll('a')) {
                if (/^https?:\/\//.test(a.textContent.trim())) {
                    a.classList.add('ref-url');
                    a.title = safeDecode(a.href);
                    a.textContent = shortUrl(a.href);
                } else if (a.textContent.trim() === 'архива') {
                    a.classList.add('ref-archive');
                }
            }
        });
    }
    if (entries.size === 0) return;

    let summaries = {};
    const citations = Array.from(content.querySelectorAll('a[href^="#ref-"]'));
    citations.forEach(a => {
        a.classList.add('cite');
        // Keep a citation on the line of the word it belongs to, like LaTeX's
        // ~\cite. In a run like [4], [7] the line may still break between them.
        const before = a.previousSibling;
        const inRun = before && /^[\s,;]*$/.test(before.data)
            && before.previousSibling && before.previousSibling.matches?.('a[href^="#ref-"]');
        if (before && before.nodeType === Node.TEXT_NODE && before.data.endsWith(' ') && !inRun) {
            before.data = before.data.slice(0, -1) + '\u00A0';
        }
    });
    try {
        const response = await fetch(`${PAGES}${page}.refs.json`);
        if (response.ok) summaries = await response.json();
    } catch {
        // Summaries are optional; the reference itself is still shown.
    }

    for (const link of citations) {
        attachTooltip(link, () => {
            const n = Number(link.hash.replace('#ref-', ''));
            const li = entries.get(n);
            if (!li) return null;
            // The reference without its URLs, which are long and not clickable here.
            const entry = li.cloneNode(true);
            entry.querySelectorAll('.ref-url, .ref-archive').forEach(a => a.remove());
            const text = entry.textContent.replace(/[\s·]+$/, '');
            const parts = [tipTitle(`[${n}]`), tipParagraph(text)];
            if (summaries[n]) parts.push(tipParagraph(summaries[n], 'n-tip-summary'));
            const sources = Array.from(li.querySelectorAll('a.ref-url, a.ref-archive'), a => ({
                href: a.href,
                label: a.classList.contains('ref-archive') ? 'архива' : siteLabel(a.href),
            }));
            if (sources.length) parts.push(tipSources(sources));
            return parts;
        });
    }
}

// Names of people link to a Google search for them. A page opts in with
// <!-- people --> and lists the names in pages/<page>.people.json: each key is
// a full name, which is also what gets searched, and its array holds the other
// forms the text uses for that person, such as the surname alone.
const PEOPLE_SKIP = 'a,h1,h2,h3,h4,h5,h6,pre,code,.toc,ol.refs,script,style';

async function linkPeople(content, page, markdown) {
    if (!/<!--\s*people\s*-->/.test(markdown)) return;
    let people;
    try {
        const response = await fetch(`${PAGES}${page}.people.json`);
        if (!response.ok) return;
        people = await response.json();
    } catch {
        return;
    }

    const searchFor = new Map();
    for (const [name, forms] of Object.entries(people)) {
        for (const form of [name, ...forms]) searchFor.set(form, name);
    }
    if (searchFor.size === 0) return;
    // Longest forms first, so "Ненад Јовановиќ" wins over "Јовановиќ".
    const alternatives = [...searchFor.keys()]
        .sort((a, b) => b.length - a.length)
        .map(form => form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'))
        .join('|');
    const pattern = new RegExp(`(?<![\\p{L}\\p{M}])(?:${alternatives})(?![\\p{L}\\p{M}])`, 'gu');
    const english = document.documentElement.lang !== 'mk';

    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
        acceptNode: node => node.parentElement.closest(PEOPLE_SKIP)
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const node of nodes) {
        const text = node.data;
        const matches = [...text.matchAll(pattern)];
        if (matches.length === 0) continue;
        const fragment = document.createDocumentFragment();
        let last = 0;
        for (const match of matches) {
            const name = searchFor.get(match[0].replace(/\s+/g, ' '));
            const link = document.createElement('a');
            link.className = 'person';
            link.href = `https://www.google.com/search?q=${encodeURIComponent(name)}`;
            link.target = '_blank';
            link.rel = 'noopener';
            link.title = english ? `Search Google for ${name}` : `Пребарај „${name}“ на Google`;
            link.textContent = match[0];
            fragment.append(text.slice(last, match.index), link);
            last = match.index + match[0].length;
        }
        fragment.append(text.slice(last));
        node.replaceWith(fragment);
    }
}

// The article is inserted after the page loads, so the browser can neither
// jump to an address like ?page#ref-12 nor apply :target to it. Do both here.
function followHash() {
    document.querySelectorAll('.is-target').forEach(el => el.classList.remove('is-target'));
    if (!location.hash) return;
    const target = document.getElementById(safeDecode(location.hash.slice(1)));
    if (!target) return;
    target.classList.add('is-target');
    target.scrollIntoView();
}

function shortUrl(href) {
    let url;
    try { url = new URL(href); } catch { return href; }
    const host = url.hostname.replace(/^www\./, '');
    let rest = safeDecode(url.pathname + url.search).replace(/\/$/, '');
    if (url.hostname === 'web.archive.org') rest = rest.replace(/^\/web\/(\d+)[^/]*\/.*/, '/web/$1/…');
    const label = host + rest;
    return label.length > 52 ? `${label.slice(0, 50)}…` : label;
}

// The site a link leads to, short enough for a tooltip: "france24.com/…".
// A Wayback copy is named by the site it keeps: "slobodenpecat.mk/… (архива)".
function siteLabel(href) {
    let url;
    try { url = new URL(href); } catch { return href; }
    let suffix = '';
    const kept = url.hostname === 'web.archive.org' && url.pathname.match(/^\/web\/[^/]+\/(https?:\/\/.+)$/);
    if (kept) {
        try {
            url = new URL(kept[1]);
            suffix = ' (архива)';
        } catch {
            // Not a page address; name the archive itself.
        }
    }
    const host = url.hostname.replace(/^www\./, '');
    const page = (url.pathname.replace(/\/$/, '') || url.search) ? '/…' : '';
    return host + page + suffix;
}

function safeDecode(value) {
    try { return decodeURI(value); } catch { return value; }
}

// One tooltip shared by the whole page. attachTooltip(link, render) shows it
// next to the link on hover or keyboard focus; render() returns its content
// as a list of nodes, or null for none. The tooltip holds links to the source,
// so it stays open while the pointer is on it and closes a moment after the
// pointer leaves both it and the link.
let sharedTip = null;
let hideTimer = 0;

function hideTooltip() {
    clearTimeout(hideTimer);
    if (sharedTip) sharedTip.hidden = true;
}

function hideTooltipSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideTooltip, 300);
}

function getTooltip() {
    if (sharedTip) return sharedTip;
    sharedTip = document.createElement('div');
    sharedTip.className = 'n-tip';
    sharedTip.id = 'n-tip';
    sharedTip.setAttribute('role', 'tooltip');
    sharedTip.hidden = true;
    document.body.appendChild(sharedTip);
    sharedTip.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    sharedTip.addEventListener('mouseleave', hideTooltipSoon);
    window.addEventListener('scroll', () => {
        if (!sharedTip.matches(':hover')) hideTooltip();
    }, {passive: true});
    document.addEventListener('keydown', event => { if (event.key === 'Escape') hideTooltip(); });
    return sharedTip;
}

function attachTooltip(link, render) {
    const show = () => {
        clearTimeout(hideTimer);
        const nodes = render();
        if (!nodes) return;
        const tip = getTooltip();
        tip.replaceChildren(...nodes);
        tip.hidden = false;
        link.setAttribute('aria-describedby', tip.id);

        // Below the link, kept inside the window; above it if there is no room below.
        const gap = 8;
        const rect = link.getBoundingClientRect();
        const left = Math.min(Math.max(gap, rect.left), window.innerWidth - tip.offsetWidth - gap);
        let top = rect.bottom + 6;
        if (top + tip.offsetHeight > window.innerHeight - gap) top = Math.max(gap, rect.top - tip.offsetHeight - 6);
        tip.style.left = `${left}px`;
        tip.style.top = `${top}px`;
    };
    link.addEventListener('mouseenter', show);
    link.addEventListener('focus', show);
    link.addEventListener('mouseleave', hideTooltipSoon);
    link.addEventListener('blur', hideTooltipSoon);
}

// The links under a tooltip's text. Each source is {href, label}; external
// ones open in a new tab, so the reader keeps their place in the article.
function tipSources(sources) {
    const row = document.createElement('p');
    row.className = 'n-tip-source';
    sources.forEach((source, i) => {
        if (i > 0) row.append(' · ');
        const a = document.createElement('a');
        a.href = source.href;
        a.textContent = source.label;
        if (!source.sameTab) {
            a.target = '_blank';
            a.rel = 'noopener';
        }
        row.append(a);
    });
    return row;
}

function tipTitle(text) {
    const title = document.createElement('div');
    title.className = 'n-tip-title';
    title.textContent = text;
    return title;
}

function tipParagraph(text, className) {
    const p = document.createElement('p');
    if (className) p.className = className;
    p.textContent = text;
    return p;
}

// The ideology numbers its articles by order: every "## {{article}}" heading
// starts the next one. Returns one array of paragraphs per article.
function parseIdeologyArticles(markdown) {
    const articles = [];
    let current = null;
    for (const block of markdown.trim().split(/\r?\n\s*\r?\n/)) {
        const text = block.trim();
        if (text === '## {{article}}') {
            current = [];
            articles.push(current);
        } else if (text.startsWith('#')) {
            current = null;
        } else if (current) {
            current.push(text.replace(/\r?\n/g, ' '));
        }
    }
    return articles;
}

function buildContentsTable() {
    const content = document.querySelector('.content');
    const toc = document.getElementById('toc');
    if (!content || !toc) return;

    const headings = Array.from(content.querySelectorAll('h1, h2'));
    if (headings.length === 0) return;

    const usedIds = new Set(Array.from(document.querySelectorAll('[id]')).map(el => el.id));

    function slugify(text) {
        return text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    function ensureUniqueId(el) {
        let base = el.id && el.id.trim() ? el.id.trim() : slugify(el.textContent || 'section');
        if (!base) base = 'section';

        let candidate = base;
        let i = 2;
        while (usedIds.has(candidate)) {
            candidate = `${base}-${i}`;
            i++;
        }

        el.id = candidate;
        usedIds.add(candidate);
        return candidate;
    }

    const items = headings
        .map(h => ({
            level: h.tagName.toLowerCase(),
            id: ensureUniqueId(h),
            title: (h.textContent || '').trim(),
        }))
        .filter(x => x.title.length > 0);

    if (items.length === 0) return;

    const header = document.createElement('div');
    header.className = 'toc-header';

    const title = document.createElement('div');
    title.className = 'toc-title';
    title.textContent = document.documentElement.lang === 'mk' ? 'Содржина' : 'Contents';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'toc-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '[ + ]';

    header.append(title, toggle);

    const list = document.createElement('ul');
    for (const item of items) {
        const li = document.createElement('li');
        li.className = item.level === 'h2' ? 'toc-h2' : 'toc-h1';

        const a = document.createElement('a');
        a.href = `#${item.id}`;
        a.textContent = item.title;

        li.appendChild(a);
        list.appendChild(li);
    }

    // collapsed by default
    list.hidden = true;
    toc.classList.add('collapsed');

    toggle.addEventListener('click', () => {
        const isCollapsed = toc.classList.toggle('collapsed');
        list.hidden = isCollapsed;
        toggle.setAttribute('aria-expanded', String(!isCollapsed));
        toggle.textContent = isCollapsed ? '[ + ]' : '[ - ]';
    });

    toc.replaceChildren(header, list);
    toc.hidden = false;
}

function extractOpinions(markdown) {
    const lines = markdown.split('\n');
    const opinions = [];
    let currentDate = null;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        const dateMatch = line.match(/<!-- date: (.*?) -->/);
        if (dateMatch) {
            currentDate = dateMatch[1];
        } else if (line.startsWith('## ') && currentDate) {
            opinions.push({
                title: line.substring(3).replace(/\*/g, ''),
                date: currentDate
            });
            currentDate = null; 
        }
    }
    return opinions;
}

// The article stays hidden behind the loading indicator until main() marks it
// ready (main.css); if anything fails on the way, show what there is.
main().catch(error => {
    console.error(error);
    document.getElementById('n-content').classList.add('ready');
});
