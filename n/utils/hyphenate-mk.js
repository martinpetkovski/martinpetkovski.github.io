// Hyphenation for Macedonian text.
//
// Browsers ship no hyphenation dictionary for Macedonian, so `hyphens: auto`
// never breaks a Macedonian word: justified lines then end where a whole word
// fits and the leftover width is spread into wide gaps between words. This
// module puts soft hyphens (U+00AD) at the syllable boundaries of each word.
// The browser shows a hyphen only where it actually breaks a line there.
//
// Macedonian spelling is phonemic, so syllables follow from the letters:
//   * the vowels are а е и о у (and ѐ ѝ); р is a vowel too between
//     consonants or before one at the start of a word: ср-це, тр-го-ви-ја;
//   * one consonant between two vowels starts the next syllable: ку-ќа;
//   * of two or more consonants, the first stays on the line (мај-ка,
//     Ма-ке-дон-ски), except that a consonant followed by л, љ or р moves
//     to the next line together with it (до-бро, сес-тра, Пе-тров);
//   * two vowels next to each other may be split: иде-о-ло-гија.
// At least two letters stay on the line and at least three move to the
// next, so a break never leaves a lone letter or a bare ending like -та.

const SHY = '\u00AD';
const VOWELS = 'аеиоуѐѝ';
const LIQUIDS = 'лљр';
const OBSTRUENTS = 'бвгдѓжзѕкпстќфхцчџш';
const LEFT_MIN = 2;
const RIGHT_MIN = 3;
const WORD_MIN = 6;

// Cyrillic runs; any other character (Latin, digits, hyphen, quotes) ends a word.
const WORD = /[\u0400-\u04FF]+/g;

// Text that keeps its words whole: headings, code, the reference list, which
// is set flush left, and the contents box. Tables get soft hyphens too, but
// main.css lets table words break at them only on phones.
const SKIP = 'h1,h2,h3,h4,h5,h6,pre,code,kbd,samp,.toc,ol.refs,script,style,svg';

const isVowel = c => c !== undefined && VOWELS.includes(c);

// Positions in `word` where a hyphen may go: a break at i splits it into
// word.slice(0, i) and word.slice(i).
export function syllableBreaks(word) {
    const w = word.toLowerCase();
    const nuclei = [];
    for (let i = 0; i < w.length; i++) {
        if (isVowel(w[i])) nuclei.push(i);
        else if (w[i] === 'р' && !isVowel(w[i - 1]) && !isVowel(w[i + 1])) nuclei.push(i);
    }

    const breaks = [];
    for (let k = 1; k < nuclei.length; k++) {
        const a = nuclei[k - 1];
        const b = nuclei[k];
        let at;
        if (b - a <= 2) at = a + 1;
        else if (OBSTRUENTS.includes(w[b - 2]) && LIQUIDS.includes(w[b - 1])) at = b - 2;
        else at = a + 2;
        if (at >= LEFT_MIN && w.length - at >= RIGHT_MIN) breaks.push(at);
    }
    return breaks;
}

export function hyphenateWord(word) {
    // Acronyms such as ОДИХР or СДСМ are spelled out, not split.
    if (word.length < WORD_MIN || word === word.toUpperCase()) return word;
    const breaks = syllableBreaks(word);
    if (breaks.length === 0) return word;
    let out = '';
    let from = 0;
    for (const at of breaks) {
        out += word.slice(from, at) + SHY;
        from = at;
    }
    return out + word.slice(from);
}

// Adds soft hyphens to the running text inside `root`.
export function hyphenateMacedonian(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: node => node.parentElement.closest(SKIP)
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
        const text = node.data.replace(WORD, hyphenateWord);
        if (text !== node.data) node.data = text;
    }
}

// Copied text should not carry the invisible soft hyphens into other programs.
export function stripSoftHyphensOnCopy() {
    document.addEventListener('copy', event => {
        const selection = document.getSelection();
        const text = selection.toString();
        if (!text.includes(SHY)) return;
        const box = document.createElement('div');
        for (let i = 0; i < selection.rangeCount; i++) {
            box.appendChild(selection.getRangeAt(i).cloneContents());
        }
        event.clipboardData.setData('text/plain', text.replaceAll(SHY, ''));
        event.clipboardData.setData('text/html', box.innerHTML.replaceAll(SHY, ''));
        event.preventDefault();
    });
}
