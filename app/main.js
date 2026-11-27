// A deal finder: every deal and a page for each, on hash routes. The deals are
// in data.js, so the site needs no network to show them; each deal links out
// to its store. The list takes its filters from the hash, so a filtered view
// has an address of its own:
//
//   #/                                   the list, every deal
//   #/?category=Audio&sort=discount     the list, filtered and sorted
//   #/deal/<id>                          one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { dealPage, listPage, missing, rows } from './views.js';
import { applyFilters } from './filters.js';

const app = document.getElementById('app');

function readState() {
  const [path, query] = location.hash.slice(1).split('?');
  const params = new URLSearchParams(query ?? '');
  return {
    path: path || '/',
 
    state: {
      query: params.get('query') ?? '',
      category: params.get('category') ?? 'All',
      store: params.get('store') ?? 'All',
      minDiscount: params.get('minDiscount') ?? '0',
      sort: params.get('sort') ?? 'discount',
    },
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.query) params.set('query', state.query);
  if (state.category && state.category !== 'All') params.set('category', state.category);
  if (state.store && state.store !== 'All') params.set('store', state.store);
  if (Number(state.minDiscount) > 0) params.set('minDiscount', state.minDiscount);
  if (state.sort && state.sort !== 'discount') params.set('sort', state.sort);
  const hash = '#/' + (params.toString() ? `?${params}` : '');
  history.replaceState(null, '', hash);
}

function render() {
  window.__shotReady = false;
  const { path, state } = readState();
  const dealMatch = path.match(/^\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : 'Not found'} | HaulCheck`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = 'HaulCheck — Black Friday deals, checked by hand';
    const shown = applyFilters(deals, state);
    app.innerHTML = listPage(deals, shown, state);
    const search = app.querySelector('#q');
    const list = app.querySelector('#deals');
    const count = app.querySelector('#count');
    const refresh = () => {
      const next = applyFilters(deals, state);
      list.innerHTML = rows(next);
      count.textContent = `${next.length} of ${deals.length} deals`;
      writeState(state);
    };
    search.addEventListener('input', () => {
      state.query = search.value;
      refresh();
    });
    app.querySelectorAll('[data-cat]').forEach((b) =>
      b.addEventListener('click', () => {
        state.category = b.dataset.cat;
        writeState(state);
        render();
      }),
    );
    app.querySelectorAll('[data-store]').forEach((b) =>
      b.addEventListener('click', () => {
        state.store = b.dataset.store;
        writeState(state);
        render();
      }),
    );
    app.querySelector('#mind').addEventListener('change', (e) => {
      state.minDiscount = e.target.value;
      refresh();
    });
    app.querySelector('#sort').addEventListener('change', (e) => {
      state.sort = e.target.value;
      refresh();
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
