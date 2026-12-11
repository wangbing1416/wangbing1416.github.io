const fieldPicker = document.getElementById('album-field');
const grid = document.getElementById('album-grid');
const paperDialog = document.getElementById('album-papers');
const kinds = ['conferences', 'journals'];
let albumKind = 'conferences';

function textElement(tag, value, className) {
    const el = document.createElement(tag);
    el.textContent = value;
    if (className) el.className = className;
    return el;
}

// Match the published venue, including older abbreviations in existing records.
const aliases = {
    'ACM MM': ['MM'], KDD: ['SIGKDD'], NeurIPS: ['NIPS']
};
function venuePapers(abbr, name, source) {
    const accepted = [abbr, name, ...(aliases[abbr] || [])].map(s => s.toLowerCase());
    return source.filter(paper => {
        const venue = paper.venue.split(/,\s*(?:19|20)\d{2}\b/)[0];
        if (/\b(?:workshops?|short papers?|demo papers?)\b/i.test(venue)) return false;
        const label = venue.match(/\(([^()]+)\)\s*$/)?.[1] || venue;
        const short = label.replace(/\b(?:Findings|\d{4})\b/gi, '').trim();
        const full = venue.replace(/\s*\([^()]+\)\s*$/, '').trim();
        return [short, full].some(key => accepted.includes(key.toLowerCase()));
    });
}

function isFindings(paper) {
    return /\bFindings\b/i.test(paper.venue);
}

const shelves = venueFields.map(field => {
    const shelf = {name: field.name};
    for (const kind of kinds) {
        const source = kind === 'conferences' ? _conf : _jour;
        shelf[kind] = field[kind].map(([abbr, name]) => {
            const papers = venuePapers(abbr, name, source);
            return {abbr, name, papers, count: papers.filter(p => !isFindings(p)).length};
        });
    }
    return shelf;
});

function openPapers(entry) {
    document.getElementById('album-paper-heading').textContent = entry.abbr;
    document.getElementById('album-paper-venue').textContent = entry.name;
    const list = document.getElementById('album-paper-list');
    list.replaceChildren();
    for (const paper of entry.papers) {
        const item = document.createElement('li');
        const year = paper.venue.match(/,\s*((?:19|20)\d{2})\b/)?.[1] || '';
        item.append(textElement('span', isFindings(paper) ? year + ' · Findings' : year));
        const link = textElement('a', paper.title);
        link.href = 'publications.html#' + paperAnchor(paper.title);
        item.append(link);
        list.append(item);
    }
    paperDialog.showModal();
}

function venueStamp(entry) {
    const findings = entry.papers.length - entry.count;
    const state = entry.count > 1 ? 'multiple' : entry.count ? 'single' : findings ? 'findings' : 'empty';
    const slot = document.createElement('li');
    const tile = document.createElement(entry.papers.length ? 'button' : 'div');
    tile.className = 'venue-stamp ' + state;
    tile.title = entry.name;
    if (entry.papers.length) {
        tile.type = 'button';
        tile.addEventListener('click', () => openPapers(entry));
    }
    const mark = textElement('span', entry.count ? '✦'.repeat(Math.min(entry.count, 3)) : '◇', 'stamp-mark');
    mark.setAttribute('aria-hidden', 'true');
    tile.append(mark, textElement('strong', entry.abbr));
    tile.append(textElement('span', entry.count + (entry.count === 1 ? ' paper' : ' papers'), 'stamp-count'));
    if (findings) tile.append(textElement('small', '+' + findings + ' Findings'));
    slot.append(tile);
    return slot;
}

const historicIJCAI = {
    abbr: 'IJCAI',
    name: 'International Joint Conference on Artificial Intelligence · earlier CCF A editions',
    papers: venuePapers('IJCAI', 'International Joint Conference on Artificial Intelligence', _conf)
        .filter(p => p.tags.includes('CCF-A') && !isFindings(p))
};

function renderAlbum() {
    const field = shelves.find(s => s.name === fieldPicker.value);
    const entries = field ? [...field[albumKind]] : shelves.flatMap(s => s[albumKind]);
    entries.sort((a, b) => b.count - a.count || b.papers.length - a.papers.length || a.abbr.localeCompare(b.abbr));
    const collected = entries.filter(v => v.count).length;
    document.getElementById('album-page-count').textContent = collected + ' of ' + entries.length + ' collected';
    grid.replaceChildren(...entries.map(venueStamp));
    const history = document.getElementById('album-history');
    history.hidden = !(historicIJCAI.papers.length && albumKind === 'conferences' && (!field || field.name === 'Artificial intelligence'));
    if (!history.hidden && !history.childElementCount) {
        const button = textElement('button', 'IJCAI · ' + historicIJCAI.papers.length + ' papers ↗');
        button.type = 'button';
        button.addEventListener('click', () => openPapers(historicIJCAI));
        history.append(textElement('span', 'Earlier editions'), button);
    }
}

const allVenues = shelves.flatMap(s => kinds.flatMap(kind => s[kind]));
const collected = allVenues.filter(v => v.count).length;
document.getElementById('album-progress').textContent = collected + ' / ' + allVenues.length + ' venues collected';
document.querySelector('.album-rule i').style.width = (100 * collected / allVenues.length) + '%';
for (const shelf of shelves) fieldPicker.add(new Option(shelf.name, shelf.name));
fieldPicker.add(new Option('All three fields', 'all'));
fieldPicker.addEventListener('change', renderAlbum);
const switches = document.querySelectorAll('.album-switch button');
for (const button of switches) {
    button.addEventListener('click', () => {
        albumKind = button.dataset.kind;
        switches.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderAlbum();
    });
}
renderAlbum();
document.getElementById('conference-deck').hidden = false;

// Only the public homepage contributes visits. Offline and localhost previews show the base map.
if (location.hostname === 'wangbing1416.github.io') {
    const map = document.getElementById('visitor-map');
    const status = document.getElementById('visitor-map-status');
    const width = 400;
    new ResizeObserver(() => map.style.setProperty('--map-scale', map.clientWidth / width)).observe(map);
    window._wau = [['map', '2zwtcu2evr', 'home-map', String(width), String(Math.round(width / 2)), 'night', 'default-orange']];
    window._wau_opt = {target: '_blank', fbase: false};
    status.textContent = 'Loading visitor locations…';
    const observer = new MutationObserver(() => {
        const mapImage = map.querySelector('span > img');
        if (!mapImage) return;
        observer.disconnect();
        mapImage.decode().then(() => { status.hidden = true; }).catch(() => {
            status.textContent = 'Live locations are currently unavailable.';
        });
    });
    observer.observe(map, {childList: true});
    setTimeout(() => {
        if (!status.hidden) status.textContent = 'Live locations are currently unavailable.';
    }, 10000);
    const tracker = document.createElement('script');
    tracker.src = 'https://waust.at/m.js';
    tracker.async = true;
    document.head.append(tracker);
    const counter = document.createElement('script');
    counter.src = 'https://busuanzi.9420.ltd/js';
    counter.async = true;
    document.head.append(counter);
}

