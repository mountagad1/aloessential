# "healthy breakfast ideas": diagnosis and strategy

Page: `/en/articles/healthy-breakfast-ideas/` (English adaptation of
`petit-dejeuner-equilibre`, with the breakfast builder since 2026-11-25).
Written 2026-12-17. Data: Google Search Console through OpenSEO (free reads),
period 2026-09-14 → 2026-12-14 unless stated. No ranking is guaranteed.

## 1. Diagnosis: the impressions are not real page-one demand

| Signal | Observation | What it suggests |
|---|---|---|
| Device | 24,759 of 24,761 impressions on **desktop**; **mobile: 2 impressions at position 79** | Real searchers for this query are mostly on mobile. For them, the page is on page 8, not page 1. |
| Countries | Top: Tunisia 3,642, Czechia 3,319, Croatia 2,886, Greece 2,104, Ukraine 1,793, Portugal 1,160, Italy 1,172. **USA 712, UK 854.** | An English query in which the US and UK, the largest English-speaking markets, are minor sources. That is unusual for organic demand. |
| Shape over time | 0 until 12 Nov, then 250 → 2,300 a day, then **near zero from 8 Dec** (5–122 a day) | Sudden on/off, not seasonal demand. |
| Clicks | 10 clicks, all 13–16 Nov (Italy 5, Greece 4, Norway 1), then **0 clicks out of ~23,000 impressions** | Position 6–7 normally yields several percent CTR. 0 % over three weeks is not consistent with real users seeing the result in position 6. |
| Other queries on the page | "healthy breakfast foods" 19 impressions at 6.3, the rest at most 9 impressions each | There is no broad real-user visibility behind the head term. |

**Most likely reading (not proven):** most impressions come from automated
desktop queries, such as rank trackers and SERP scrapers run from data centres
in many countries, or from a short-lived desktop test. Real mobile users in the
US and UK see the page far down the results. "Huge impressions, no clicks" is
therefore mainly a **ranking** problem for real users, not a title or snippet
problem.

**Consequences**
- Do **not** run the title test planned from 2026-12-08 on this data. A CTR
  measured on bot impressions says nothing about the title.
- Measure this query on **mobile, USA + GBR + IRL + CAN + AUS** only (Search
  Console filters: device = MOBILE, country), and on desktop US/UK separately.

The page itself is fine technically (URL inspection, 2026-12-17): indexed,
canonical respected, crawled as mobile on 2026-12-03, breadcrumb rich result
valid.

## 2. What ranks (US results, 2026-12-17)

The first results are of two kinds:
- **Big recipe roundups** with a photo per idea and recipe cards: Love and
  Lemons (60), The Big Man's World (63), Downshiftology (50+), Sally's Baking
  Addiction (30), Olive Magazine (37), Heart & Stroke Canada (20), EatThis (30).
- **Health authorities** with short, trusted lists: Harvard Health, Cleveland
  Clinic, Johns Hopkins, American Heart Association, Northwestern Medicine.

Our page has 5 ideas in the text and 11 in the table, one photo and no
external authority. It cannot beat either kind head-on today. It can win where
neither kind is strong: **numbers**. No result above shows the fibre and
protein of each idea from an official food composition table, or lets the
reader build and check their own breakfast.

## 3. Strategy

### Phase 1: make the page the best answer for its angle (weeks 1–3)

**Status 2026-12-20:** items 1, 4 and 5 built (not yet published): 25
measured ideas in five groups plus two comparisons, sorting by fibre,
protein or calories, vegan / egg-free / dairy-free filters, an "adjust in
the builder" button per idea, cards on small screens, new English title and
description. Items 2 (photos, owner) and 3 (recipe markup, needs photos) are
open. The 25 ideas and diet filters are in all seven languages; only the
English title and intro paragraph changed.
1. **Expand the English page into a list of 25–30 ideas**, grouped the way
   searchers think: 5-minute, make-ahead, high-protein, high-fibre, savoury,
   egg-free or dairy-free. Every idea gets grams, fibre, protein and kcal
   from Ciqual (the data and builder already exist), and a "load in the
   builder" link.
2. **Original photos** for at least 10 ideas (owner action: photograph them;
   AI images or stock photos presented as ours are excluded). Photos feed
   Google Images and the image pack, which roundups dominate.
3. **Recipe structured data only for real recipes** (ingredients, steps,
   computed nutrition, own photo). No markup for ideas that are not recipes.
4. **Title that promises what the page delivers**, once the list exists, for
   example "27 Healthy Breakfast Ideas, With the Fibre and Protein in Each".
   The number must match the page. Meta description: the builder and the
   official data.
5. **Editorial authority:** keep the reviewer byline; add a short "how we
   chose and measured" box (already partly in the method section).

The French source and the other translations do not need to follow
immediately. The English page becomes an adaptation, as the English joint
article already is, which the translation workflow must record
(`translationOf` kept, body diverging on purpose; document it in the front
matter comment).

### Phase 2: win the long tail around the hub (weeks 3–8)

**Status 2026-12-20:** OpenSEO still has 0 credits, so no volumes yet.
Google autocomplete (free, no volumes) confirms people type "high fiber
breakfast ideas", "high protein breakfast no eggs", "breakfast without eggs
or dairy", "vegan breakfast ideas high protein" and "healthy breakfast on the
go". Spoke 1 is built on the site's strongest data, fibre:
`petit-dejeuner-riche-en-fibres` (French, published on push) and
`en/high-fibre-breakfast-ideas` (English, reviewed by Philippe Cros).
It lists the breakfasts reaching 8 g of fibre (our benchmark, stated as such)
and the foods that add the most fibre per serving, both generated from the
same data as the hub, and links both ways with the hub. Not chosen: "high
protein breakfast" (our ideas top out around 20 g, a weak answer) and
weight-loss angles (health-claim risk). Next spokes wait for volumes.
Spoke articles or sections that link to the hub and the builder, chosen from
real demand. **Owner action: OpenSEO credits are at 0**, so keyword volumes
must be pulled first (estimate ≤ 300 credits for 30 keywords). Candidates:
"high protein breakfast ideas", "high fibre breakfast", "breakfast without
eggs", "healthy breakfast on the go", "how much protein at breakfast". Each
spoke answers one need with the same Ciqual numbers.

### Phase 3: earn links and off-Google traffic (ongoing)
- The **breakfast builder** is the linkable asset: offer it to dietitian
  blogs, university wellness pages and school nutrition resources
  (`docs/seo/authority/BACKLINK_ACQUISITION_PLAYBOOK.md`).
- **Pinterest** is a major traffic source for breakfast ideas: one vertical
  pin per idea with its numbers, linking to the page (owner action: account).

### Phase 4: CTR work, only when the ranking is real
When the page reaches **position ≤ 10 on mobile in the US or UK** with at least
500 impressions over 28 days, test the title and description per
`docs/growth/EXPERIMENTATION_FRAMEWORK.md`.

## 4. Measures and review dates

| Measure | Segment | Baseline (2026-11-17 → 12-14) | Review |
|---|---|---|---|
| Impressions, clicks, position for "healthy breakfast ideas" | mobile, US+UK | mobile, all countries, 3 months: 2 impressions, position 79 | 2026-12-22, then monthly |
| Queries reaching the page | all, ≥ 5 impressions | 5 queries | monthly |
| Clicks to the page | all | 0 since 2026-11-17 | monthly |
| Referring domains | — | none known | monthly |

Desktop impressions from unusual country mixes are reported separately and
never used to judge titles or content.
