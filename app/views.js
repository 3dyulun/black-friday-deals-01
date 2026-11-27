// HTML for each page, built from the deal data. Every value is escaped before
// it goes into the page. No network is used: every link out goes to a store.

import { escape, usd, percentOff, savings, day, verdictLabel } from './format.js';
import { categories, stores } from './filters.js';

function card(d) {
  return `<li class="card">
  <p class="verdict ${escape(d.verdict)}">${verdictLabel(d)}</p>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span>${escape(d.category)}</span></p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(savings(d))}</p>
  <p class="checked">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</li>`;
}

export function rows(shown) {
  if (shown.length === 0) return '<li class="empty">No deal matches. Try clearing a filter.</li>';
  return shown.map(card).join('');
}

function chips(list, current, key) {
  return ['All', ...list]
    .map(
      (c) =>
        `<button type="button" data-${key}="${escape(c)}" class="${c === current ? 'on' : ''}" aria-pressed="${c === current}">${escape(c)}</button>`,
    )
    .join('');
}

export function listPage(deals, shown, state) {
  const best = Math.max(...deals.map(percentOff));
  const totalSaved = deals.reduce((sum, d) => sum + savings(d), 0);
  return `<h1>Black Friday deals, checked by hand</h1>
<p class="lede">Every price below was read on 27 November 2026 and names where it was read. No invented prices, no inflated was-prices — the verdict on each deal says honestly whether it is really a deal.</p>
<p class="stats"><strong>${deals.length} deals</strong> · ${categories(deals).length} categories · best cut <strong>${best}% off</strong> · ${usd(totalSaved)} saved across the board</p>
<section class="controls" aria-label="Search and filter">
  <p><label>Search <input type="search" id="q" value="${escape(state.query ?? '')}" placeholder="Try &quot;AirPods&quot; or &quot;TV&quot;"></label></p>
  <p class="chiprow" id="cats">Category: ${chips(categories(deals), state.category ?? 'All', 'cat')}</p>
  <p class="chiprow" id="stores">Store: ${chips(stores(deals), state.store ?? 'All', 'store')}</p>
  <p><label>At least
    <select id="mind">
      ${[0, 20, 30, 40, 50, 60].map((n) => `<option value="${n}"${Number(state.minDiscount ?? 0) === n ? ' selected' : ''}>${n}% off</option>`).join('')}
    </select></label>
  <label>Sort by
    <select id="sort">
      <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest % off</option>
      <option value="savings"${state.sort === 'savings' ? ' selected' : ''}>Biggest saving $</option>
      <option value="price-low"${state.sort === 'price-low' ? ' selected' : ''}>Lowest price</option>
      <option value="price-high"${state.sort === 'price-high' ? ' selected' : ''}>Highest price</option>
      <option value="name"${state.sort === 'name' ? ' selected' : ''}>Name A–Z</option>
    </select></label></p>
</section>
<p class="count" id="count">${shown.length} of ${deals.length} deals</p>
<ul class="deals" id="deals">${rows(shown)}</ul>`;
}

export function dealPage(d) {
  const also = (d.also ?? [])
    .map((a) => `<li>${escape(a.store)}: <strong>${usd(a.price)}</strong></li>`)
    .join('');
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="verdict ${escape(d.verdict)}">${verdictLabel(d)}</p>
  <h1>${escape(d.title)}</h1>
  <p class="verdict-note">${escape(d.verdictNote)}</p>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(savings(d))}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  ${also ? `<h2>Same product at another store</h2><ul class="also">${also}</ul>` : ''}
  <p><a class="buy big" href="${escape(d.url)}" rel="noopener">View it at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">Prices move during Black Friday week — check the price on the store page before you pay.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
