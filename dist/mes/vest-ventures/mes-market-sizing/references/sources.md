# Where to count

Official statistics first, company filings second, analyst reports only as a cross-check. Save every file with its link; prefer an API query (rerunnable) over a page.

## People (B2C)

| What | Europe | UK | US |
|---|---|---|---|
| Population by age | Eurostat `demo_pjan` (single years), `demo_pjangroup` (five-year bands) | ONS mid-year estimates via Nomis (`NM_2002_1`) | Census Bureau national estimates by single year |
| Big cities | Eurostat `met_pjangrp3` (metro areas by age band) | in Eurostat to 2019 | Census metro-area estimates |
| Education, job, labour status | Eurostat Labour Force Survey `edat_lfs_9901`; metro areas `met_edat_lfse4` | Eurostat LFS to 2019; ONS Annual Population Survey | ACS (American Community Survey) |
| Digital behaviour (wearables, health apps, online purchases) | Eurostat ICT household survey `isoc_*` (e.g. `isoc_iiot_use`), by age, sex, education, income, city | Ofcom Technology Tracker (download by hand) | Pew Research; HINTS (health and devices) |
| Health behaviour (tests, medicines, screening) | European Health Interview Survey `hlth_ehis_*`, by age, education, income | Health Survey for England | NHIS, HINTS |
| Spending | Eurostat Household Budget Survey `hbs_*` | ONS Family Spending | BLS Consumer Expenditure Survey |

Eurostat's API: `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/<dataset>?format=JSON&lang=EN&...`. The list of datasets: `https://ec.europa.eu/eurostat/api/dissemination/catalogue/toc/txt?lang=en` (search it for a word such as "cholesterol" or "wearable"). Each table's breakdowns (age band, education, income quartile, city) are the crosses you may use; a cross the table doesn't hold is an overlap to bound.

## Companies (B2B)

| What | Where |
|---|---|
| Companies by industry code and size | national business registers and statistics offices (Statbel, CBS, KVK, Companies House, INSEE Sirene, Destatis); Eurostat Structural Business Statistics `sbs_*` by NACE code and size class; US Census County Business Patterns by NAICS |
| Regulated firms | the regulator's own register (EBA payment and e-money institutions, ESMA MiCA register, FCA register, national health or professional registers) |
| Funding stage | Crunchbase, Dealroom, funding news; sample and classify when no filter exists |
| Named lists the founder can screenshot | Apollo, Sales Navigator, Crunchbase filter counts |
| Job titles (end users inside companies) | LinkedIn or Apollo title counts; national occupation statistics (ISCO codes in the LFS) |

## Company disclosures (floors and spend)

- **Filings:** S-1 and 10-K (SEC EDGAR), annual reports, Companies House accounts. Paying members, revenue per member, revenue by region, age and sex of members.
- **Company pages:** customer counts ("join 200,000+ people"). Usually cumulative and all ages: a floor for "ever bought", never an annual share.
- **Price pages:** the competitor's price, when the founder has none.

## Market reports (top-down)

Published market sizes (Statista, Grand View, Mordor, IDC, Gartner, MarketsandMarkets and the like) are the usual top-down input in an investor deck, and investors expect to see one. Use them with care:
- at least two, from different publishers, with their definition, region and year;
- the public summary page as the link when the report is paywalled;
- say how far apart they are, and which definition matches the market line;
- check one of them against a count × spend from official statistics when you can.

## Not inputs

- **Wikipedia, unnamed "industry reports", or an AI tool** as the source of a number.
- **Figures older than three years** when a newer one exists.
- **Savings or volume as market size:** what the product saves customers, or what flows through it (transactions, AUM, rent), unless converted at the fee.
- **Search volume:** counts only the people already looking. A cross-check at most.
- **Synthetic interviews:** never evidence for a share.

## Counting users for per-seat products

- Lawyers per country: CCBE lawyer statistics (yearly, all EU and EEA bars), national bar councils; in-house lawyers: ECLA and national in-house associations where published.
- Other professions: professional institutes and registers (accountants, architects, doctors), labour-force statistics by occupation (Eurostat ISCO-08 two-digit groups, BLS OES in the US).
