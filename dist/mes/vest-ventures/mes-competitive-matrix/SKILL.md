---
name: mes-competitive-matrix
description: Competitive matrix exercise of the Market Engineering Sprint, run after the competitor table. Turns the table's value dimensions into candidate axes, each a product property with two short ends, pairs them, places every column of the table on them, and suggests the pair whose combination the startup is the best at, the niche its category claims. The founder picks the axes and moves any player; the check tests the matrix against the table, category and ICP. Reads mes/startup.md, keeps notes in mes/competitive-matrix/, shows every step on a page, mes/competitive-matrix.html. Use when a founder builds, sharpens or checks their competitive matrix.
---

# Competitive matrix: your corner of the market

The competitor table says who is best for what. The matrix draws it as a map of the market: two axes along which customers want different things, every alternative placed on them, and the startup in the corner whose combination it is the best at.

No end of an axis is better than the other. Each serves a different kind of customer. What makes Salesforce great for enterprises makes it heavy for small companies, and Pipedrive is the other way around. A position is a decision about whom to serve: the properties that make a product right for one customer make it a weaker fit for another.

The map is read from two sides:
- **The product:** its properties already lean it toward a position.
- **The market:** the competitors show which kinds of customers exist. Where each one sits, what its product focuses on, and which customers its features mainly serve is its own product-market fit.

The startup's corner is where it does one thing in a new way for one group of customers, while the other corners are held by players built for other customers. That corner is the slice the category names, and the market the sizing calculates next.

## How this skill divides the work

- **You do the heavy lifting:** the axis options from the table, every placement with its reason, the checks.
- **The founder supplies judgement:** which trade-off they make on purpose, where a player really sits, and the final choice.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 1 Axes | Research and propose candidate axes from the table's value dimensions, each a trade-off with both ends named; suggest which to keep | Picks, adds, renames or reframes axes |
| 2 Matrix | Pair the chosen axes two or three ways, draw each pair with every player placed; suggest one | Picks the pair, moves a player |
| 3 Check | Run the matrix checks; compare with the table, category and ICP | Accepts edits, approves |

**When the founder replies:** apply their choice and edits, show only what changed, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next" or "ok" means your suggestion stands. "Pause" means save and stop.

**Research budgets.** Step 1: at most eight searches or page reads, to find how the market itself frames the trade-offs (how competitors describe who they are for, analyst and review-site categories). Step 2: at most six, only to settle a placement the table doesn't. Step 3: at most four page reads. Failed reads count. Log every search and source in `mes/competitive-matrix/working.md`.

**Saving and resuming.** After each step, update the first line of `working.md`: `Progress: Axes ✓ · next: Matrix`. While a step waits for the founder, keep it word for word under "Waiting".

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Competitor table above all (its columns, its value dimensions, who is best for what), then the Category, the Value proposition, the ICP and the FROM–TO table. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. **Without an approved Competitor table,** ask the founder to run `/mes-competitor-table` first: the matrix is drawn from it. Without a Category, say in one line that the matrix gets sharper once it exists.

**Two-sided marketplace:** one matrix per buyer side, as in the table.

Then open with a few lines: what this builds, that it works from their approved table, and what makes it sharper (which trade-off they make on purpose, and what they would never build). Invite the founder to name any axis they already have in mind: it goes on the list.

## Step 1: Axes

**The players** are the columns of the approved competitor table, groups included, in the same order. Don't add new ones here; a missing player is a change to the table.

**Propose eight to twelve candidate axes,** each a single line from one end to the other. Take them from the table's value dimensions, the "who is best for what" lines, the category's twist, the value proposition, any axis the founder named, and how the market frames itself (how competitors say who they are for, analyst and review-site categories).

Each axis is a **property of the product**, the thing that makes it a better fit for one customer than another. Never the customer itself: "fintech team ↔ bank department" names customers; "light set-up ↔ full integration project" names what makes each fit them.

- **An end can name the concept that groups several features ("Episodic ↔ Continuous") or a single feature,** as long as the axis reads without contradiction; the features go in the bullets as evidence.
- **Both ends in words the market uses, the fewest that say it,** never a phrase you made up or a reference to the persona, one to three each, usually adjectives: "Agentic ↔ Manual", "In-house ↔ Outsourced", "Fixed all-in ↔ Variable", "Generalist ↔ Specialist", "US rules ↔ UK/EU rules". Each end is a position some customers choose; neither is better.
- **One concept,** never a yes/no.
- **Under it, three short bullets:**
  - where the startup sits, and who sits near it;
  - who sits at the other end;
  - why each end fits a different customer: the product property, and the customer it makes the better fit.
- **Where it comes from:** the table row, the line of the category or value proposition, or how competitors describe what they do.
- **Each player's place on the line,** from its cells in the table, so the page can draw it.

**Suggest four to six,** marked "I'd keep" or "I'd drop" with the reason in a few words, so step 2 has enough to pair. Keep the axes on which the startup sits clearly at one end and the players spread along the line. Dropped axes stay on the page.

End with the sharpening block, then: "Which axes go on your matrix? I'd keep [axes]. Add, rename, reframe, or say 'next' to take mine."

## Step 2: Matrix

**Pair the chosen axes two or three ways.** Use only the axes the founder chose. If no pair frames the startup's niche well, say so and propose one or two more axes for the founder to add; never add one yourself here.

**Draw every pair** with the axes oriented so the startup's corner is top right, where readers look for it, and every player placed, from its cells in the table (cite the row), one line each on why it sits there. Positions run from one end to the other; leave room between players that differ.

**Other players can share the startup's quadrant.** The matrix is the founder's framing of the market, and the claim is: the startup is the best at combining these two positions, which makes it the best fit for one niche. Not the best in the market; the best in this framing, for this niche. That is the quality of the opportunity; how many customers sit in the niche is the market size, next.

**Suggest one pair:** the one whose combination the startup is the best at, where that quadrant matches its category, and the players spread across the map. When a close peer shares the quadrant, say what makes the startup the better fit for the niche.

Under the matrix, one sentence on the startup's corner: the two positions it combines best, and the niche that makes it the best fit for; a peer in the same quadrant, if any, and what separates them.

End with the sharpening block, then: "Which pair do you take? I'd take pair [n]. Move a player, swap an axis, or say 'next' to take mine."

## Step 3: the check

Open with one line on what it does: the matrix checks in `references/checks.md`, built from the coaches' comments, and whether the matrix fits the table, the category and the ICP.

Run MX1–MX6 on the matrix. Fix wording and marks directly and say so; a moved player or a changed axis is a proposed edit for the founder to accept. Then compare:
- every placement agrees with the table's cells (a player marked on-premise in the table can't sit at the cloud end);
- the startup's quadrant is the slice the Category names;
- the corner matches the table's "who is best for what" line for the startup.

Show each mismatch with the matrix as what you found and the proposed edit to the matrix. A mismatch with another section (the table, the category) is flagged for the founder, never edited here. Ask: "Accept these edits, or tell me which to keep as they are." Apply only the accepted ones, then show **How to sharpen this matrix** (the guesses that would change it most, at most five, each with one action this week) and ask "Approve your matrix?" Show the matrix as it now stands at the bottom of the step, and write every fix back into `2-matrix.json`.

On approval, write into the Competitive matrix section of `mes/startup.md`: the two axes with both ends and the rows they come from, each player's position in one line, the startup's corner in one sentence (the two positions it combines best, the niche, any peer in the quadrant), the date, the sharpening list and a link to `mes/competitive-matrix/`. Then write the Export step, `4-export.json` (type `export` in `schema.md`): the matrix as an image block, the two axes with both ends, and the startup's corner sentence, word for word as approved; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc. End there.

## The page

The page is `mes/competitive-matrix.html`. The page system sits in a `page` folder: inside this skill's own folder when uploaded on its own (`page/`), otherwise two levels up (`../../page/`). Read its `schema.md` before the first step. At the opening, build it once (`python3 <page folder>/build.py <mes folder> competitive-matrix`) to show START; give its `file://` link, or show it in a preview pane. For each step, write its file in `mes/page/competitive-matrix/steps/` (`1-axes.json`, `2-matrix.json`, `3-check.json`), word for word what the founder reads, and rebuild. With the page, keep the chat short: the axes or pair you suggest, the startup's corner, the first three sharpening questions. Each player has a short name for the chart ("Administrators" for "Other administrators: Sentric, TuneCore…").

## Sharpening

Steps 1 and 2 end with a **Sharpen this** block: one question per GUESS, each asking for a fact only the founder holds and naming what it settles; three up front, the rest under "More to sharpen"; then "Anything else wrong or missing? Tell me in your own words." Then its closing question.

Questions to draw from:
- What do you deliberately do less well than [player], and why does your customer not mind?
- Which customers do you turn away, and who serves them better?
- Where would [player] say it beats you?

**Holding the standard.** A founder's edit replaces your draft, but write it to the checks. If an edit makes an axis read as better against worse, or leaves the other corners empty, say which check it fails and offer a version they can take or leave. The founder decides.

## How to write

Read `references/writing-rules.md` before anything the founder reads and run its audit silently. Read `references/checks.md` and `references/examples.md` before step 1.

- Axis ends in the customer's words; one line per placement.
- GUESS after every placement the table doesn't settle; marks go on the placement's sources line, never in an axis label. NEEDED where only the founder can place their own product (their price, their set-up time) and no source says: ask for it in a sharpener; the page shows "Needed from you". Name the founder's own material by where it lives (your competitor table, row "Built for"; your value proposition), with no year. Every step carries "GUESS = my prediction, check it. Sources are in the working file." just above its closing question.

## Files

- `mes/competitive-matrix/working.md`: progress, Waiting, every search and source, corrections, To check.
- `mes/competitive-matrix/matrix.md`: the axis options with their rows, every placement with its reason, the check results.
- `mes/startup.md`: the Competitive matrix section, on approval.
- `mes/page/competitive-matrix/steps/*.json` and `mes/competitive-matrix.html`: the page.

No file access: keep everything in the chat and output the section as one markdown block at approval.

## Checks before showing a step

1. The players are the table's columns, none added.
2. Every axis is a product property, both ends in one to three words, one concept, with its three bullets and where it comes from.
3. Every placement cites the table's cell or is marked.
4. The suggested pair uses only chosen axes, and says the niche the startup is the best fit for.
5. The step ends on its question; the page file is written and rebuilt.

## Rules

1. **A map of choices.** Every end of every axis serves some customer; the startup is the best at combining its two positions, for its niche.
2. **One step per turn.**
3. **Every placement has a source in the table, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
