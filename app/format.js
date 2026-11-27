// Small formatting helpers, one job each. All prices are US dollars.

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const savings = (d) => d.was - d.price;

export const day = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

// The honest signal: what the verdict pill says and why it is honest.
export const verdicts = {
  'new-low': { label: 'NEW LOW', note: 'Lowest price ever tracked' },
  strong: { label: 'STRONG DEAL', note: 'Deep cut on a current model' },
  decent: { label: 'DECENT', note: 'A real saving, not a once-a-year price' },
  routine: { label: 'ROUTINE', note: 'A small cut, or a price seen often' },
};

export const verdictLabel = (d) => verdicts[d.verdict]?.label ?? 'DEAL';
