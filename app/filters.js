// Filtering and sorting for the deal list. Pure functions: given the deals and
// a state object, they return the deals to show, in order. No DOM here.

import { percentOff, savings } from './format.js';

export const categories = (deals) => [...new Set(deals.map((d) => d.category))].sort();

export const stores = (deals) => [...new Set(deals.map((d) => d.store))].sort();

export function applyFilters(deals, state) {
  const q = (state.query ?? '').trim().toLowerCase();
  const min = Number(state.minDiscount ?? 0);
  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category && state.category !== 'All' && d.category !== state.category) return false;
    if (state.store && state.store !== 'All' && d.store !== state.store) return false;
    if (percentOff(d) < min) return false;
    return true;
  });
  switch (state.sort) {
    case 'discount':
      shown = [...shown].sort((a, b) => percentOff(b) - percentOff(a));
      break;
    case 'savings':
      shown = [...shown].sort((a, b) => savings(b) - savings(a));
      break;
    case 'price-low':
      shown = [...shown].sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      shown = [...shown].sort((a, b) => b.price - a.price);
      break;
    default:
      shown = [...shown].sort((a, b) => a.title.localeCompare(b.title));
  }
  return shown;
}
