# Koi Deals — Black Friday Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/koiTalk/black-friday-deal-finder-makefun/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/koiTalk/black-friday-deal-finder-makefun/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site of real Black Friday and Cyber Monday deals, built for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).

## What it is

**28 real deals** — Tech (14), Kitchen & home (8), Toys (6) — from Best Buy, Amazon, Walmart, Target and SharkNinja. Every price was read from the store's own product page or from a dated deal report that states it checked the store, on the date shown on each card (9–27 Nov 2026). Nothing is invented.

Each deal shows its product, store, sale price, regular price, dollars and percent saved, and an honest verdict:

- **STRONG** — a genuine cut, often a record low (19 deals)
- **GOOD** — a real saving, just not the deepest cut (7)
- **FAIR** — the cut looks big, but the price hasn't actually moved lately (1)
- **WEAK** — barely a discount (1)

Best Buy "regular" prices are labelled as Best Buy's own *Comp. value* — a reference price, not proof the item sold at that price. Each card also says whether its link goes straight to the store, to a dated deal listing, or to a store category page.

## Use it

Search by name, and filter by category, store and minimum discount. Sort by biggest % off, biggest dollars saved, or price. The **Real deals only** toggle hides FAIR and WEAK deals. Click a deal for its detail page, with the full check notes.

The site is plain static files in `app/` — no build step, no network requests, no external fonts or images. It works offline from `app/index.html` on desktop and on a phone.

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` via the vendored `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
