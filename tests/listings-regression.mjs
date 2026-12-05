import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

// A DOM integration test: runs the real application entry point and event handlers.
// Browser layout, image loading and third-party PDF rendering need browser QA.
export async function runListingsRegression(domlib, siteRoot) {
  const html = await readFile(new URL('index.html', siteRoot), 'utf8');
  const script = await readFile(new URL('scripts.js', siteRoot), 'utf8');
  const listings = JSON.parse(await readFile(new URL('listings.json', siteRoot), 'utf8'));
  // LinkeDOM does not implement the browser's writable select.value.
  Object.defineProperty(domlib.HTMLSelectElement.prototype, 'value', {
    configurable: true,
    get() { return this.querySelector('option[selected]')?.value ?? this.options[0]?.value ?? ''; },
    set(value) {
      for (const option of this.options) option.removeAttribute('selected');
      Array.from(this.options).find(option => option.value === String(value))?.setAttribute('selected', '');
    }
  });
  const { document } = domlib.parseHTML(html);
  const errors = [];
  const tasks = new Map();
  const storage = new Map();
  let nextTimer = 0;
  let desktop = true;
  const window = {
    location: new URL('http://localhost/index.html'),
    matchMedia: () => ({ matches: desktop }),
    addEventListener() {},
    getSelection: () => null
  };
  const context = vm.createContext({
    window, document, URL, URLSearchParams, Intl, AbortController,
    Element: domlib.Element, HTMLImageElement: domlib.HTMLImageElement,
    console: { log() {}, warn() {}, error: (...values) => errors.push(values.map(String).join(' ')) },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key)
    },
    setTimeout: fn => { tasks.set(++nextTimer, fn); return nextTimer; },
    clearTimeout: id => tasks.delete(id),
    history: { replaceState: (_, __, url) => { window.location = new URL(url, window.location); } },
    Option: function(text, value) { const option = document.createElement('option'); option.textContent = text; option.value = value; return option; },
    fetch: async () => ({ ok: true, headers: { get: () => null }, json: async () => listings })
  });
  const flush = () => {
    let iterations = 0;
    while (tasks.size) {
      assert.ok(iterations++ < 100, 'Timer loop did not settle');
      const [id, fn] = tasks.entries().next().value;
      tasks.delete(id);
      fn();
    }
  };
  const cards = () => document.querySelectorAll('#listings .card');
  const change = (id, value) => {
    const field = document.getElementById(id);
    field.value = value;
    field.dispatchEvent(new domlib.Event('change'));
    flush();
  };
  vm.runInContext(script, context);
  await new Promise(resolve => setTimeout(resolve, 0));
  flush();
  document.dispatchEvent(new domlib.Event('DOMContentLoaded'));
  assert.deepEqual(errors, [], 'Loading listings must not log runtime errors');
  assert.equal(cards().length, listings.length, 'All listings must render, including those without owner contacts');
  assert.equal(document.querySelectorAll('#heroStats .hero-stat').length > 0, true);
  for (const schema of document.querySelectorAll('script[type="application/ld+json"]')) JSON.parse(schema.textContent);
  change('filterCategory', 'Agricultural land');
  assert.equal(cards().length, listings.filter(item => item.category === 'Agricultural land').length);
  assert.ok(window.location.search.includes('category='));
  change('filterCategory', '');
  assert.equal(cards().length, listings.length);
  change('filterDistrict', 'Nicosia');
  assert.equal(cards().length, listings.filter(item => item.district === 'Nicosia').length);
  change('filterDistrict', '');
  const search = document.getElementById('filterSearch');
  search.value = 'plot-012';
  search.dispatchEvent(new domlib.Event('input'));
  flush();
  assert.equal(cards().length, 1);
  assert.equal(cards()[0].querySelector('[data-id]').getAttribute('data-id'), 'plot-012');
  search.value = '';
  search.dispatchEvent(new domlib.Event('input'));
  flush();
  document.querySelector('[data-shortlist-id="plot-001"]').click();
  flush();
  assert.ok(storage.get('cyprusPlotbookShortlist').includes('plot-001'));
  const shortlist = document.getElementById('filterShortlistOnly');
  shortlist.checked = true;
  shortlist.dispatchEvent(new domlib.Event('change'));
  assert.equal(cards().length, 1);
  shortlist.checked = false;
  shortlist.dispatchEvent(new domlib.Event('change'));
  change('sortSelect', 'price-asc');
  assert.equal(cards()[0].querySelector('[data-id]').getAttribute('data-id'), 'plot-008');
  cards()[0].querySelector('[data-id]').click();
  const pdfBtn = document.getElementById('downloadPdfBtn');
  let finishCapture;
  let savedPdf;
  window.html2canvas = () => new Promise(resolve => { finishCapture = resolve; });
  window.jspdf = { jsPDF: class {
    internal = { pageSize: { getWidth: () => 600, getHeight: () => 800 } };
    addImage() {}
    setProperties() {}
    save(filename) { savedPdf = filename; }
  } };
  assert.equal(pdfBtn.textContent.trim(), 'Download property PDF');
  pdfBtn.click();
  assert.equal(pdfBtn.textContent.trim(), 'Preparing PDF...');
  assert.equal(pdfBtn.disabled, true);
  assert.equal(pdfBtn.getAttribute('aria-busy'), 'true');
  await new Promise(resolve => setTimeout(resolve, 0));
  finishCapture({ width: 100, height: 100, toDataURL: () => 'data:image/png;base64,' });
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(savedPdf, 'Cyprus-Plotbook-plot-008.pdf');
  assert.equal(pdfBtn.textContent.trim(), 'Download property PDF');
  assert.equal(pdfBtn.disabled, false);
  assert.equal(pdfBtn.getAttribute('aria-busy'), 'false');
  document.getElementById('modalClose').click();
  for (const card of cards()) {
    card.querySelector('[data-id]').click();
    assert.equal(document.getElementById('modal').getAttribute('aria-hidden'), 'false');
    assert.ok(document.getElementById('modalDetails').textContent.includes(card.querySelector('[data-id]').getAttribute('data-id')));
    assert.ok(document.getElementById('modalActions').textContent.includes('not yet published'));
    document.getElementById('modalClose').click();
    assert.equal(document.getElementById('modal').getAttribute('aria-hidden'), 'true');
  }
  desktop = false;
  vm.runInContext('setFiltersExpanded(false)', context);
  document.getElementById('mobileMoreFiltersBtn').click();
  assert.equal(document.getElementById('mobileMoreFiltersBtn').getAttribute('aria-expanded'), 'true');
  document.getElementById('mobileFiltersCloseBtn').click();
  assert.equal(document.getElementById('mobileMoreFiltersBtn').getAttribute('aria-expanded'), 'false');
  const listingCount = cards().length;
  vm.runInContext('renderListings([{ id: "priced", title: "Test", price: "112970", size: "10703 m²", titleDeed: "Yes", category: "Other land", planningZone: "Z1", status: "Available", location: "Sia", shortDescription: "Repeated details" }, { id: "missing", title: "Test", price: "", size: "", status: "Sold" }, { id: "zero", title: "Test", price: "100", size: 0, category: "Agricultural land", planningZone: "H3", status: "Pending" }, { id: "small-unit", title: "Test", price: "10", size: "4", category: " other LAND ", planningZone: "A & B" }])', context);
  const pricedCard = cards()[0];
  assert.deepEqual(Array.from(pricedCard.querySelectorAll('.card-highlights dt'), el => el.textContent), ['Asking price', 'Land area']);
  assert.deepEqual(Array.from(pricedCard.querySelectorAll('.card-highlights dd'), el => el.textContent), ['€112,970', '10703 m²']);
  assert.equal(pricedCard.querySelector('.card-metadata').textContent, 'Zone Z1 · Approx. 11 €/m²');
  assert.equal(pricedCard.querySelector('.card-location').textContent, 'Sia');
  assert.equal(pricedCard.querySelector('.card-status-sticker'), null);
  assert.ok(!pricedCard.textContent.includes('Reference:'));
  assert.ok(!pricedCard.textContent.includes('Deed:'));
  assert.ok(!pricedCard.textContent.includes('Repeated details'));
  pricedCard.querySelector('[data-id]').click();
  assert.ok(document.getElementById('modalDetails').textContent.includes('priced'));
  assert.ok(document.getElementById('modalDetails').textContent.includes('Yes'));
  document.getElementById('modalClose').click();
  const missingCard = cards()[1];
  assert.deepEqual(Array.from(missingCard.querySelectorAll('.card-highlights dd'), el => el.textContent), ['—', 'Not specified']);
  assert.equal(missingCard.querySelector('.card-metadata'), null);
  assert.equal(missingCard.querySelector('.card-status-sticker').textContent, 'Sold');
  assert.equal(cards()[2].querySelectorAll('.card-highlights dd')[1].textContent, '0');
  assert.equal(cards()[2].querySelector('.card-metadata').textContent, 'Agricultural land · Zone H3');
  assert.equal(cards()[2].querySelector('.card-status-sticker').textContent, 'Pending');
  assert.equal(cards()[3].querySelector('.card-metadata').textContent, 'Zone A & B · Approx. 2.50 €/m²');
  assert.equal(cards()[3].querySelector('.card-status-sticker'), null);
  assert.deepEqual(errors, []);
  return { listings: listingCount, checks: ['Initial load without contacts', 'Structured data', 'Category and district filters', 'Reference search', 'Shortlist storage and filtering', 'Price sorting', 'All listing dialogs', 'Mobile filter toggle', 'Card price and area highlights'] };
}
