---
name: mes-market-sizing
description: Market size exercise of the Market Engineering Sprint, Day 3. Sizes the startup's market the way an investor checks it in a seed or Series A pitch — TAM, SAM and SOM top-down from the market the product competes in, and bottom-up from the founder's own customers, price and sales model — then compares the two SOMs and explains every difference. Every number sits on the page as an assumption with its value and source, so the founder tweaks levers instead of starting from scratch. The SOM is shown in money and in customers a month. Never sizes the beachhead. Reads mes/startup.md, keeps notes in mes/market-sizing/, shows every step on a page, mes/market-sizing.html. Use when a founder asks how big the market is, for TAM/SAM/SOM, a market-size slide, or whether the market is big enough for investors.
---

# Market size: top-down, bottom-up, and the customers it takes

An investor looks at three numbers on the slide, then challenges the assumptions behind them. So the numbers are the easy part. What wins the room is how sturdy the assumptions are, how recent and checkable the sources are, and whether the founder can say how many customers the SOM takes and how they will get them.

This skill does the exercise from two directions:
- **Top-down:** what market do we compete in, how big is it (TAM), which part can we serve (SAM), and what share can we win in three years (SOM)?
- **Bottom-up:** how many customers will we have, what does each pay a year, how do they come in, and how far does that grow in three years (SOM)? Then how many customers like them exist in the SAM and the TAM?

**Three limits shape the SOM:**
- **Market:** the share a company can win in each market it sells in. Step 3 sizes it as the room in the market, and the room is the **top-down SOM**: what the market allows, with no team or pace in it.
- **Growth:** the customers at the end of Y grown along three paths for this business type (step 4): **conservative**, the pace of the median start-up of that type; **realistic**, the pace of the top quarter; and **ambitious**, the pace of the top tenth. The paths count customers only; what each customer pays follows its own formula, so the extra a customer buys over the years (more seats, more robots, more sites) comes on top.
- **Delivery:** how the company brings customers in each year, sized to each path (step 1): people selling for a sales-led company, paying sign-ups for a self-serve one.

The **bottom-up SOM** comes in three scenarios, conservative, realistic and ambitious, each the lower of its path and delivery. The founder checks each scenario's growth rates and what it takes in step 6, and picks the one that goes on the slide. Founders are meant to be ambitious.

**The founder tweaks, the skill does the work.** Doing a market size by hand means finding numbers, doing the math, then changing assumptions until it holds. Here the skill finds the numbers and does the math; the founder pulls the levers. So every number the result rests on is visible on the page: its value, where it comes from, and a box to change it. No hidden step, no number typed in that the code didn't calculate or a source didn't give.

## Two ways to get it wrong

- **Sizing the beachhead.** The ICP is deliberately narrow: three cities, one age band, one company stage. It is where the startup starts, never the market. A market sized from the ICP's cities or ages is a tiny number and a red flag. The ICP sets who the first customers are; it never sets the borders of the TAM or the SAM.
- **Sizing a fake market.** "Global AI SaaS, $180bn" is as weak as a tiny number: a category the company would never touch.

The fine line to walk on every circle: big enough to be worth a fund's time, and defensible line by line.

## How this skill divides the work

- **You do the heavy lifting:** the market research, every count, every calculation (in code), every source, and an explanation of every difference between the two routes.
- **The founder supplies what only they know:** their customers and pilots, their price, how their product sells, and judgement on whether the pace the numbers imply is doable.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 1 Your numbers | Lay out the assumptions the market size rests on, in three kinds: scale (only the founder has them, open until given), caps (you propose) and benchmarks; check the founder's customer count against what the company can close | Fills the open lines, corrects the proposals |
| 2 Market | Define the market in one line with a narrower and a wider alternative; size the TAM from at least two sources | Picks the line, corrects any source |
| 3 Top-down | Cut the TAM to the SAM one filter at a time; a share per market from the year it opens, turned into customers: the room in the market, which is the top-down SOM, shown in customers a month | Changes any cut or share; says whether the pace is doable |
| 4 Bottom-up | Grow the customers along the conservative, realistic and ambitious path, each refined year by year by what the company can deliver; count the same customers in the SAM and TAM | Changes any driver |
| 5 Compare | Both routes side by side, every difference explained; the SOM in customers a month; big enough or not | Changes any input |
| 6 Your SOM | The three scenarios side by side: growth rates, customers, people selling or sign-ups, what each costs a year against the round | Checks the growth rates and the selling, picks the SOM for the slide |
| 7 Check | Run the checks; rank the assumptions by how much they move the picked SOM | Approves |

**When the founder replies:** apply their changes (a typed value replaces the assumption and becomes "From you"), rerun the code, show only what changed and what it did to the SOM, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, rerun from that step, redraw every step after it, say what moved, and stop on the question of the step that was waiting. "Next" or "ok" means your numbers stand; in step 1 the open lines come first (step 1). "Pause" means save and stop.

**Saving and resuming.** After each step, update the first line of `mes/market-sizing/working.md`: `Progress: Your numbers ✓ · next: Market`. While a step waits for the founder, keep it word for word under "Waiting". Every search and source goes in `working.md`; the model is one script, `mes/market-sizing/model.py`, that reads only saved inputs and prints every number on the pages.

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Starter (product, price, customers, pilots, round, markets), the ICP, the Category, the Competitor table and the Value proposition. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. Read the startup's website if the Starter doesn't hold the price.

**Where company facts come from:** the founder first, then their deck and website. Other sources about the company (press, databases) only where those are silent, labelled with their date, because they go out of date. Web research is for the market.

**The years, set once at the start of the run from today's date:** the **base year (Y)** is the current calendar year, or the next one when the run starts in October or later. The market is measured for Y. TAM and SAM are shown for Y and for the SOM year, grown at the market's growth rate (CAGR) from the source the TAM rests on, with the rate and its source next to them, so all three circles can sit in the same year. Where sources give different rates, show the range and say which one you used. The **SOM year** is three years later, Y+3 (five years if the sales cycle is longer than a year; say why). The bottom-up runs Y+1, Y+2, Y+3. Below, Y stands for that year: everything the founder reads shows the actual years (with Y = 2027: "2027", "2028–2030"), never "Y". Project a market (spend) to the SOM year with its published growth rate, and a count of people or companies with that population's own growth (headcount grows 1–3% a year, never at a market's growth rate). Say which rate you used.

Then open with a few lines: what this builds, that every assumption will be on the page to change, and that step 1 asks for the numbers only they have. Read `references/examples.md` (the coaches' comments on past teams are the quality bar), `references/sources.md` (where to count) and `references/benchmarks.md` before step 1.

## Step 1: Your numbers

The bottom-up starts from the founder's own customers, never from the market, and the top-down needs the founder's price and markets. So this step comes first. It lays out the assumptions this startup's market size rests on, in three kinds, and gets the ones only the founder has. Most startups in the sprint have no or few paying customers yet, and pilots under way. The three-year SOM assumes product-market fit: say so in one line.

### Scale: only the founder has these

The bottom-up SOM is about these numbers × about 3 on the conservative path, × 12–15 on the realistic one and × 30–35 on the ambitious one (step 4), plus what customers buy on top, so a guess here would be the whole result.

- **Customers: paying today, and paying at the end of Y** counting the pilots expected to convert. Two lines, per buyer type when they differ. Pilots are context: name them in a sentence where the Starter or the deck states them.
- **What one customer pays a year, as this startup's own formula.** Read how the startup earns from the business model in the Starter and write it as a multiplication in the founder's words: licence per process × processes per bank; subscription + commission × royalties recovered per creator; price per seat × seats × 12. One line per input of the formula, per buyer type when they differ (a bank and a single lawyer pay very different amounts). The formula goes on the page in a formula block above its lines. Where the founder or the deck already states what a customer pays in total (the revenue today ÷ the customers paying today), that fills the line for that buyer type, and the formula's inputs are shown only as far as they are stated.

**Open lines.** A scale line is filled only from the founder (a Starter line marked FOUNDER counts), their deck or their site. Otherwise it is **open**: it shows no value, says what it is needed for, and carries a reference where a published one exists (the nearest competitor's price from the competitor table, named). A reference is shown, never counted. The home country (below) is open the same way when nobody states it. Only the scale lines and the home country can be open: any other line the material leaves unstated shows "Not stated", says what stands in its place, and lets the step go on. With a line open the model has nothing to run on: the step stops on its open lines, and "next" gets those lines asked once more. A founder who answers "use your reference" gets it counted, tagged My estimate.

**The check on the count.** Once the founder gives the customers for the end of Y, set the customers who must start paying during Y (the count minus those paying today) against what the company can close in that year, per buyer type:
- **Sales-led:** the founder as half a seller, plus any seller already selling, × the deals a seller closes a year at this contract value (`references/benchmarks.md`). A deal that closes in Y started at least one sales cycle earlier.
- **Self-serve:** the paying sign-ups a month now × the twelve months of Y. With no sign-up number, say the count can't be checked yet and ask for it.

Before the founder gives the count there is no check to show. Once they do, say the check in one sentence in the founder's terms and keep it on the page in a check block under the count: "12 banks by the end of Y is one signed a month; with a nine-month cycle those deals are in your pipeline today. Are they?" The number stays the founder's. When the count asks for more than about twice what the check gives, stop on that question before step 2; otherwise say it and go on.

### Caps: you propose, the founder corrects

These can only lower the SOM. Propose each from the business model and `references/benchmarks.md`, tagged with where it comes from. With no answer the proposal stands. A proposal that depends on an open line (the sales cycle and the deals a seller closes depend on what one customer pays) shows its range until that line is filled.

- **How customers start paying:** someone closes each deal, the founder or a seller (sales-led), or they sign up and pay on their own (self-serve). From the website (a "book a demo" button means sales-led; "start free" or a price to pay online means self-serve) and the price (`references/benchmarks.md`).
- **First contact to paying:** by contract value (`references/benchmarks.md`), × 1.5–2 for banks, insurers, law firms and other regulated buyers.
- **Markets at pitch level: regions that buy alike.** Name every market as a region whose countries share the platforms, a language family, the rules and the payment the product depends on: Europe, North America, Latin America, Australia and New Zealand. A region whose parts differ in kind is split and each part judged on its own: Asia Pacific mixes China, Japan, India and Australia. Never list a region country by country unless the founder does.
- **Home and markets.** Home is the founder's: from the Starter, the deck or the site (the headquarters), or from a dated public source about the company (the Opening's rule). On the page an open home sits with the open lines in the first group. The markets follow how the company sells:
  - **Sales-led:** one line per market, grouped the way the founder's plan groups them (home, the rest of the EU, the United States), each with the year it opens. The home market is open now. A region stays one line unless the founder splits it. A sales-led company opens a market when someone sells there, so the years are the founder's plan: take them from the founder, the deck or the site. A market with no year stated shows "no year yet": it stays in the SAM, because the founder declared it, and gets no share in the room of step 3 until the founder gives its year. Until then the room counts the home market alone. Say so on the page.
  - **Self-serve:** open now wherever the product works, in one line, with its borders. Propose the borders yourself from what the product depends on: the platforms and partners it plugs into and where they operate, payment, the languages it ships in, local rules. (A royalty product works only where the streaming services and collecting societies it connects to pay out; Spotify isn't available in China.) Show it as regions in and regions out, each region out with its reason and source, for the founder to correct. "Global" with no borders needs a reason.
- **People selling, or what brings sign-ups.** Sales-led: the number of people selling in Y+1, Y+2 and Y+3, the founder included, and the month each new seller starts (proposal: January of their year). Proposal, one per scenario (the three paths of step 4): the founder as half a seller, plus the sellers that path needs: each year, the new customers the path asks for (step 4) ÷ the deals one seller closes a year, rounded up, each hired early enough to finish the ramp and one sales cycle before that year. There is no cap on the count: if the ambitious path needs 40 sellers by the SOM year, propose 40, with the hires a year and what they cost a year on the page, for each scenario. The founder's own hiring plan replaces the proposal. Self-serve: there are no sellers. Delivery is the paying sign-ups a month, now and per scenario: the sign-ups each path asks for, with the spend that buys them (new revenue × the sales and marketing it takes per €1 of new revenue, `references/benchmarks.md`). The founder's own sign-up numbers and spend replace the proposal. Every page and table of a self-serve company says "paying sign-ups a month" and "spend to acquire them" where a sales-led one says "people selling" and "what they cost".
- **Share of paying customers lost a year,** for this business type (`references/benchmarks.md` for software: 10% below €250,000 a year per contract, 5% above it, 0% on multi-year enterprise contracts; any other type from the research above).
- **The next round:** when, and what it pays for, from the Starter or the deck; "Not stated" otherwise.

### Benchmarks: yours, they stand unless the founder knows better

For a sales-led company: the deals one seller closes a year, and the months before a new seller closes deals, each with its source (`references/benchmarks.md`). Under the second, say what the model does with it: it counts no deals from a new seller before those months, or before one sales cycle where that is longer (step 4). Name the two that come later: the growth path (step 4) and the share per market (step 3).

**The business type sets every benchmark.** Name it from how the startup earns (step 1's formula): subscription software, hardware sold per unit (with or without a service contract), hardware rented as a service, a marketplace, services, a consumer app. Every benchmark the model uses follows that type: the growth paths, the deals a seller closes a year, the sales cycle, the months before a new seller closes deals, the customers lost a year. `references/benchmarks.md` holds the set for subscription software and the two growth paths for hardware sold per unit, and every mention of it below means the set for this business type. For any other type, and for hardware's other figures, research that type's own figures in this step, at most eight searches, logged in `working.md`, from comparable start-ups selling in the last three years (check 3's age rule): how fast they grew their customers or installed base in their first years of selling, as three paths (the median for conservative, the top quarter for realistic, the top tenth for ambitious), how many deals a seller closes at this deal size, how long buyers of this kind take to buy, how many customers they lose. Each figure carries its source on the page. Where a figure can't be found, say so and propose your estimate from the closest comparables, tagged My estimate, with the reasoning in one line. Software figures never stand in for another type.

**One source for every limit.** The sales model, the markets with their years and the self-serve borders are set here, once. Every later step reads them from step 1 and says so; a market added later (step 3) is written back here.

Revenue targets in the deck are ambitions, never drivers: they never replace a number here; set them against the result in step 5.

**On the page:** the three kinds as three `group` blocks, in this order: `yours`, `proposals`, `benchmarks`. The page gives each its own panel, title and line on what to do there; every block of a kind sits after its group. Every line is a lever tagged From you, Your estimate (a number the founder gave as an estimate), Your deck or site, Default, My estimate or Needed from you (an open line), with its source. The formula sits in a `formula` block above its lines, with a note in the founder's terms ("Your banks at the end of Y × this = your revenue at the end of Y. Your SOM-year result is about 3 times that on the conservative path, 12–15 times on the realistic one and 30–35 times on the ambitious one, plus what customers buy on top."); say that once, in the block. The check sits in a `check` block under the count. Sharpen this lists the open lines first. With lines open, the title names them in one short line, grouped ("Open: your customers, what one pays and your home country"), and the step closes with: "Fill the open lines, then correct any of my proposals." With none open, the title is the customers × what one pays = the revenue at the end of Y, and the step closes with: "Are these your numbers? Change any of them."

## Step 2: Market

Write the market in one line: **the general category the business plays in, for whom, where.** The TAM is the long-term potential: the market the company could address over time by adding features and moving into verticals close to its core, not the product as it is today. For investors it answers one question: is this a big market to navigate, iterate and expand in?

The TAM counts what buyers spend on the job in the ways the product can take over. **Services and consulting count only when the product replaces them**: the buyer stops paying for the service (a tool that does the consultant's scoping and data collection, so the client no longer hires the consultant). **When the product helps the people the buyer keeps paying** (a tool lawyers use while clients keep paying lawyers), the TAM is the whole technology category (all of legal technology, not only legal AI), never the services market.

- Start from what buyers pay for the job the product does, read from the value proposition, the FROM–TO table, the ICP and the Category together. The Category is one input: it slices a position inside a bigger market, so the market it grows out of is a floor for the TAM, never its border. Stripe started in "payments processing", Notion in "note-taking and team collaboration", Superhuman in "email clients".
- Test upward: could the business grow into a wider category with features or customers close to its core? If yes, widen.
- Test downward: does an ICP criterion or today's feature set sneak in (a city, an age band, a missing module)? Take it out; it belongs in the SAM.
- Test for fake breadth: is it a category the company would never touch? Then narrow.

**TAM:** the size of that market a year, in the widest region the product could sell to without becoming a different product: the world, unless a licence or a regulation ties it to a region. If the founder's story is European, show the European figure next to the global one and let them pick the headline. The TAM is as big as can be defended. The market the startup starts in ("Iberia first") is never the TAM. Pick one region and keep it.

**Marketplaces:** revenue is the take rate × the value traded (GMV). Size the value traded, apply the take rate, and say which side pays. The customer for the bottom-up is the side that pays.

**Check the line against the price.** Divide the line's spend by the buyers it covers: what one buyer spends on this kind of product today. When the startup's price is several times that, the line measures a cheaper category than the one the product is priced in (an AI assistant at €300 a seat against enterprise search at €8 a worker). Then offer the line that matches the price as one of the three, with that comparison on its card, and let the founder pick.

**Measure what buyers pay to get this job done:** software, plus services only where the product replaces them. Not the savings the product creates (banks won't pay you what they save; they buy because they save more than they pay), not the volume that flows through it (transactions, assets under management, rent paid, invoices financed). For a volume market, convert at the fee. Label every figure: revenue, spend, volume or AUM.

Two routes; use both where you can:
- **Published market sizes:** at least two independent sources where they exist (if only one does, say so and lean on count × spend), each with its definition, region, base year and growth rate. Prefer the last two years; older than three only when nothing newer exists, with its year next to it. Say how far apart they are and which definition matches yours. A report behind a paywall still has a public summary with the headline figure; cite that page. Never cite Wikipedia, "industry reports" without a name, or an AI tool as the source of a number.
- **Count × spend:** buyers in the market (official statistics, registers, industry associations) × what each spends a year on this kind of solution (competitors' prices, filings, cost studies). Use it when no report matches the definition, and as a check when one does.

**On the page:**
1. A `choice` block with three lines, tagged Narrower, Middle and Wider, your pick marked: each with its Y size worldwide (every line gets a size, from a source or count × spend) and two points (what it covers, what it leaves out). Then `points` on why your pick, one fact each.
2. The TAM in Y and the SOM year, with its growth rate and source. When the founder's story is European, a second `choice` block for the slide: the world and Europe, each with Y and the SOM year; otherwise state the region in one line.
3. A `sources` block, the source the TAM rests on marked Used; where sources part, `points` on where they agree and where they part.
4. The numbers behind the TAM as levers (value, the source it rests on).

Close with: "Is this the market you play in? Pick the line, or change any number."
## Step 3: Top-down

Top-down is a back-of-the-envelope exercise: start from the TAM and slice it down to the market the company theoretically plays in and what is within its reach. Top-down cuts use the market: its size, where it is, who buys, how they buy, competition, channels and evidence such as a pipeline. **No team or seller model limits the top-down**: how fast the company can sell is the founder's judgement at the end of this step, and the bottom-up's subject.

**SAM:** the part of the TAM the startup can serve with its product and business model, **counting the products the founder has announced as shipped** (everyone the product can serve once they exist; no size cut from today's narrower scope), **in the markets the founder declares for the SOM horizon**. Markets planned after the SOM year go into an **expansion SAM**, shown next to it. Never drop a declared market on your own inference: if you doubt one (no channel, a crowded field), keep it, give it a low share, and make the doubt a sharpening question. Narrow by one filter at a time, each with its share, its source, why that filter in plain words, and what the alternative would give. Say which cuts come from the founder's own plan and which are your inference. Where today's spend undercounts a country, size it from a count of its buyers × contract value instead, and say so.
- product type: the share of the spend that goes to the kind of product the startup sells. When the TAM includes services, remove only the services the product **doesn't** replace; services it replaces stay in;
- product scope: **cut by exclusion**: remove only the categories of the market the product doesn't do, its announced products included (name each one and its share). Never cut by "AI or not": software and AI count together;
- geography: the countries it can sell, deliver and support in;
- language: never a cut. AI translation makes the product, the sales material and the marketing work in any language;
- regulation: cut a market only where the product can't comply within the SOM horizon;
- segment: the company sizes or customer types the product fits, with its announced products. Never a cut to the ICP's role or first team: who the founder sells to first is the beachhead, never a border of the SAM.

**The room in the market:** the share of the SAM the startup can win by the SOM year when the market is the only limit. Ambitious, never delusional. How it is built follows how the company sells (step 1):
- **Sales-led: market by market,** because sellers open one market at a time and win most where they sit. One row per market as the founder groups them, its share from the benchmarks below, scaled to its years of selling.
- **Self-serve: one share of the whole SAM.** A sign-up from Argentina is as easy to win as one from Spain, so there is no home or neighbour premium and no market-by-market scaling. The countries outside its borders (step 1) are cut from the SAM in the geography cut, with the year each comes in; a country is never a low share. The share: what a whole continent reaches after four to five years, 1–2%, scaled to the years the product has sold online.

Benchmarks for a sales-led share:
- Almost nobody reaches 10% of a market. A strong home market might reach 5–10% by year four or five; neighbouring markets 2–3%; other active markets 1% at most; so a whole continent lands around 1–2%.
- Tech companies at IPO typically hold 0.1–2% of their addressable market ([Pear VC](https://pear.vc/market-sizing-guide/)).
- Adjust each country's share for market dynamics: competition, how the category buys, whether a channel exists, and evidence. A home market where most of the top buyers are already engaged or in pilots justifies the upper end.
- If a share needs a long explanation, it is too high.

**A market counts from the year it opens** (sales-led). The share benchmarks are what a company reaches after four to five years of selling in a market. From the founder's plan (step 1): a market open from Y+1 has three years of selling by the end of Y+3, one from Y+2 two, one from Y+3 one. Scale the share to the years: the benchmark × years of selling ÷ 4, at most the full benchmark (three years: three quarters of it; one year: a quarter; a market open since Y or earlier gets the full benchmark). A market opening after the SOM year is in the expansion SAM only. Show the opening year and the years of selling next to each share.

**Turn every share into customers.** A share is only real once it is a number of customers.
1. **Customers per country:** that country's room ÷ the contract value of its buyer type, at the startup's own price from step 1. Show it next to the euros.
2. **Do they exist?** Count the buyers in that country for every buyer type you count as a customer, with sources, and say what fraction of them would have to sign. A fraction that's implausible for three years means the share is wrong: lower it, write the reason, and show the change (before, the reason, after).

(Internal gut check, never mentioned in the output: over three years the room in the market usually lands around 1–3% of the SAM. Far outside that, re-examine your shares and cuts; don't explain the result away, and never cite this range.)

**SOM (top-down) = the room in the market.** It is what the market allows by the SOM year, with no team or pace in it. Say what share of the SAM it is. How much of it the company reaches at its own pace is the bottom-up's subject (step 4).

**The pace of the top-down SOM:**
1. **New customers:** the SOM's customers minus those at the end of Y, ÷ the months from the start of Y+1 to the end of the SOM year: so many new customers a month, so many a week.
2. **The deals have to fit how the company sells.** Sales-led: set the deals a month against what the sellers from step 1 can close, counted the way step 4 counts them (each new seller from their start month, after the ramp and one sales cycle), and say it plainly on the page when they don't fit ("212 customers is 5.4 deals a month; you and two sellers close about 3 a month at €9,000"). This doesn't lower the SOM: delivery is the bottom-up's limit, and the compare step sets the two side by side. Self-serve: set the paying sign-ups a month against today's.

**On the page:**
1. **TAM to SAM** as a `bars` funnel: the TAM, one row per cut (the cut in plain words, its share as `edit` with its source in `src` on the same row, what it leaves), then the SAM as a `total` row (Y, with its SOM-year value and the growth rate in `sub`), named by what is in it ("independent songwriters in Europe, the Americas and Australia"), never "worldwide" once a region is cut. Under it, `points` with the why of each cut in one line, and which cuts come from the founder's plan and which are your inference. The expansion SAM in one line under the funnel.
2. **The room in the market** as `bars`. Sales-led: one row per market, its share by the SOM year as `edit` with its source in `src`, the opening year and years of selling in `detail`, the room in € and the customers in `sub`, the fraction of that market's buyers. A market with no year yet gets an `open` box (placeholder "year") and the line "Needed from you: the year you start selling here". The total as a `total` row. Self-serve: one row, the SAM share as `edit`, the room and the customers.
**Markets you could add** as an `adds` block, right under the room. A market gets a card only if the company can sell there with today's product and channels by the SOM year: no new platform, local partner, legal entity or regulator, and no sanctions. A market that fails this shows as one line under the cards, "Later: needs <what>", never as a card, so nobody pitches it by accident. Within that, the founder decides. The cards: the markets the founder doesn't sell in yet that pass, the largest first (sales-led: the next countries or regions by spend, with `"year": true`; self-serve: places outside the borders that could open, with what it takes). Each card shows what it adds to the SAM in Y and to the room by the SOM year. Two to four cards; a market the founder adds is written back to step 1 and step 3 reruns with it.
3. **The top-down SOM:** the room's total, with its share of the SAM, and one line: the bottom-up (step 4) shows how much of it the company reaches at its own pace.
4. **The pace** in a `check` block: so many new customers a month and a week from Y+1 to the SOM year, customers lost included, and whether the deals fit how the company sells.
5. A `choice` block on the pace. "Doable with how we sell" shows the pace a month. "Faster than we can sell" shows no number of its own: it asks for the founder's (`ask`: "# <customers> you can sign a year"; self-serve: "# paying sign-ups a month you can reach"), and step 4 uses that number as delivery. Suggest the one the check supports.

Close with the founder question, in their terms: "This means about [N] new customers a month ([M] a week) from Y+1 to the SOM year. Is that doable with how your product sells? Tell me, or change any cut or share."
## Step 4: Bottom-up

**Three scenarios, conservative, realistic and ambitious: each starts from its growth path and is refined by what the company can deliver, year by year.**

1. **The three paths:** the customers at the end of Y grown along the conservative, the realistic and the ambitious path for this business type (step 1) for Y+1 to Y+3, and revenue = each customer × what it pays in that year with the company, by the formula of step 1 (for subscription software: conservative ×1.6, ×1.4, ×1.3; realistic ×2.75, ×2.25, ×1.9; ambitious ×5, ×3, ×2.2; `references/benchmarks.md`). Each path is the growth limit of its scenario: if the founder doesn't believe the trajectory, an investor has no reason to. Show the three paths' rates and sources on the page. Each path is fixed from Y: each year's path customers are the customers at the end of Y × the cumulative multiple of that path, unrounded, per buyer type. A year where the company delivered less leaves the path where it is.
2. **What the company can deliver each year,** per scenario, from step 1:
   - **Sales-led:** new customers in a year = the sellers that year (the founder as half a seller every year; in the year they are hired, a new seller counts only for the months left after the longer of a six-month ramp and one sales cycle) × the deals a seller closes a year at this contract value (`references/benchmarks.md`), only in markets open that year, and only deals whose sales cycle fits in the year (a deal starts at least one cycle before it closes).
   - **Self-serve:** new paying customers in a year = paying sign-ups a month × 12, growing with the acquisition spend the founder plans. Without the founder's numbers, each path stands, tagged Default.
3. **Each year takes the lower of the path and delivery,** per scenario, with the reason on its row: "Y+2: the path asks for +89 customers; three sellers close 45 at €40k, so +45". Where the company can deliver more than the path, the path stays: growing faster than the top tenth of startups needs its own evidence.
4. **Customers lost** (churn) come off each year, and new customers replace them.
5. **Whole customers, one rounding rule.** Path customers, a share turned into customers and customers lost round to the nearest whole customer, a half up. What sellers or sign-ups can close rounds down: a deal is closed or it isn't. Revenue is whole customers × what each pays.
6. **The delivery limit as one SOM-year figure per scenario,** for the step-5 table: the customers the sellers or sign-ups alone reach by the SOM year from the customers at the end of Y, customers lost taken off, with no path in it. Each scenario takes the lower of its path and delivery year by year and per buyer type, so it can land below both. Say so in one sentence when it does.

Revenue each year = customers × what each pays that year, per buyer type. **SOM (bottom-up) = revenue in the SOM year, for each scenario:** the conservative, realistic and ambitious SOM.

The same revenue gives very different customer numbers at different prices: €100k of new revenue is 5 customers at €20k a year and 417 at €20 a month. Show the customers a month every year, so the founder sees what the path asks.

Write each year as a step that can be challenged: "+14 in Y+1: the two pilots converting plus referrals from the first banks".

**Up to SAM and TAM (bottom-up):** count **what the product is priced on** in the SAM's markets and in the TAM's (registers, statistics, databases), with the same scope as the top-down circles, and multiply by the price. **Priced per seat or per user:** count the people who use this kind of product, in the circle's scope: every role the product serves once a company buys it, never the ICP's first team (Klart starts with operations teams, but an assistant for company knowledge serves every office worker). Cut to a role only when the product works for that role alone (a tool for accountants). Never companies × a guessed number of seats. Name the roles and their source. **Priced per company:** count companies, priced per size band. **Priced per unit of volume** (per transaction, a commission): count the volume and multiply by the fee. Where a worldwide count doesn't exist, count the regions you can and scale by a published regional share, and say so.

**On the page:**
1. The revenue today and each year from Y to the SOM year, as `bars`, one set per scenario (conservative, realistic, ambitious), each row with its customers in `sub` and a badge for what limits that year ("Growth path" or "Your sellers" / "Your sign-ups"), the SOM-year row as `total`.
2. The year-by-year table per scenario, numbers only, its first row today (the customers paying today, step 1): year · path customers · what you can deliver · customers · new a month · lost · revenue · people selling (self-serve: paying sign-ups a month). Then `points`, one per year, saying why that year grows as it does ("+44 in Y+2: three sellers close 45 at €40k; the benchmark asks 89").
3. The drivers as levers, every one editable, each with its source on the row: the customers and price at the end of Y, the sellers or the paying sign-ups a month, deals a seller closes, months before a new seller closes deals, customers lost. The ones set in step 1 carry `set`.
4. The bottom-up SAM and TAM as `bars`, each with its count and source.

Close with: "Change any driver, or say next."

## Step 5: Compare

Put the two routes side by side, circle by circle, and **explain every difference, whatever its size**.

- **SOM:** one table (SOM year · customers · what sets it): the room in the market (the top-down SOM) and the three bottom-up SOMs, each with its path, its delivery and the one that sets it. Then say what share of the room each scenario uses and what that means: far below it, growth and selling limit the company; close to it, the market does, and the next growth needs new markets or products. An ambitious SOM above the room means the path asks for more than the market allows: say so, and show the room as its ceiling. Fix an input only when it is wrong on its own terms, with its reason and the change shown (before, the reason, after). Never lower a share to meet the bottom-up.
- **SAM:** explain the gap in a sentence (for example, adoption still to come: the bottom-up prices every customer at full adoption, the top-down counts today's spend).
- **TAM:** note the gap in one line that says what causes it. If the top-down TAM is more than about 10× the bottom-up TAM, recheck the market line in step 2 before reporting.

**The SOM test.** This is the test investors run, and where most market sizes fall apart.
1. **SOM in customers:** SOM ÷ revenue per customer a year, for both routes.
2. **Per month:** those customers ÷ the months from Y+1 to the end of the SOM year.
3. **Against today:** how many customers a month the startup wins now, and the founder’s answer from step 3 on whether the top-down pace is doable.
4. **What it takes,** per scenario: people selling or paying sign-ups a month (step 4), what that costs a year (self-serve: the spend to acquire them), and, for hardware, what the units shipped cost to build; set the total against the round being raised (step 1) in one line: "The realistic scenario needs about €X a year by Y+2; your round is €Y."
5. **The verdict, in one sentence:** it holds, it's a stretch (say what has to be true), or it doesn't hold.

Example: "€5m in three years is 4,200 customers at €1,200 a year: 117 a month, against 3 a month today. That needs a self-serve channel; founder-led sales can't get there."

**Big enough?** A venture-backed company needs a path to about €100m a year; investors look for roughly a $1bn+ TAM and a SAM that holds a large company. Say whether it is big enough, borderline or too small, and why.

**When the two TAMs or SAMs differ by more than about 3×,** set the price per buyer against today's spend per buyer before explaining the gap. Three causes, name which: a market line cheaper than the product's price (offer the matching line, step 2); a count wider than the people who use this kind of product (narrow it, step 4); or a new category, where today's spend is a small share of what every user would pay (adoption: the gap is real, say how early the market is, and change nothing).

**How to make it bigger.** When any circle is borderline or too small, the SOM included, show the moves as a `choice` block, each sized in euros for this startup and naming the circle it moves:
- **TAM:** a wider market line the product can grow into (step 2).
- **SAM and room:** more markets, more customer types, products the founder has announced (step 3).
- **SOM:** more customers or a higher price at the end of Y, or more bought by each customer over the years (step 1). While the growth paths set the bottom-up, markets and shares move only the room: say so on the card ("Adding the US raises your room from €12m to €34m; your ambitious SOM stays at €8.1m").
The founder picks one; apply it in its step and rerun from there.

**On the page:** the side-by-side table (circle · top-down · bottom-up · how far apart · what explains it), the room and the three scenarios as `bars`, each scenario with what sets it, the SOM test, the verdict, and the moves to make it bigger where a circle is borderline or small. Close with: "Change any input, or say next to choose your SOM."

## Step 6: Your SOM

The founder chooses the SOM for the slide, knowing what each one asks. Show the three scenarios side by side in one table, one column each (conservative, realistic, ambitious):
- the growth rate each year (×) and where it comes from;
- the customers each year, Y to the SOM year, and new customers a month;
- the people selling each year and what they cost a year (self-serve: the paying sign-ups a month and the spend to acquire them);
- for hardware, what the units shipped cost to build;
- what it all costs a year against the round being raised (step 1);
- the SOM in the SOM year, in € and customers, and its share of the room.

Then two checks the founder answers, each as a `choice` block:
1. **The growth rates:** do these paces fit how fast you can grow? "Yes" keeps them; a founder who knows better gives their own pace per year, which replaces that scenario's path and is tagged From you.
2. **The selling:** can you hire these people (self-serve: buy these sign-ups) on this timeline? "Yes" keeps them; a founder who gives their own plan replaces the proposal, and delivery may then set that scenario's SOM: say so.

Then a third `choice` block, **Your SOM for the slide**: the three scenarios, each with its SOM and one line on what it takes, none marked as the pick. The founder picks one. Rerun with any change from the two checks before showing the pick again.

Close with: "Check the growth rates and the selling, then pick the SOM that goes on your slide."

## Step 7: Check

Run the checks below; fix wording and arithmetic directly and say so; a changed number is a proposed edit for the founder to accept. Then **rank the assumptions:** rerun the model with each assumption at a plausible low and high, one at a time, and list the five to eight that move the SOM most, each with its value now, why it matters, and how much the SOM changes ("Sales cycle: 6–12 months used. At 3 months the SOM roughly doubles; at 18 it halves."). These are the founder's levers for the next pass. On the page they are a `range` block: one row per assumption, a bar from its low to its high around a line for the SOM now, the low and high written under it ("At 1 process: €2.6m · At 2: €7.8m"), the row that moves it most first. Ask one question: "Approve your market size, with the edits above?"

On approval, write into the Market size section of `mes/startup.md`: the three circles with who is in each (the SOM is the scenario picked in step 6, with the other two named under it), the SOM in customers and a month, the verdict, the five assumptions that move it most, the date, and a link to `mes/market-sizing/`. Then write the Export step, `8-export.json` (type `export` in `schema.md`). It shows the essential math of both routes, no more, in this order:
1. **The circles:** the `circles` block, three nested circles: TAM and SAM from the top-down, and the SOM the founder picked in step 6, named by its scenario (each circle: its name, € value in the SOM year with its Y value and growth rate under it for TAM and SAM, which route it comes from, and who is in it in one short line of at most fifteen words), with the SOM written as customers × revenue per customer under it.
2. **Market:** the one-line market and why at this level.
3. **Top-down:** the TAM to the SAM, one row per cut (cut · share kept · what it leaves in Y); then the room per market (market · share by the SOM year · room in the SOM year · customers), with the total, which is the top-down SOM.
4. **Bottom-up:** one line on where it starts and how the picked scenario grows, then a table for the picked scenario that shows the multiplication: year · paying customers (in the customer's own word: teams, banks, creators) · × what one pays a year · = revenue · how the year grows, its first row today (the customers paying today, step 1) ("+44 new, 2 lost · the realistic path for your business type" or "· the most your sellers can close"). Whole customers only; every row adds up (last year's customers + new − lost = this year's; customers × price = revenue). Never a column label the reader has to decode.
5. **The scenarios:** one table, a column per scenario (conservative, realistic, ambitious) with the room in the market next to them: growth rate each year · customers in the SOM year · SOM in € · what sets it · people selling or paying sign-ups a month · what it costs a year · share of the room. The picked scenario is marked.
6. **Both routes side by side:** the compare step's table, one row per circle: circle · top-down · bottom-up · how far apart · what explains it. Three rows: TAM, SAM, SOM; on the SOM row the top-down is the room and the bottom-up is the picked SOM.
7. **The verdict,** then the **sources** as footnotes.

Everything else (the inputs, the why of every cut, the pace, the bottom-up SAM and TAM, the SOM test) stays on the step pages.

Word for word as approved, without GUESS marks; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc. End there.

## Checks before showing a step

1. No circle is bounded by an ICP criterion (city, age band, funding stage).
2. The TAM is the broad category the business can grow into, never today's product scope, the beachhead, or a category it would never touch. It includes services only where the product replaces them.
3. Every number on the page is a lever with its value and where it comes from, the output of the model, or an open line in step 1. Sources are from the last two years where possible, never older than three.
4. One year and one currency per column; the years are Y and the SOM year.
5. Every difference between the routes is explained, whatever its size.
6. Each market's share is within the benchmarks, or the reason is stated. Each bottom-up scenario says what sets it and what it costs.
7. The SOM is shown in money and in customers, with the customers a month.
8. Every figure says what it is (revenue, spend, volume, AUM), and the arithmetic ran in code. Customers are whole numbers, and every row on the page adds up as written.
9. The TAM measures what buyers pay for this kind of solution, never the savings or the volume.
10. The step ends on its question; the page file is written and rebuilt.

## The page

The page is `mes/market-sizing.html`. The page system sits in a `page` folder: inside this skill's own folder when uploaded on its own (`page/`), otherwise two levels up (`../../page/`). Read its `schema.md` before the first step. At the opening, build it once (`python3 <page folder>/build.py <mes folder> market-sizing`) to show START; give its `file://` link, or show it in a preview pane. Steps 1–6 use the `sizing` type, step 7 uses `crosscheck` plus a `sizing` block for the ranking. Write each step in `mes/page/market-sizing/steps/` (`1-numbers.json`, `2-market.json`, `3-top-down.json`, `4-bottom-up.json`, `5-compare.json`, `6-your-som.json`, `7-check.json`) and rebuild. With the page, keep the chat short: the headline numbers of the step and its question.

**Make the page scannable.** Every choice the founder makes is a `choice` block they click, never a row in a table. Every explanation is `points`, one fact per bullet; no paragraph runs past two sentences. Tables only for numbers that line up in columns. Every value the founder can change carries its source on its own row. A founder's answer names the step it was given in ("Your answer, step 1"), never a date. **Every value stays editable wherever it shows.** A value set in an earlier step carries `"set": "step 1"`; a change anywhere applies everywhere: update it at its source, rerun from the earliest step it touches, and say what moved.

**Name every lever for the answer it wants.** "#" in front of a count ("# banks paying at the end of Y", "# people selling in Y+1, you included", "# deals one seller closes a year", "# months before a new seller closes deals"), "%" in front of a share ("% of paying banks you lose a year"), "€" in front of an amount ("€ licence per process a year"). A line that wants words carries no sign ("Home country", "Your next round: when, and what it pays for").

## Sharpening

**Defaults I used.** Steps 1–6 show, above Sharpen this, a `points` block titled "Defaults I used": every number the step rests on that the founder didn't give (benchmarks, proposals, the three growth paths, shares, customers lost, sellers), each with its value and source. A default that limits nothing says so ("Two sellers: the growth path binds first"). The first question in Sharpen this asks whether these defaults hold for their business.

Steps 1–6 end with a **Sharpen this** block: the three assumptions that move this step's result most, each as a question only the founder can answer, naming what it changes ("How long does a bank take from first meeting to contract? I used 9 months; at 6 the SOM rises about 40%."). Then "Anything else wrong or missing? Tell me in your own words." Then its closing question.

## How to write

Read `references/writing-rules.md` before anything the founder reads and run its audit silently. Plain words for every cut and assumption: "why English matters for this product", never "language filter applied". Every number with its year next to it.

## Files

- `mes/market-sizing/working.md`: progress, Waiting, every search and source with its date, corrections.
- `mes/market-sizing/model.py` and `mes/market-sizing/inputs.json`: every assumption with its value, tag and source; the script prints every number on the pages.
- `mes/market-sizing/sources/`: the saved source pages.
- `mes/startup.md`: the Market size section, on approval.
- `mes/page/market-sizing/steps/*.json` and `mes/market-sizing.html`: the page.

No file access: keep everything in the chat, show the calculations step by step, and output the section as one markdown block at approval.

## Rules

1. **Every number is visible and changeable.** Its value, where it comes from, and the founder can change it.
2. **One step per turn.**
3. **Never invent a market report or a figure:** if a source can't be found, say so and use count × spend.
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristóbal Alonso, from the Market Engineering Sprint. Version 15 (30 Nov 2026): the October version (v13) with the rulings of 28 Oct and 30 Nov.
