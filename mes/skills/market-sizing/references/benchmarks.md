# Benchmarks for subscription software

Used when the founder hasn't given a driver. The founder's own answer always replaces a default. Figures marked **low confidence** are practitioner estimates, not datasets: say so on the slide.

## Growth paths: three scenarios (customers, year on year)

Every growth path counts customers; what each customer pays follows its own formula, so expansion comes on top. Each business type has three paths: **conservative**, the pace of the median start-up of that type; **realistic**, the top quarter; and **ambitious**, the top tenth.

| Subscription software | Year 1 | Year 2 | Year 3 | Source |
|---|---|---|---|---|
| **Conservative** | ×1.6 | ×1.4 | ×1.3 | SaaS Capital 2025 medians (<$1M ARR: +40%; $1–3M: +28%); High Alpha 2025 median (<$1M: +75%) |
| **Realistic** | ×2.75 | ×2.25 | ×1.9 | SaaS Capital 2025 top quartile (<$1M ARR: +100%; $1–3M: +50%); High Alpha 2025 top quartile (<$1M: +300%) |
| **Ambitious** | ×5 | ×3 | ×2.2 | Year 1: SaaS Capital 2025, 90th percentile below $1M ARR: +400%. Years 2 and 3: My estimate (no published top-tenth figure for those bands): say so on the page |

- Sources: [SaaS Capital 2025](https://www.saas-capital.com/wp-content/uploads/2025/06/RB33WS5-2025-B2B-Benchmarking-Private-SaaS-Company-Growth-Rates.pdf) · [High Alpha 2025 via Kyle Poyar](https://kylepoyar.substack.com/p/2025-saas-benchmarks-report) · [Carta, ARR at Series A 2025](https://carta.com/data/linkedin-7m-arr-series-a-saas-2025/) · [ChartMogul 2023](https://chartmogul.com/reports/saas-growth-report/2023/): median ~2 years 9 months from first paying customer to $1M ARR.
- Seed to Series A: median ~2 years (Carta 2025); only ~17–25% of a seed cohort reaches a Series A within 2–3 years ([Carta, 2022 seed cohort](https://carta.com/data/linkedin-seed-2022-only-24-percent-reach-series-a/)). Say this on the tests slide.
- Revenue at Series A: Carta's median (~$3M ARR) is US-weighted and is not a rule. Check European ranges before using it as a sanity check.

## Hardware sold per unit: growth paths

| Hardware and robots sold per unit (with or without service) | Year 1 | Year 2 | Year 3 | Source |
|---|---|---|---|---|
| **Conservative** | ×1.5 | ×1.4 | ×1.3 | Median start-up, all sectors: Standard Metrics 2025 medians, as found in a test run (My estimate; no robotics-only median found) |
| **Realistic** | ×3 | ×2.5 | ×2 | Set below every recent robotics comparable (My estimate) |
| **Ambitious** | ×5 | ×3 | ×2 | Set below every recent robotics comparable (My estimate). Comparables, revenue: Standard Bots ~$2.5M (2024) → ~$24M run-rate (2025), ×9.6 (Sacra estimate, low confidence); Path Robotics recurring revenue ×17 in 18 months to Nov 2026 (company claim, TechFundingNews); Formic "180% growth in market demand" in 2024 (company press release) |

- Sources: [Sacra, Standard Bots](https://sacra.com/c/standard-bots) · [New Market Pitch, industrial robotics by revenue, Nov 2026](https://newmarketpitch.com/blogs/news/industrial-robotics-top-revenue) · [TechFundingNews, Path Robotics, 11 Nov 2026](https://techfundingnews.com/path-robotics-arr-is-up-17x-in-18-months-why-georgian-is-backing-its-300m-series-e/).
- These comparables are the winners of their cohort, so the path sits well below them. None is audited: say so on the page.
- Hardware's other figures (deals a seller closes, sales cycle, months before a new seller closes, customers lost) are researched in step 1.

## Other business types

Every other figure in this file is for subscription software. For any other business type (hardware rented as a service, a marketplace, services, a consumer app), step 1 researches that type's own figures and never uses these.

## Customers lost a year

| Business model | Lost a year | Source |
|---|---|---|
| Software, below $250k a year per contract | ~10% of revenue | SaaS Capital 2025: median gross revenue retention 90–91% in every band below $250k |
| Software, above $250k a year per contract | ~5% | SaaS Capital 2025: 95% |
| Multi-year enterprise contracts | 0% while the contract runs | contract terms |

Source: [SaaS Capital, 2025 retention benchmarks](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/).

## Sellers

- The founder sells first and counts as **0.5 seller** until the first seller is up to speed.
- **Sellers follow the growth path:** the new customers it asks for each year ÷ the deals one seller closes, with no cap (SKILL.md, step 1).
- Size sellers from the revenue target: sellers needed = new revenue ÷ (quota × 0.7 attainment × ramp).
- Median quota: $800K (2024) to $960K (2026); ramp 6.2 months, so in the hire year a seller counts only for the months left after ramp (the ramp includes their first sales cycle; a January hire counts 0.5), and 1.0 after; ~half of sellers reach quota ([Bridge Group 2024](https://blog.bridgegroupinc.com/2024-ae-metrics-compensation-benchmark), [2026](https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics)).

## Deals per seller a year (fully up to speed, derived from Bridge Group quotas × 0.7)

| Contract value a year | Deals per seller-year |
|---|---|
| under $15k | ~35–50 (self-serve has no sellers) |
| $15–50k | ~15 (10–20) |
| $50–100k | ~8 (6–10) |
| $100–250k | ~4–5 (3–6) |
| over $250k | ~2–3 (1–4) |

## Sales cycle

| Contract value a year | Cycle |
|---|---|
| under $15k | ~1 month |
| $15–100k | 2–3 months |
| over $100k | 4–6 months |

Sources: [Optifai 2025](https://optif.ai/learn/questions/sales-cycle-length-benchmark/) (median 84 days), [Gong 2025 via SaaStr](https://www.saastr.com/gong-100k-deals-take-about-days-to-close). Banks, insurers, law firms and other regulated buyers: × 1.5–2 (low confidence). A startup without a brand usually runs longer than these vendor datasets.

## Pilots and proofs of concept (for the tests slide, not for the base case)

- Paid pilot with success criteria and a budget holder: ~50% convert (30–70%; [SaaStr](https://www.saastr.com/what-is-the-typical-conversion-from-paid-pilot-to-annual-contract-in-b2b-saas-2), anecdotal).
- Free proof of concept: ~25% (10–40%, low confidence).
- AI pilots at large, regulated enterprises: the low end ([IDC/Lenovo 2025 via CIO.com](https://www.cio.com/article/3850763/88-of-ai-pilots-fail-to-reach-production-but-thats-not-all-on-it.html): 4 of 33 AI POCs reached production; [MIT NANDA 2025 via Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/): bought tools succeed ~67% of the time).

## Spend

- Sales and marketing ~37–47% of revenue; ~$2 of sales and marketing per $1 of new-customer revenue ([Benchmarkit 2025](https://www.hibob.com/wp-content/uploads/2025-SaaS-Performance-Metrics-Benchmarks.pdf)). CAC payback ~20–24 months (KeyBanc/Sapphire, 2022 data, low confidence).

## Self-serve (customers sign up and pay without a seller)

No published benchmark gives growth by price point for self-serve companies. The growth path applies to **customers** for every sales model; what each customer pays follows its own formula, so expansion (more seats, more units) comes on top of the path. A €20-a-month product still needs far more customers than a €1,000-a-year product for the same revenue, and the SOM test shows that number to the founder.

- Below a $25 average price, B2B companies that stay self-serve grow new revenue at a median 20% a year; those that add sellers too early, 0% ([ChartMogul, SaaS Go-To-Market Report, 2025](https://chartmogul.com/reports/saas-go-to-market-report/)).
- Nearly half of companies below a $25 price close a customer within 7 days; at $250–500 it takes 30 days and more (same source).
- From about a $100 price, most B2B self-serve companies add sellers on top (same source).
- Most SaaS companies grow from $1M to $10M by adding customers; fewer than 5% grow mainly by raising revenue per customer ([ChartMogul, SaaS Growth Report, 2023](https://chartmogul.com/reports/saas-growth-report/2023/)).
- A self-serve model has no sellers. What limits it is acquisition: sign-ups a month × the share that pays, and what one paying customer costs to acquire against what it pays.
