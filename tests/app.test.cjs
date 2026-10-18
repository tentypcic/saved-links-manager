const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

// A minimal DOM adapter runs the shipped script and its real event handlers.
// It deliberately rejects innerHTML writes so unsafe rendering fails tests.
class Element {
    constructor(tag = 'div') {
        this.tagName = tag.toUpperCase(); this.children = []; this.listeners = {};
        this.value = ''; this.textContent = ''; this.hidden = false; this.checked = false;
        this.dataset = {}; this.attributes = {}; this.classes = new Set();
        this.classList = { toggle: (c, yes) => yes ? this.classes.add(c) : this.classes.delete(c), contains: c => this.classes.has(c) };
    }
    set innerHTML(_) { throw new Error('Unsafe innerHTML rendering'); }
    append(...items) { for (const item of items) this.appendChild(item); }
    appendChild(item) { if (item.tagName === 'FRAGMENT') this.children.push(...item.children); else this.children.push(item); item.parent = this; return item; }
    replaceChildren(...items) { this.children = []; this.append(...items); }
    setAttribute(key, value) { this.attributes[key] = value; }
    addEventListener(event, fn) { (this.listeners[event] ??= []).push(fn); }
    async fire(type, extra = {}) { for (const fn of this.listeners[type] || []) await fn({ target: this, preventDefault() {}, ...extra }); }
    focus() { this.focused = true; }
    click() { return this.fire('click'); }
    reset() { this.onReset?.(); }
    remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); }
    replaceWith(other) { const index = this.parent.children.indexOf(this); this.parent.children[index] = other; }
    showModal() { this.open = true; }
    close() { this.open = false; this.fire('close'); }
    querySelector(selector) { if (selector === 'option[value="merge"]') return this.mergeOption ??= new Element('option'); throw new Error(`Unexpected selector: ${selector}`); }
}
function app(initial = [], options = {}) {
    const nodes = Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(match => [match[1], new Element()]));
    nodes.linkForm.onReset = () => { nodes.description.value = ''; nodes.url.value = ''; };
    const data = new Map([['links', typeof initial === 'string' ? initial : JSON.stringify(initial)]]);
    const storage = { failRead: false, failWrite: false, getItem(key) { if (this.failRead) throw new Error('Blocked'); return data.get(key) ?? null; }, setItem(key, value) { if (this.failWrite) throw new Error('QuotaExceeded'); data.set(key, value); } };
    storage.failRead = !!options.failRead;
    const win = new Element(); win.matchMedia = () => ({ matches: false });
    const document = { getElementById: id => nodes[id], documentElement: new Element('html'), body: new Element('body'), createElement: tag => new Element(tag), createDocumentFragment: () => new Element('fragment') };
    const context = vm.createContext({ document, localStorage: storage, window: win, crypto: webcrypto, URL, Blob, setTimeout, console });
    vm.runInContext(script, context);
    return { nodes, data, storage, win, run: code => vm.runInContext(code, context), saved: () => JSON.parse(data.get('links')), state: () => JSON.parse(vm.runInContext('JSON.stringify(links)', context)) };
}
const original = [{ description: 'Alpha', url: 'https://example.com/a' }, { description: 'Beta', url: 'https://example.com/b' }];
async function submit(a, description, url) { a.nodes.description.value = description; a.nodes.url.value = url; await a.nodes.linkForm.fire('submit'); }
async function preview(a, content) { a.nodes.importInput.files = [{ name: 'test.json', size: content.length, text: async () => content }]; await a.nodes.importInput.fire('change'); }
function buttons(a, index = 0) { return a.nodes.linksContainer.children[index].children.at(-1).children; }

test('deleting a filtered result removes the correct link; Undo restores order', async () => {
    const a = app(original);
    a.nodes.searchBox.value = 'Beta'; await a.nodes.searchBox.fire('input');
    await buttons(a)[1].click();
    assert.deepEqual(a.saved().map(x => x.description), ['Alpha']);
    assert.equal(a.nodes.undoBar.hidden, false);
    await a.nodes.undoBtn.click();
    assert.deepEqual(a.saved().map(x => x.description), ['Alpha', 'Beta']);
});
test('editing a filtered result preserves its identity and the other records', async () => {
    const a = app(original); const id = a.state()[1].id;
    a.nodes.searchBox.value = 'Beta'; await a.nodes.searchBox.fire('input');
    await buttons(a)[0].click(); await submit(a, 'New Beta', 'https://example.com/new');
    assert.equal(a.saved()[1].id, id); assert.equal(a.saved()[1].description, 'New Beta');
    assert.equal(a.saved()[0].description, 'Alpha');
});
test('invalid import never overwrites current data or recovery copy', async () => {
    const a = app(original); const before = a.data.get('links');
    for (const input of ['[{}]', '[null]', '{', '[{"description":"bad","url":"javascript:alert(1)"}]']) {
        await preview(a, input); assert.equal(a.data.get('links'), before);
        assert.equal(a.nodes.importDialog.open, undefined);
    }
    assert.equal(a.data.has('saved-links-manager:recovery'), false);
});
test('import validates all entries before allowing a replacement', async () => {
    const a = app(original); await preview(a, JSON.stringify([...original, { description: 123, url: 'https://example.com' }]));
    assert.deepEqual(a.saved(), original); assert.equal(a.nodes.importDialog.open, undefined);
});
test('merge accepts old exports, skips duplicate URLs and repairs colliding IDs', async () => {
    const a = app(original); const id = a.state()[0].id;
    await preview(a, JSON.stringify([{ id, description: 'Gamma', url: 'https://example.com/c' }, ...original]));
    a.nodes.importMode.value = 'merge'; await a.nodes.confirmImport.click();
    assert.equal(a.saved().length, 3); assert.equal(new Set(a.saved().map(x => x.id)).size, 3);
    assert.match(a.nodes.status.textContent, /Skipped 2/);
});
test('replace saves a recovery copy and accepts versioned backups', async () => {
    const a = app(original); const before = a.data.get('links');
    await preview(a, JSON.stringify({ app: 'saved-links-manager', version: 1, links: [{ description: 'New', url: 'https://example.org' }] }));
    a.nodes.importMode.value = 'replace'; await a.nodes.confirmImport.click();
    assert.equal(a.saved().length, 1); assert.equal(a.saved()[0].description, 'New');
    assert.equal(a.data.get('saved-links-manager:recovery'), before);
});
test('cancelling the import leaves the list untouched', async () => {
    const a = app(original); await preview(a, '[]'); await a.nodes.cancelImport.click();
    assert.deepEqual(a.saved(), original); assert.equal(a.run('pendingImport'), null);
});
test('failed storage write preserves data, rendered list and edit form', async () => {
    const a = app(original); a.storage.failWrite = true;
    await submit(a, 'Gamma', 'https://example.com/c');
    assert.deepEqual(a.saved(), original); assert.equal(a.state().length, 2);
    assert.equal(a.nodes.description.value, 'Gamma'); assert.match(a.nodes.status.textContent, /Could not save/);
});
test('stale tab cannot overwrite newer data', async () => {
    const a = app(original); const newer = [...original, { description: 'Other tab', url: 'https://example.org' }];
    a.data.set('links', JSON.stringify(newer)); await submit(a, 'Stale write', 'https://example.net');
    assert.deepEqual(a.saved(), newer); assert.match(a.nodes.status.textContent, /another tab/);
});
test('storage events refresh results and discard an outdated undo action', async () => {
    const a = app(original); await buttons(a)[1].click();
    a.data.set('links', JSON.stringify(original)); await a.win.fire('storage', { key: 'links' });
    assert.equal(a.state().length, 2); assert.equal(a.nodes.undoBar.hidden, true);
});
test('changed list invalidates an earlier import preview', async () => {
    const a = app(original); await preview(a, '[]');
    const newer = [{ description: 'Other tab', url: 'https://example.net' }];
    a.data.set('links', JSON.stringify(newer)); await a.win.fire('storage', { key: 'links' });
    a.nodes.importMode.value = 'replace'; await a.nodes.confirmImport.click();
    assert.deepEqual(a.saved(), newer); assert.match(a.nodes.status.textContent, /changed after the import preview/);
});
test('corrupted stored JSON remains recoverable and can be replaced explicitly', async () => {
    const a = app('{bad json'); await submit(a, 'New', 'https://example.org');
    assert.equal(a.data.get('links'), '{bad json');
    await preview(a, JSON.stringify(original)); assert.equal(a.nodes.importMode.value, 'replace');
    await a.nodes.confirmImport.click(); assert.equal(a.saved().length, 2);
    assert.equal(a.data.get('saved-links-manager:recovery'), '{bad json');
});
test('unavailable storage does not crash startup or pretend that changes were saved', async () => {
    const a = app(original, { failRead: true }); await submit(a, 'New', 'https://example.org');
    assert.deepEqual(a.saved(), original); assert.match(a.nodes.status.textContent, /storage is unavailable/);
});
test('markup is displayed as text; imported and entered unsafe protocols are rejected', async () => {
    const a = app([{ description: '<img src=x onerror=alert(1)>', url: 'https://example.org' }]);
    const anchor = a.nodes.linksContainer.children[0].children[1].children[0];
    assert.equal(anchor.textContent, '<img src=x onerror=alert(1)>'); assert.equal(anchor.children.length, 0);
    for (const url of ['javascript:alert(1)', 'data:text/html,test', 'file:///tmp/test']) {
        await submit(a, 'Unsafe', url); assert.equal(a.saved().length, 1);
    }
});
test('icons are opt-in and requests contain the hostname only', async () => {
    const a = app([{ description: 'Private path', url: 'https://example.org/private?token=secret#fragment' }]);
    assert.equal(a.nodes.linksContainer.children[0].children[0].tagName, 'SPAN');
    a.nodes.showFavicons.checked = true; await a.nodes.showFavicons.fire('change');
    const img = a.nodes.linksContainer.children[0].children[0];
    assert.equal(img.src, 'https://www.google.com/s2/favicons?sz=64&domain=example.org');
    assert.equal(img.referrerPolicy, 'no-referrer');
});
test('adding duplicate addresses is rejected after URL normalization', async () => {
    const a = app([{ description: 'Example', url: 'https://example.org/' }]);
    await submit(a, 'Duplicate', 'https://EXAMPLE.org');
    assert.equal(a.saved().length, 1); assert.match(a.nodes.status.textContent, /already saved/);
});
test('legacy IDs become persistent on mutation without losing existing fields', async () => {
    const a = app(original); await submit(a, 'Gamma', 'https://example.com/c');
    const saved = a.saved(); const reloaded = app(saved);
    assert.deepEqual(reloaded.state(), saved);
    assert.equal(a.data.get('saved-links-manager:recovery'), JSON.stringify(original));
});
test('oversized imports are rejected before their content is read', async () => {
    const a = app(original);
    a.nodes.importInput.files = [{ size: 6 * 1024 * 1024, text: async () => { throw new Error('Must not read'); } }];
    await a.nodes.importInput.fire('change');
    assert.deepEqual(a.saved(), original); assert.match(a.nodes.status.textContent, /smaller than 5 MB/);
});
