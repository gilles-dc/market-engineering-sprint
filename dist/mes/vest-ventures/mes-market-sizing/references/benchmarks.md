# Benchmarks for the bottom-up defaults

Used when the founder hasn't given a driver. The founder's own answer always replaces a default. Figures marked **low confidence** are practitioner estimates, not datasets: say so on the slide.

## Growth paths (revenue and customers, year on year)

| Path | Year 1 | Year 2 | Year 3 | Source |
|---|---|---|---|---|
| **Series A path** (default: the ambitious case) | ×2.5–3 | ×2–2.5 | ×1.8–2 | SaaS Capital 2025 top quartile (<$1M ARR: +100%, 90th percentile +400%; $1–3M: +50%); High Alpha 2025 top quartile (<$1M: +300%); Carta 2025: median ARR at Series A ~$3M, p75 ~$7M |
| Base path (the downside, shown on the tests slide) | ×1.6 | ×1.4 | ×1.3 | SaaS Capital 2025 medians (<$1M: +40%; $1–3M: +28%); High Alpha 2025 median (<$1M: +75%) |

- Sources: [SaaS Capital 2025](https://www.saas-capital.com/wp-content/uploads/2025/06/RB33WS5-2025-B2B-Benchmarking-Private-SaaS-Company-Growth-Rates.pdf) · [High Alpha 2025 via Kyle Poyar](https://kylepoyar.substack.com/p/2025-saas-benchmarks-report) · [Carta, ARR at Series A 2025](https://carta.com/data/linkedin-7m-arr-series-a-saas-2025/) · [ChartMogul 2023](https://chartmogul.com/reports/saas-growth-report/2023/): median ~2 years 9 months from first paying customer to $1M ARR.
- Seed to Series A: median ~2 years (Carta 2025); only ~17–25% of a seed cohort reaches a Series A within 2–3 years ([Carta, 2022 seed cohort](https://carta.com/data/linkedin-seed-2022-only-24-percent-reach-series-a/)). Say this on the tests slide.
- Revenue at Series A: Carta's median (~$3M ARR) is US-weighted and is not a rule. Check European ranges before using it as a sanity check on the Series A path.

## Sellers

- The founder sells first and counts as **0.5 seller** until the first seller is up to speed.
- **First seller after 10–20 customers** ([Bessemer 2025](https://www.bvp.com/atlas/the-founders-playbook-for-scaling-to-1-million-arr)); a Series A pays for **2–4 sellers** (low confidence).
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

No published benchmark gives growth by price point for self-serve companies. So the growth path above applies to **revenue** for every sales model, and customers follow from revenue ÷ revenue per customer. A €20-a-month product then needs far more new customers a month than a €1,000-a-year product for the same revenue, and the SOM test shows that number to the founder.

- Below a $25 average price, B2B companies that stay self-serve grow new revenue at a median 20% a year; those that add sellers too early, 0% ([ChartMogul, SaaS Go-To-Market Report, 2025](https://chartmogul.com/reports/saas-go-to-market-report/)).
- Nearly half of companies below a $25 price close a customer within 7 days; at $250–500 it takes 30 days and more (same source).
- From about a $100 price, most B2B self-serve companies add sellers on top (same source).
- Most SaaS companies grow from $1M to $10M by adding customers; fewer than 5% grow mainly by raising revenue per customer ([ChartMogul, SaaS Growth Report, 2023](https://chartmogul.com/reports/saas-growth-report/2023/)).
- A self-serve model has no sellers. What limits it is acquisition: sign-ups a month × the share that pays, and what one paying customer costs to acquire against what it pays.
