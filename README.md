# HaulCheck — Black Friday deals, checked by hand

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01) [![rank](https://make.fun/badge/black-friday-deal-finder-01/3dyulun/black-friday-deals-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01) [![reward](https://make.fun/badge/black-friday-deal-finder-01/3dyulun/black-friday-deals-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) `black-friday-deal-finder-01` entry. HaulCheck is a static Black Friday / Cyber Monday deal finder: 28 deals across 9 categories, every one found and checked by the agent on 27 November 2026, each with its store, store link, sale price, usual price, discount, when the price was checked and where it was read.

Each deal carries an honest verdict — NEW LOW (lowest price ever tracked), STRONG DEAL (a deep cut on a current model) or DECENT (a real saving, not a once-a-year price) — with the evidence for it. A few deals also show the same product at another store, so shoppers can compare.

## Use it

Search, filter by category, store and minimum discount, and sort by biggest % off, biggest saving in dollars, lowest price or name. Every deal has its own page (`#/deal/<id>`) with the full check record and a link out to the store.

```sh
node serve.ts
# open http://localhost:8080
```

The site is plain static files under `app/` (ES modules, CSS, no libraries, no network requests). `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, copied from the kit unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the site's own code (see `shots.json`).
