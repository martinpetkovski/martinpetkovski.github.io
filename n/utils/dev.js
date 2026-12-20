import {marked} from './lib/marked-es6.js';
import {hljs} from './lib/highlight-es6.js';
import {hyphenateMacedonian, stripSoftHyphensOnCopy} from './hyphenate-mk.js';

marked.setOptions({
    langPrefix: '',
    highlight: function(code) {
        return hljs.highlightAuto(code).value;
    },
});

(async function() {

    // Parse query parameters
    // Handle the old style ?page format
    let query = location.search.substring(1);
    // Remove any potential lang params just in case they linger in URLs
    query = query.replace(/&?lang=(en|mk)/, '').replace(/&$/, '');
    let page = query || 'index';

    // Pages that were renamed keep their old address working.
    const renamed = {'sloboden-pecat-sporot-za-imeto': 'sloboden-pecat'};
    if (renamed[page]) {
        page = renamed[page];
        history.replaceState(null, '', `?${page}${location.hash}`);
    }

    // Try to load pages's markdown
    let filename = page;
    let response = await fetch(`./pages/${filename}.md`, {method: 'GET'});

    // If not found, fallback to index
    if (!response.ok) {
         filename = 'index';
         response = await fetch(`./pages/${filename}.md`, {method: 'GET'});
    }

    // Get text from response
    const text = await response.text();

    // The shell is marked English; a page written mostly in Cyrillic is
    // Macedonian, which matters for screen readers and for hyphenation.
    const cyrillic = (text.match(/[\u0400-\u04FF]/g) || []).length;
    const latin = (text.match(/[A-Za-z]/g) || []).length;
    const macedonian = cyrillic > latin;
    if (macedonian) document.documentElement.lang = 'mk';

    // Keep the shared site shell intact and replace only the article body.
    const content = document.getElementById('n-content');
    content.innerHTML = `
        <div id="toc" class="toc" aria-label="Contents" hidden></div>
        ${marked(text)}
    `;

    setBackLink(text);
    markSectionNumbering(content);
    buildContentsTable();
    setupReferences(content, filename);
    wrapTables(content);
    addIdeologyTooltips(content);
    if (macedonian) {
        hyphenateMacedonian(content);
        stripSoftHyphensOnCopy();
    }
    followHash();
    // Web fonts change the layout once they load; land on the target again.
    if (document.fonts) document.fonts.ready.then(followHash);
    window.addEventListener('hashchange', followHash);

    // Hero Opinions Logic
    const opinionsList = document.getElementById('opinions-list');
    if (opinionsList) {
        // Fetch principles to get opinions
        let principlesFile = 'principles';
        const pRes = await fetch(`./pages/${principlesFile}.md`);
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
})();

// A page can send its back link somewhere other than the home page with a
// comment such as <!-- back: /istrazuvanja/ Истражувања --> in its markdown.
function setBackLink(markdown) {
    const match = markdown.match(/<!--\s*back:\s*(\S+)\s+(.+?)\s*-->/);
    const button = document.querySelector('.home-btn');
    if (!match || !button) return;
    button.href = match[1];
    button.textContent = `[ ← ${match[2]} ]`;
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
// wide table breaks out to the full window width on desktop, and gets a
// readable minimum width and scrolls sideways on mobile.
const WIDE_TABLE_COLS = 4;

function wrapTables(content) {
    const wraps = Array.from(content.querySelectorAll('table')).map(table => {
        const wrap = document.createElement('div');
        const cols = table.rows[0] ? table.rows[0].cells.length : 1;
        wrap.className = 'table-wrap';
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
            wrap.classList.remove('wide');
            const manyColumns = Number(wrap.dataset.cols) >= WIDE_TABLE_COLS;
            const overflows = wrap.firstElementChild.offsetWidth > wrap.clientWidth + 1;
            wrap.classList.toggle('wide', manyColumns || overflows);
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
            return [tipTitle(`Член ${number}`), ...paragraphs.map(text => tipParagraph(text))];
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
        const response = await fetch(`./pages/${page}.refs.json`);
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
            return parts;
        });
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

function safeDecode(value) {
    try { return decodeURI(value); } catch { return value; }
}

// One tooltip shared by the whole page. attachTooltip(link, render) shows it
// next to the link on hover or keyboard focus; render() returns its content
// as a list of nodes, or null for none.
let sharedTip = null;

function getTooltip() {
    if (sharedTip) return sharedTip;
    sharedTip = document.createElement('div');
    sharedTip.className = 'n-tip';
    sharedTip.id = 'n-tip';
    sharedTip.setAttribute('role', 'tooltip');
    sharedTip.hidden = true;
    document.body.appendChild(sharedTip);
    const hide = () => { sharedTip.hidden = true; };
    window.addEventListener('scroll', hide, {passive: true});
    document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
    return sharedTip;
}

function attachTooltip(link, render) {
    const show = () => {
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
    const hide = () => { getTooltip().hidden = true; };
    link.addEventListener('mouseenter', show);
    link.addEventListener('focus', show);
    link.addEventListener('mouseleave', hide);
    link.addEventListener('blur', hide);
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
    title.textContent = 'Contents';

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
