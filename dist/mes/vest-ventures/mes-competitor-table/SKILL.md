---
name: mes-competitor-table
description: Competitor table exercise of the Market Engineering Sprint. Maps the market for an investor: the startup's competitors as columns (where no product is built for the job yet, what customers use instead), the value dimensions they differ on as rows, rows that are a rival's focus included, and who is best for what as the conclusion. Checks the table against the category, value proposition and ICP. Its rows feed the axes of the competitive matrix. Reads mes/startup.md, keeps notes in mes/competitor-table/, shows every step on a page, mes/competitor-table.html. Use when a founder builds, sharpens or checks their competitor comparison table.
---

# Competitor table: the market, and where you sit in it

The table gives an investor a full, nuanced picture of the market and where the startup sits in it. It widens that picture in two directions:
- **Columns, the competitors:** products that differ from each other in who they are built for, what they do or how they are positioned, not five versions of the same vendor. Where no product is built for the job yet, the columns are what customers use instead.
- **Rows, the value dimensions:** where these alternatives differ in what they give the customer. Each is a possible source of positioning.

The conclusion should emerge from the table on its own: "this one is best for this, that one for that; we are not as good there, but we are the best for this niche." Competitive positioning is about being the best on a clearly defined playing field, for one customer with certain needs; what makes a product right for one customer makes it a weaker fit for another.

The table comes before the competitive matrix: the value dimensions where the startup differs become the matrix's axes.

## How this skill divides the work

- **You do the heavy lifting:** finding the competitors and the value dimensions, every cell with its source, the checks.
- **The founder supplies facts and judgement:** who prospects actually compare them with, what decides a deal, and every final choice.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 1 Competitors | Check whether products are built for this job yet; research every alternative this customer could consider, with named examples; mark your picks | Names any they want in, picks the competitors |
| 2 Rows | List the value dimensions the alternatives differ on; mark each as your focus, the focus of a named rival, or everyone has it; suggest which to keep | Picks, adds or reframes rows |
| 3 Table | Fill every cell, plus each competitor's facts; say who is best for what | Edits cells |
| 4 Slide | Suggest which rows go on the slide, with the reason for each | Picks the slide rows |
| 5 Check | Run the table checks; compare with the category, value proposition and ICP | Accepts edits, approves |

**When the founder replies:** apply their choice and edits, show only what changed, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next" or "ok" means your suggestion stands. "Pause" means save and stop.

**Research budgets.** Step 1 is the real research of this skill: at most forty searches or page reads, and it is done only when every region of the market's geography (step 1) has been searched and the best-funded start-ups on this job worldwide are on the list. Step 2: at most ten. Step 3: at most sixteen. Step 4: none. Step 5: at most four page reads. Failed reads count. Log every search and source in `mes/competitor-table/working.md`.

**Saving and resuming.** After each step, update the first line of `working.md`: `Progress: Competitors ✓ · next: Rows`. While a step waits for the founder, keep it word for word under "Waiting".

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Starter (its competitor list above all), the ICP, the Problem statement, the FROM–TO table, the Value proposition, the Category and, when it exists, the Market size. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. Without an ICP or a Category, say in one line that the table gets sharper once they exist, and take the customer from the material, marked GUESS.

**Read the startup's own website** (the address in the Starter): it is the founder's material, not research. If it doesn't load, say so in one line.

**Two-sided marketplace:** one table per buyer side. Ask which side, starting with the side the startup must win first.

**The market's geography** sets where you look for competitors. It is the market's, never the ICP's: the ICP's country or city is where the startup starts, while an investor compares it with whoever does this job for this kind of customer, at home or abroad, and those players can enter the founder's markets. Take it from the Market size section (the markets of its SAM) when it exists, otherwise from the founder's answer below; with neither, the world.

Then open with a few lines: what this builds, what you're working from, and what makes it sharper (who prospects mention in a first call, deals lost and to whom). **Name the market scope you will search for competitors, and where it comes from:** the markets of the SAM in the Market size section, or the founder's answer. Without a Market size section, recommend running `/mes-market-sizing` first: it settles which markets to search, and a worldwide search rarely finishes within the research budget. If the founder goes on without it, ask where they sell or plan to sell in the next three years; with no answer, the scope is the world, and say so. Invite the founder to name any competitor they want in the table now: those go on the list whatever the research finds.

## Step 1: Competitors

First check whether products built for this job already exist for this customer. The answer decides what the columns are:
- **Products exist (a market with dedicated products):** the columns are those products. Start-ups and incumbents that do the same job for other customers, with other features or with another positioning, the category king the Category section names, and established players next door who could move in. Leave out workarounds: when dedicated products exist, the customer chooses between those.
- **No product is built for the job yet (a new job):** the columns are what customers use instead. What they do today (by hand, an in-house team, a human service or outsourcer), general tools bent to the job (a general AI assistant, a spreadsheet, a CRM), and the products closest to the job.
- **In between:** a workaround goes in only when this customer falls back on it today instead of the dedicated products, which the FROM–TO "resorts to" column shows.

Say in one line which case this market is, and why, and in one line the geography you searched and where it comes from (your market size, the founder's answer, or the world by default).

**Search the whole geography,** region by region where the market has its own players, in their languages, plus the best-funded start-ups on this job worldwide (funding databases, press on rounds). A list from one country, when the geography is wider, is unfinished.

Each pick gets:
- **Name:** a company, never a technology ("list competitors, not technologies"). A column can be a group of the same kind with its named examples ("Incumbents: Salesforce, HubSpot"), when they sit in the same place for this customer. Column names, cells and the who-is-best-for-what lines name things plainly, with no pronouns for the persona ("Therapist or psychiatrist", never "Her therapist").
- **Kind:** start-up, incumbent, general tool, or what they do today.
- **What it is, for whom,** in one line, from its own homepage.
- **Why it's on the list,** with its source.
- **Country and size:** where it is headquartered, then:
  - a start-up: the funding raised so far, with the last round and its date ("$66M, Series B, Dec 2021"), and revenue when public;
  - an established company: its revenue when public; when it is a product of a larger company, name the parent and give the parent's revenue ("part of OpenAI · revenue $X, year"); never funding;
  - what the customer does today (in-house team, outsourcer): what it costs the customer, when known.
  Unknown is "?", never an estimate. A group column takes the facts of its named examples; the startup's own come from the Starter and deck.

Every other find gets its name, one line on what it is and for whom, and where you found it, with no further lookups: the budget goes to covering the geography. Players of the same kind in the same region share one entry that names each of them ("Collection agencies, Nordics: Lowell, Intrum, Svea"), so every name stays on the page and the list stays short enough to scan.

Take them from the competitors the founder named, the Starter's competitor list, the category's peers and incumbent, the FROM–TO "resorts to" column, and research. Keep the alternatives built for this kind of customer and this job, anywhere in the market's geography. A list without the obvious big alternative fails ("no OpenAI?"); so does a list of competitors this customer can't rely on.

**Suggest a broad set.** Put every alternative this customer could consider for this job on the page; the test is whether this buyer would look at it when choosing. Better too many than too few: everything the research finds that does this job goes on the page, whatever its customer size, country or segment; leave a find off only when it does another job. Mark four to six as your picks for the table: ones that differ from each other in customer, features or positioning, so the table shows the whole market, each with why in a few words. The rest stay listed under "Also in the market", with no verdict. The founder picks.

End with the sharpening block, then: "Which competitors go in your table? My picks: [names]. Add, swap, or say 'next' to take mine."

## Step 2: Rows

List **ten to fifteen** value dimensions: the things these alternatives differ on in what they give this customer. Take them from the FROM–TO TO column, the value proposition, the category's twist, the founder's material and the competitors' own pages. Read enough of each competitor's pages to know roughly who has what.

A value dimension is what the product does or gives the customer: a feature, how much of the job it covers, how fast, where it sells, at what price. Never the customer segment itself: "Built for agencies of 5–20" says who a product is for, never what makes it fit them. Name the feature that does ("Team time report per client", "Set up without an admin").

For each row:
- **The row label,** exactly as it will stand in the table: two to five words, a neutral dimension the customer recognises ("Time to go live", "Shared-PC sign-in"). It stands on its own for an investor who has read nothing else: plain words, no pronouns and no reference to the persona ("Insurance coverage", never "Paid by her insurer"), no coined phrase that needs explaining. Use the term the market already uses for the dimension (the competitors' own pages, review sites, the category's words). **The label test:** the plain sentence under the label (what it measures) is written in full words, and every word that sentence needs to make sense is in the label. "Relapse early warning" over "whether the product warns of a new depressive episode before the person notices it" fails: the label lacks depression and episode. "Early depression detection" passes.
- **What it measures,** in a plain sentence under the label ("staff without a work phone sign in with no password on the branch PC they share").
- **What it does for the comparison:**
  - **Your focus:** the startup is built around this and most alternatives aren't.
  - **Focus of [rival]:** another alternative is built around this, for its own customers, and the startup isn't; name it ("Focus of Oura"). These rows make the table credible and show which customers the startup leaves to others.
  - **Everyone has it:** every column has it. It tells the customer nothing; suggest dropping it. Judge this across all columns: a dimension every specialist vendor claims can still set the startup apart from the in-house team and the general tools.
- **Where it came from,** with its source.

**Not rows:** partnerships, team and traction.

**Suggest which to keep,** each marked "I'd keep" or "I'd drop" with the reason in a few words. Drop only a row everyone has, or one that says what another row says: every other row goes into the full table, and step 4 decides what goes on the slide. Keep at least two that are the focus of a rival, and several that are your focus. A row can also be reframed: say so ("usability" becomes "time to authenticate"). Dropped rows stay on the page, so the founder can bring any back.

End with the sharpening block, then: "Which rows go in your table? I'd keep [rows]. Drop, add or reframe any row, or say 'next' to take mine."

## Step 3: Table

Columns: the startup first, then the chosen competitors. Rows: the chosen labels, in the founder's wording.
- **Neutral labels, values in the cells:** "Deployment model: cloud / on-premise / both".
- **Measurable where possible:** a number with its unit beats ✓.
- **Price last:** a price row sits at the bottom of the table, and of the slide.
- **Readable by a generalist investor:** a term that needs domain knowledge ("issue width", "RISC-V core") gets a few words on what it changes for the customer, with the number and which way is better ("2× issue width: about 40% faster per chip"). "Better" alone says nothing: say how much.
- **Under each column name:** its country and size from step 1, in one short line ("Spain · €900k pre-seed, 2024", "US · part of Microsoft · revenue $X, year").
- **Other facts** (founded, business and pricing model) go in `table.md`; one becomes a row only when it is a value dimension for this customer, such as price.
- **Cells:** a value, or ✓ offered · ~ partly (a few words why) · – not offered · ? not checked. Every mark has a source in the working file, and the cell note names it; the founder's own material is named by where it lives (your FROM–TO table, row 1; your Category), with no year. The startup's own cells come from the founder's material; where it says nothing, write "? (NEEDED)" and ask in the sharpening block: the page shows "Needed from you". Every cell is an edit box on the page; a founder's edit comes back as "Change <row> for <column> from X to Y".

If filling the cells shows a chosen row is table stakes after all, or no row is left that is the focus of a rival, say so in one line and offer the swap.

**Under the table, who is best for what:** one short line per column ("A timer for freelancers: best for one freelancer"), then the startup's: the customers it leaves to others, and the niche it is best for. This is the conclusion an investor should read off the table, and the matrix's raw material.

End with the sharpening block, then: "Edit any cell, or say 'next' to keep the table."

## Step 4: Slide

The table goes on one slide in the final presentation, so it has to read at a glance. List every row of the table and mark each "I'd put it on the slide" or "I'd leave it in the working file", with the reason in a few words. A row makes the slide when it is true, matters to this customer, says something no other row says, and is clearly the focus of someone, the startup or a rival. There is no set number: as many as pass, as long as the slide stays readable.

Below the list, show the table with only the rows you'd put on the slide. The founder decides: nothing leaves the slide until they answer. Rows left off stay in the full table in `table.md`.

End with: "Which rows go on your slide? I'd put [rows]. Add or drop any, or say 'next' to take mine."

## Step 5: the check

Open with one line on what it does: the table checks in `references/checks.md`, built from the coaches' comments, and whether the table fits the category, value proposition and ICP.

Run PL1 and TB1–TB5 on the slide table and fix wording directly. Then compare:
- the rows include the twist the Category names and the gains the value proposition promises;
- every competitor serves the ICP's kind of customer, within the market's geography.

Show each mismatch with what you found and the proposed edit to the table. A mismatch with another section (the category, the value proposition) is flagged for the founder, never edited here. Ask: "Accept these edits, or tell me which to keep as they are." Apply only the accepted ones, then show **How to sharpen this table** (the guesses that would change it most, at most five, each with one action this week) and ask "Approve your table?" Show the table as it now stands at the bottom of the step, and write every fix back into `3-table.json`.

On approval, write the table into the Competitor table section of `mes/startup.md` (the slide rows, each column with its facts line) with who is best for what, the date, the sharpening list and a link to `mes/competitor-table/`. Then write the Export step, `6-export.json` (type `export` in `schema.md`): the slide rows only, each column name with its facts line under it, then who is best for what as a list, no sources, no GUESS or UNVERIFIED marks; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc. End there.

## The page

The page is `mes/competitor-table.html`. The page system sits in a `page` folder: inside this skill's own folder when uploaded on its own (`page/`), otherwise two levels up (`../../page/`). Read its `schema.md` before the first step. At the opening, build it once (`python3 <page folder>/build.py <mes folder> competitor-table`) to show START; give its `file://` link, or show it in a preview pane. For each step, write its file in `mes/page/competitor-table/steps/` (`1-competitors.json`, `2-rows.json`, `3-table.json`, `4-slide.json`, `5-check.json`), word for word what the founder reads, and rebuild. With the page, keep the chat short: the step, the two or three things that matter, the first three sharpening questions.

## Sharpening

Steps 1, 2 and 3 end with a **Sharpen this** block: one question per GUESS, each asking for a fact only the founder holds and naming what it settles; three up front, the rest under "More to sharpen"; then "Anything else wrong or missing? Tell me in your own words." Then the step's closing question.

Questions to draw from:
- Where do you sell, or plan to sell in the next three years? (Sets where I look for competitors.)
- Who do prospects mention in a first call? Who did you lose a deal to?
- What do your customers do today when they don't buy anything?
- Which feature do prospects ask about first in a demo?
- What does [competitor] do better than you, and why does your customer not mind?

**Holding the standard.** A founder's edit replaces your draft, but write it to the checks. If an edit drops the rows that are a rival's focus, adds a vague row or keeps a row every player has, say which check it fails and offer a version they can take or leave. The founder decides.

## Research

- **Where to look:** each competitor's homepage, pricing page and product pages (their own claims); country, funding and rounds from press releases or Crunchbase's free pages; revenue only from annual reports, filings or the company's own statements; review sites for what customers compare.
- **Never research the startup itself** as input; public facts that turn up go into "Found along the way" in `mes/startup.md`.
- **Only a page you opened confirms a fact;** a search summary stays UNVERIFIED. A price another company quotes for a competitor is that company's claim: say so.

## How to write

Read `references/writing-rules.md` before anything the founder reads and run its audit silently. Read `references/checks.md` and `references/examples.md` before step 1.

- Plain words; row labels in the customer's words.
- GUESS after every unsourced figure or cell; UNVERIFIED after a fact you didn't open a source for. Marks go in the cell note or on the sources line. Every step carries "GUESS = my prediction, check it. Sources are in the working file." just above its closing question.

## Files

- `mes/competitor-table/working.md`: progress, Waiting, every search and source, corrections, To check.
- `mes/competitor-table/table.md`: the competitors and why, the full table with sources, the check results.
- `mes/startup.md`: the Competitor table section, on approval.
- `mes/page/competitor-table/steps/*.json` and `mes/competitor-table.html`: the page.

No file access: keep everything in the chat and output the section as one markdown block at approval.

## Checks before showing a step

1. Every competitor is a named company doing this job for this kind of customer, within the market's geography; none obviously missing, abroad included.
2. Step 1: the columns fit the market: dedicated products where they exist, workarounds only where no product is built for the job or this customer falls back on them. From step 2 on: every row is a value dimension under a neutral label; "everyone has it" judged across all columns. Every row label passes the label test: the words its what-it-measures sentence needs are in the label.
3. From step 2 on: at least two rows that are the focus of a rival, and several that are your focus.
4. Every cell has a source or a mark; from step 1 on, every competitor has its country and size, or "?".
5. The step ends on its question; the page file is written and rebuilt.

## Rules

1. **A map of who is best for what.** The table shows which customers each alternative is built for, the startup's included.
2. **One step per turn.**
3. **Every cell has a source, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
