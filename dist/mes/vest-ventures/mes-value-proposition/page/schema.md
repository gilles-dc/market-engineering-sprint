# The page: one JSON file per step

The founder follows the exercise on a page, `mes/icp.html`, built from one JSON file per step. Write a step's file when you show that step, and write it again when the founder's reply changes it. Then build the page:

`python3 <this folder>/build.py <path to the founder's mes folder>`

- Step files go in `mes/page/steps/`: `0-start.json`, `1-target.json`, `2-who.json`, `3-what.json`, `4-why.json`, `5-how.json`, `6-where.json`, `7-full.json`.
- `mes/page/meta.json` holds the startup's name and, once picked, the target: `{"startup": "<startup name>", "target": {"letter": "<letter>", "text": "<the chosen candidate in one line, as on the slide>"}}`. `/mes:onboarding` writes the name; `/mes:icp` adds the target.
- Every text value is exactly what the founder reads for that step: same words, same marks. Marks stay inline: `(GUESS)`, `(UNVERIFIED)`, and `(NEEDED)` for a number only the founder can give (the page shows it as "Needed from you").
- Valid JSON, UTF-8. The build stops and names the file if one is not valid.
- With no step files yet, the build writes the get-started page.
- Choices are clickable on the latest step (unless `decided`): keep/drop items (`suggest`), one pick among versions, grid terms, axis pairs, the focus row or ICP candidates, and accept/keep for check edits. Competitor table cells are edit boxes: an edit comes back as "Change <row> for <column> from X to Y". The founder's clicks build a reply at the bottom of the page to copy into the chat; a reply such as "Drop 4 X. Bring back 9 Y." or "Take version 3." means exactly that. Answered steps stay open to change: there the reply starts "Back to <step>:" (for example "Back to From: Drop 3 X."), and the page tells the founder to start a typed change the same way.

## Shared: the sharpening block

Every step file has a `sharpen` object, the block that ends the step:

```json
"sharpen": {
  "title": "Sharpen this slide",
  "lead": "Your answers replace my guesses.",
  "items": [ {"q": "<specific question>", "settles": "<the line it settles, with its GUESS mark; join two lines with ' · '>"} ],
  "other": "Anything else wrong or missing? Tell me in your own words.",
  "next": "Say \"next\" to keep the slide as it is."
}
```

`items` holds ALL the questions in order; the page shows the first three and folds the rest away.

## 0-start.json

```json
{
  "type": "start",
  "eyebrow": "Market Engineering Sprint · Onboarding",
  "title": "Your master document is written",
  "sub": "Every exercise in the sprint reads it and writes its result back into it.",
  "read": "<one sentence: which website pages and how many deck slides were read>",
  "fields": [ ["Problem", "<text with source>"], ["Product", "…"], ["Business model and price", "…"], ["Region", "…"], ["Competitors", "…"], ["How you find customers", "…"], ["Stage", "…"], ["Customers named", "…"] ],
  "differ": "<where the deck and the website differ, one or two sentences; empty string if nothing>",
  "sharpen": {"title": "Next: ICP", "lead": "Run /mes:icp", "group": "Still open · skipping is fine", "items": [ {"q": "<what would fill the open field>", "settles": "<Field: Not stated. …>"} ], "other": "", "next": ""}
}
```

A field the material doesn't answer reads "Not stated." (or ends with "Not stated.").

## 1-target.json

```json
{
  "type": "target",
  "mode": "B2B",
  "question": "Which one do we build the ICP for?",
  "questionSub": "Pick a letter, or correct one.",
  "gap": ["<sentence: who pays today>", "<sentence: who the deck is built for>"],
  "traction": {"letter": "<letter>", "name": "<candidate name>", "text": "<what you said about the traction front-runner>"},
  "strategy": {"letter": "<letter>", "name": "<candidate name>", "text": "<what you said about the strategy front-runner>"},
  "take": ["<opening words of your pick, e.g. I would take C>", "<the rest of that sentence, starting with a space or a colon>"],
  "note": ["<bold lead of any extra note, e.g. D sits between:>", "<the rest>"],   (optional: leave it out when there is no extra note)
  "pick": "<letter you recommend>",
  "groups": [
    {"name": "In your deck's go-to-market", "small": false, "cards": [ CARD, … ]},
    {"name": "On your website and in the market sizing", "small": false, "cards": [ … ]},
    {"name": "Paying today, outside the deck's strategy", "small": true, "cards": [ … ]},
    {"name": "Not in your material", "small": true, "cards": [ … ]}
  ],
  "leftOut": "<the line about customers or partners you could not place; empty string if none>",
  "foot": "GUESS = my prediction, check it. Sources are in the working file.",
  "sharpen": {"title": "Which one do we build the ICP for?", "lead": "Pick a letter, or correct one.", "group": "Sharpen my pick · your answers replace my guesses", "total": <number of guesses that would change your recommendation>, "items": [ … ], "other": "Anything else wrong or missing? Tell me in your own words.", "next": ""}
}
```

CARD:

```json
{"l": "A", "short": "<name for the map, 28 characters at most>", "x": 0, "y": 3.7,
 "title": "<the kind of company>", "prod": "<product>", "meta": "<size (GUESS) · what they use it for · buyer …>",
 "tag": ["none | pay | mine", "<None yet | 1 paying | Most logos | My pick | My addition>"],
 "traction": "<Traction cell>", "strategy": "<Strategy cell>", "pro": "<For cell>", "con": "<Against cell>", "hollow": false}
```

- `x` places the candidate on the traction axis: 0 = none yet, 1 = partners or pipeline only, 2 = one paying customer, 3 = several paying customers.
- `y` places it on the strategy axis: 0.1 = not in the material (your own addition), 1 = paying but outside the deck's strategy, 2.5 = named only on the website or in the market sizing, 3.1 = named in the deck's go-to-market, 3.7 = first in the deck's go-to-market.
- Shift a point by up to 0.3 when two candidates would land on the same spot.
- Use the groups that have candidates, in this order, and leave out an empty one. A group name may be reworded to fit the material.
- `hollow` is true for a candidate that is your own addition. The recommended candidate's tag is `["mine", "My pick"]`.

## 2-who.json … 6-where.json

```json
{
  "type": "dimension",
  "eyebrow": "B2B mode · 1 The WHO",
  "title": "Firmographics & structure",
  "closing": "<the slide's closing line; empty string for WHY>",
  "boxes": [ {"label": "Company profile", "bullets": ["<bullet with its marks>", "1. <a ranked item starts with its number>"]} ],
  "sharpen": { … },
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

Box labels in sentence case ("Company profile", "The buying trigger", "What content do they consume?"). Eyebrows: "B2B mode · 1 The WHO", "· 2 The WHAT", "· 3 The WHY", "· 4 The HOW", "· 5 The WHERE". Titles are the slide subtitles ("Firmographics & structure", "Context & existing stack", "Pain, value & budget", "Decision logic", "Behavioral signals").

## 7-full.json

```json
{
  "type": "full",
  "eyebrow": "B2B mode · Full ICP",
  "title": "<product name>",
  "lines": [ {"label": "1 WHO", "text": "fragment · fragment · …"}, {"label": "2 WHAT", "text": "…"}, {"label": "3 WHY", "text": "…"}, {"label": "4 HOW", "text": "…"}, {"label": "5 WHERE", "text": "…"} ],
  "sharpenList": [ {"guess": "<the GUESS point>", "action": "<the one action for this week>"} ],
  "sharpen": {"title": "Your ICP is approved", "lead": "Bring back answers to the sharpening list at any time and I update the slides.", "items": [], "other": "", "next": ""},
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

# Other exercises: one page each

Each exercise after the ICP has its own page and its own step folder:

| Exercise | Step files in | Build | Page |
|---|---|---|---|
| FROM–TO | `mes/page/from-to/steps/` (`1-from.json`, `2-to.json`, `3-focus.json`, `4-final.json`, `5-check.json`) | `python3 build.py <mes> from-to` | `mes/from-to.html` |
| Value proposition | `mes/page/value-proposition/steps/` (`0-draft.json` only if the founder brought a draft, `1-value.json`, `2-mechanism.json`, `3-statement.json`, `4-check.json`) | `python3 build.py <mes> value-proposition` | `mes/value-proposition.html` |
| Why now | `mes/page/why-now/steps/` (`1-drivers.json`, `2-check.json`) | `python3 build.py <mes> why-now` | `mes/why-now.html` |
| Category | `mes/page/category-definition/steps/` (`1-category.json`, `2-check.json`) | `python3 build.py <mes> category-definition` | `mes/category-definition.html` |
| Competitive matrix | `mes/page/competitive-matrix/steps/` (`1-axes.json`, `2-matrix.json`, `3-check.json`) | `python3 build.py <mes> competitive-matrix` | `mes/competitive-matrix.html` |
| Competitor table | `mes/page/competitor-table/steps/` (`1-competitors.json`, `2-rows.json`, `3-table.json`, `4-slide.json`, `5-check.json`) | `python3 build.py <mes> competitor-table` | `mes/competitor-table.html` |
| USP | `mes/page/usp/steps/` (`1-statement.json`, `2-check.json`) | `python3 build.py <mes> usp` | `mes/usp.html` |
| Problem | `mes/page/problem/steps/` (`0-draft.json` only if the founder brought a draft, `1-what.json`, `2-why.json`, `3-statement.json`, `4-check.json`) | `python3 build.py <mes> problem` | `mes/problem.html` |

They share `meta.json` (the startup's name and the ICP target) and the sharpening block above. Steps that are boxes of bullets (Problem's WHAT and WHY) use the `dimension` type; the others use the types below. Every text value is word for word what the founder reads, marks inline.

## fromto (FROM–TO steps 1–4)

```json
{
  "type": "fromto",
  "eyebrow": "FROM–TO · 1 FROM",
  "title": "Your customer's world today",
  "sub": "<one line>",
  "showTo": false,
  "rows": [ {"from": "<the problem, quantified, with marks>", "alt": "<the bad alternative they resort to>", "to": "<the resolution, same unit>", "kind": "<absolute | multiplier | percentage | range | rate | ratio | average + %>", "tag": "<Relieves a pain | Creates a gain>"} ],
  "focus": [3],
  "takeLabel": "My pick",
  "take": ["<bold opening, e.g. Row 3 leads:>", "<the rest of the sentence>"],
  "sharpen": { … },
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

- Step 1 (FROM): `showTo` false; leave `to`, `kind`, `tag` out; no `focus`, no `take`.
- Step 2 (TO): `showTo` true; every row filled.
- Step 3 (Focus): `showTo` true; `focus` holds the recommended row number(s), counted from 1; `take` says why in one sentence. Its `sharpen` title is the question: "Which row leads your story?"
- Step 4 (Final): `showTo` true; `rows` holds every row in its final wording, each with `n` (its number in the table), `from`, `to`, `alt`, `fromSrc` / `toSrc` (the sources line shown under each cell: sources, cases, years, separated by " · "), `suggest` (`"keep"` or `"drop"`), `why` (the reason, about the problem itself, a few words) and `origin` (where the row came from: "your deck, slide 4", "your website", "your ICP", "research"). Rows stay in table order. `decided`: false while it is your suggestion (the page says "I'd keep" / "I'd drop"), true once the founder has chosen (then `suggest` holds their choice and the page says "Kept" / "Left out"). `takeLabel` "My suggestion"; `take` says which rows you would keep and why. Once `decided` is true, `takeLabel` becomes "Your choice" and `take` names the rows kept. (`left` / `leftTitle`, a separate list of rows left out, is an older form: don't use it.) Its `sharpen` title is the question: "Which rows go in your final table?"

## statement (Problem step 0 and step 3)

```json
{
  "type": "statement",
  "eyebrow": "Problem · 3 Statement",
  "title": "Your problem statement",
  "sub": "<one line>",
  "draft": {"label": "Your draft", "text": "<the founder's draft, as written>"},
  "parts": [ {"label": "<box label>", "bullets": ["…"]} ],
  "partsTitle": "<section name for the boxes, e.g. The logic chain>",
  "versions": [ {"label": "<e.g. Leads with the cost>", "text": "<the statement>"} ],
  "pick": 2,
  "receipts": ["<number or claim>: <source, year>"],
  "take": ["<bold opening, e.g. I would take version 2:>", "<why, in one line>"],
  "checks": [ {"check": "<the check in a few words, e.g. Quantified at the customer's unit>", "status": "pass | fixed | open", "note": "<what holds, what changed, or what would settle it>"} ],
  "checksTitle": "<e.g. Checks on version 2>",
  "sharpen": { … },
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

- Step 0 (your draft): `draft` and `checks`; no `versions`.
- Step 3: `parts` (the logic chain, four bullets), `versions` (five), `pick`, `take`, `receipts` (one line per number or claim in your pick: "$5.56M average breach cost: IBM Cost of a Data Breach, 2025"), `checks`. Leave out what a step doesn't use.

## crosscheck (FROM–TO step 5, Problem step 4)

```json
{
  "type": "crosscheck",
  "eyebrow": "Problem · 4 Check",
  "title": "Does it hold up against your FROM–TO table?",
  "sub": "<one line>",
  "compared": "<one sentence: what was compared with what>",
  "items": [ {"finding": "<what doesn't match>", "edit": "<the proposed edit, word for word>", "side": "Edit the statement | Edit the table"} ],
  "itemsTitle": "Where they don't match",
  "holds": [ {"check": "<what holds>", "note": "<one line>"} ],
  "sharpen": {"title": "Accept these edits?", "lead": "Tell me which to keep as they are.", "items": [ … ], "other": "Anything else wrong or missing? Tell me in your own words.", "next": "Say \"accept\" to apply all edits."},
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

`holds` items may carry `"status": "pass | fixed | open"` (default pass): use `fixed` for what the table or statement checks changed, so applied fixes never show as proposals under `items`. After the checks, show the result: on FROM–TO's check, `rows` (only the rows on the slide, same shape as the Final step, without `suggest`) and `focus` for the table after the checks; on Problem's check, `statement`: `{"text": "<the statement after the checks>", "receipts": ["…"]}`.

Without the other deliverable, there is nothing to accept: the sharpening block's title is "Approve the table?" (or "Approve the statement?") and its `next` is "Say \"approve\" to save it.". The check step lists the results under `holds` (and failures under `items`, with `side` left out), and the sharpening block carries "How to sharpen" as its items.

## START (every exercise except the ICP for now)

The first tab of each exercise page is START: a one-screen explainer of the exercise. Its content is fixed per exercise and lives in `page/intros/<exercise>.json`; `build.py` adds it in front of the founder's steps, and builds a START-only page before the first step file exists. Skills never write it. Fields: `title`, `sub`, `inputs` / `outputs` (`[{"label", "note"}]`), `steps` (`[{"name", "line", "optional"}]`), `example` (`{"label", "cap", "text"}` or `"lines": [...]`), `roles` (`{"me": [...], "you": [...]}`), `legend`, `sharpen` (the dock: "Ready to start?").

## The logic chain (Problem step 2)

The WHY step is a `dimension` step with three boxes plus `chain`: the logic chain as a list of four lines, shown as a numbered list under the boxes (`"chain": ["They do X today", "It costs them Y", "Better options exist: …", "What blocks them: …"]`). Never put it in a box.

## drivers (Why now step 1)

```json
{
  "type": "drivers",
  "eyebrow": "Why now · 1 Drivers",
  "title": "What is changing for your customer",
  "sub": "<one line>",
  "drivers": [ {"n": 1, "kind": "Regulation | Market behaviour | Technology | Environment | Distribution", "effect": "Makes it urgent | Makes it solvable", "lasts": "Lasting | Could reverse", "claim": "<the change and what it does to the problem>", "src": "<sources, separated by ' · ', with marks>", "suggest": "keep | drop", "why": "<reason>", "origin": "<found in>"} ],
  "sharpen": { … },
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

- Step 1: every driver in its final wording (`claim` under 30 words, no marks inside; no `detail`), with `src`, `kind`, `effect`, `suggest` ("keep" or "drop"), `why` and `origin`; `decided` false, then true once the founder has chosen. `lines`: `[{"label": "Why not before", "text": "<one sentence, no marks>", "evidence": ["<blocker, driver number, source and marks>", "…"]}, {"label": "In a year", "text": "<the net direction>", "evidence": ["<forecast, driver number, source and marks>", "…"]}]`, built only on drivers marked keep; each source appears once, on its bullet. `takeLabel` "My suggestion" (then "Your choice"), `take` names the drivers. The `sharpen` block holds the sharpening questions; its title is the closing question.
- Step 2 uses `crosscheck`, with `drivers` (the kept drivers: `n`, `claim`, `src`) and `lines` (same shape as step 1) to show the why-now after the checks. Fixes made at step 2 are written back into `1-drivers.json` too.

## grid (Category step 1)

```json
{
  "type": "grid",
  "eyebrow": "Category · 1 Category",
  "title": "<one line>",
  "sub": "<one line>",
  "frame": {"statusQuo": "<the category the buyer knows>", "twist": "<the one innovation>", "category": "<the suggested term>", "incumbent": "<the category king>", "src": "<where each came from, with marks>"},
  "rows": [ {"label": "<the slicing angle>", "terms": [ {"term": "<2 words>", "vol": "<monthly searches, tool, country: only once the founder pasted them>", "note": "<who uses it · search demand, with marks>"}, {"term": "<3 words>", "note": "…"}, {"term": "<4 words>", "note": "…"} ]} ],
  "keywords": ["<every term in the grid, one per item>"],
  "keywordsLead": "<one line: paste these into Keyword Planner or Semrush for your target country, and send me the monthly searches>",
  "pick": {"row": 1, "words": 4},
  "read": "<one line on what search demand shows here>",
  "takeLabel": "My suggestion", "take": ["<term>", "<why, one line>"],
  "sharpen": { … },
  "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```

- The page shows status quo and twist above the grid, and the result (status quo, new category, incumbent) below it: the category is the outcome of the slicing. `decided` true once the founder has chosen.
- `pick` marks the suggested cell (row counted from 1, words 2, 3 or 4); once the founder chooses, it marks their choice and `takeLabel` becomes "Your choice". `frame.category` always holds the current term.
- Step 2 uses `crosscheck`, with `statement` (`{"label": "Your category after the checks", "text": "<term> · <status quo> → <term>, next to <incumbent>"}`). Fixes made at step 2 are written back into `1-category.json` too.

## Competitor table steps

- **Step 1 (Competitors)** uses the `drivers` type: one item per competitor, `claim` as `**Name:** what it is and for whom` (the page shows the name as the row's heading and the rest underneath); `kind` ("Start-up | Incumbent | General tool | What they do today"; the last two only where no product is built for the job yet, or the customer falls back on it), `src`, `suggest` ("keep" for a pick, "drop" for the rest, which stay listed), `why` (picks only), `origin`; `keepLabel` "My pick", `dropLabel` "Also in the market", `keepDone` "In the table", `dropDone` "Also in the market"; picks numbered first; with `dropLabel` set, the rest render at full strength, without strike-through, and the toggle reads "In the table / Not in the table"; `listTitle` "Who your customer could choose instead"; `decided` once the founder has chosen.
- **Step 2 (Rows)** uses the `drivers` type: one item per candidate row, `claim` the row label exactly as it will stand in the table (two to five words), `detail` what it measures in a plain sentence; `kind` ("Your focus | Focus of [rival, named] | Everyone has it"), `src`, `suggest`, `why`, `origin`; `listTitle` "What your customer could compare on"; `decided` once chosen.
- **Step 3 (Table)** uses `ctable`: `cols` (the startup first), `me` (its column index, 0), `rows` (`{"label", "why": "<where the row comes from>", "kind": "feature | fact", "cells": [ {"v": "<value or ✓ ~ – ?>", "note": "<source or mark>"} ]}`), `legend`, `positioning` (`[{"name": "<column>", "line": "<best for …>", "me": false}]`, one per column, the startup last with what it gives up and its niche), `src`, `sharpen`, `foot`.
- **Column facts:** from step 3 on, `facts` holds one short line per column, in the order of `cols`: country · funding raised (last round, date) · revenue if known; the page shows it under the column name.
- **Step 1 facts:** each pick's country and size line goes in its `detail`. An "Also in the market" entry has no `detail`; a group entry's `claim` reads `**Kind, region:** Name, Name, Name`.
- **Step 4 (Slide)** uses the `drivers` type: one item per table row, `claim` the row label, `suggest` "keep" (on the slide) or "drop" (working file only), `why` the reason in a few words; `listTitle` "Which rows go on your slide"; plus `table` (`{"label": "Your slide, as I'd put it", "cols", "facts", "me", "rows"}`, only the rows marked keep); `sharpen` with empty `items` and the closing question as `next`; `decided` true once the founder has chosen.
- **Step 5** uses `crosscheck` (holds, items, sharpen) plus `table` (`{"label": "Your table after the checks", "cols", "me", "rows", "positioning"}`, same shape as step 3) to show the table as it now stands; fixes also go back into `3-table.json`.

## Competitive matrix steps

- **Step 1 (Axes)** uses `axes`:

```json
{
  "type": "axes",
  "eyebrow": "Competitive matrix · 1 Axes",
  "title": "<one line>",
  "listTitle": "Axes your matrix could use",
  "axes": [ {"n": 1, "low": "<one to three words>", "high": "<one to three words>",
             "players": [ {"short": "<chart name>", "pos": -0.8, "me": false} ],
             "bullets": ["<where the startup sits, who sits near it>", "<who sits at the other end>", "<why each end fits a different customer>"],
             "src": "<table row or line it comes from>", "suggest": "keep | drop", "why": "<reason, a few words>"} ],
  "takeLabel": "My suggestion", "take": ["<axes kept>", "<why>"],
  "sharpen": { … }, "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```
  `pos` runs from -1 (the `low` end) to 1 (the `high` end); the page draws each axis as a line with every player on it. `decided` true once chosen.
- **Step 2 (Matrix)** uses `matrix`:

```json
{
  "type": "matrix",
  "eyebrow": "Competitive matrix · 1 Matrix",
  "title": "<one line>",
  "options": [ {"n": 1, "x": {"low": "<left end>", "high": "<right end>", "from": "<table row>"}, "y": {"low": "<bottom end>", "high": "<top end>", "from": "<table row>"}, "why": "<the trade-off, one line>", "suggest": "pick | ", "players": [ {"name", "short", "x", "y", "me"} ], "read": "<the startup's corner on this pair>"} ],
  "x": {"low": "…", "high": "…"}, "y": {"low": "…", "high": "…"},
  "players": [ {"name": "<table column>", "x": -1.0, "y": 1.0, "me": false, "place": "<why it sits there>", "src": "<table row and cell, with marks>"} ],
  "read": "<the startup's corner in one sentence>",
  "takeLabel": "My suggestion", "take": ["<pair n>", "<why>"],
  "sharpen": { … }, "foot": "GUESS = my prediction, check it. Sources are in the working file."
}
```
  `x` and `y` run from -1 (low end) to 1 (high end); `me: true` marks the startup; `short` is the name drawn on the chart when the column name is long. Each option carries its own `players`, drawn as a small matrix in its card; the top-level `x`, `y`, `players` are the suggested pair, drawn large. `decided` true once chosen.
- **Step 3** uses `crosscheck` (holds, items, sharpen) plus `matrix` (`{"label": "Your matrix after the checks", "x", "y", "players", "read"}`) to show the matrix as it now stands; fixes also go back into `2-matrix.json`.

## Value proposition steps

Same types as Problem: steps 1 (VALUE) and 2 (MECHANISM) are `dimension` steps, step 2 with `chain` (the anatomy: six lines, each starting with its name in bold, "**Name:** …", "**What it is:** …", "**What it does for the buyer:** …", "**The return:** …", "**The mechanism:** …", "**Why it beats the alternatives:** …") and `chainTitle` "The anatomy"; steps 0 and 3 are `statement` steps (step 3: `partsTitle` "The anatomy" and `parts` as six one-bullet boxes labelled with those six names, so the page draws them as a numbered list; `versions` (five), `pick`, `take`, `receipts`, `checks`); step 4 is `crosscheck`, with `statement` (`{"label": "Your value proposition after the checks", "text": "…", "receipts": ["…"]}`). Eyebrows: "Value proposition · 1 VALUE", "· 2 MECHANISM", "· 3 Statement", "· 4 Check".

## USP steps

- **Step 1 (Statement)** uses `statement`: `partsTitle` "The reading from your competitor work", `parts` five boxes of one bullet each, in this order: Category, For whom, Where you stand out, Against whom, Outcome (the page draws them as one numbered list; a bullet can run to two sentences and ends with where it comes from); `versions` (three), `pick`, `receipts`, `take`, `checksTitle` "Checks on version N", `checks` (U1–U8).
- **Step 2 (Check)** uses `crosscheck`: `compared`, `items` (side "Edit the USP | Edit the table | Edit the matrix"), `holds`, and `statement` (`{"text": "<the USP after the checks>", "receipts": ["…"]}`).

## Market size steps

| Market size | `mes/page/market-sizing/steps/` (`1-numbers.json`, `2-market.json`, `3-top-down.json`, `4-bottom-up.json`, `5-compare.json`, `6-your-som.json`, `7-check.json`, `8-export.json`) | `python3 build.py <mes> market-sizing` | `mes/market-sizing.html` |

Steps 1–6 use the `sizing` type: every number the result rests on is a lever the founder can change on the page.

```json
{
  "type": "sizing",
  "eyebrow": "Market size · Step 2 of 7",
  "title": "<the step's result in one line>",
  "sub": "<optional>",
  "blocks": [
    {"heading": "<section>"},
    {"group": "yours | proposals | benchmarks"},
    {"text": "<plain sentences; **bold**, [links](https://…)>"},
    {"table": {"cols": ["<col>", "…"], "rows": [["<cell>", "…"]], "total": [<row index of a total row>], "caption": "<optional>"}},
    {"levers": [ {"name": "<assumption, plain words>", "detail": "<optional: what it means>", "value": "<value with unit and year>", "from": "you | youest | deck | default | research | estimate | open", "src": "<source, linked, with date>", "lever": true} ]},
    {"formula": {"line": "<what one customer pays a year = input × input>", "note": "<one or two sentences: what it does to the result>"}},
    {"choice": {"group": "<line | region | …>", "label": "<optional>", "options": [ {"tag": "<Narrower | Middle | Wider, optional>", "name": "<the option in a few words>", "value": "<€14.4bn>", "sub": "<2027, worldwide>", "size": <number for the bar>, "points": ["<what it covers>", "<what it leaves out>"], "pick": true} ]}},
    {"points": {"label": "<optional>", "items": ["<**Lead words:** one fact>", "…"]}},
    {"bars": {"label": "<optional>", "items": [ {"name": "<row>", "detail": "<one line, optional>", "edit": "<a value the founder can change in place, optional>", "open": true, "ph": "<placeholder for an open box, e.g. year>", "editName": "<lever name in the reply, optional>", "src": "<where the value comes from, linked, optional>", "value": "<€ result>", "sub": "<small line under the value, optional>", "size": <number for the bar>, "mark": true, "badge": "<short label, optional>", "total": true} ], "note": "<optional>"}},
    {"adds": {"label": "<optional>", "year": true, "options": [ {"name": "<United States>", "value": "<+€2.2bn SAM>", "sub": "<+€6.1m room>", "detail": "<one line: why it fits>"} ], "note": "<optional>"}},
    {"sources": {"label": "<optional>", "items": [ {"name": "<publisher, report>", "url": "<https://…>", "value": "<€14.4bn>", "size": <number for the bar>, "region": "<World>", "year": "<Jun 2025>", "growth": "<16.4% a year>", "def": "<what it measures, one line>", "used": true} ], "note": "<optional>"}},
    {"check": {"text": "<the check on the founder's count, one or two sentences ending on its question>"}},
    {"range": {"now": "<€3.9m>", "nowValue": 3.9, "nowLabel": "<Your SOM now>", "items": [ {"name": "<# processes per bank>", "detail": "<now: 1>", "low": {"label": "<At 1>", "value": "<€2.6m>", "v": 2.6}, "high": {"label": "<At 2>", "value": "<€7.8m>", "v": 7.8}} ], "note": "<optional>"}},
    {"note": "<small grey line>"}
  ],
  "src": "<optional sources line>",
  "sharpen": { ... }
}
```

- `group` (step 1) opens a panel, and every block after it sits inside that panel until the next `group` or `heading`. The three kinds each have their own look, title and one line on what to do there: `yours` ("Only you have these", with a count of the lines still open), `proposals` ("My proposals, for you to correct") and `benchmarks` ("Benchmarks").
- `formula` draws a highlighted box with the formula as an equation: the part before "=" is the result, every term becomes its own tile, and the operators (= × + ÷ −, each with a space on both sides) sit between them. `check` draws the same box around one or two sentences. Both take an optional `label`.
- `choice` draws one card per option, side by side (one column on phones), each with its size as a bar and a Choose button; the option with `"pick": true` is marked Suggested and chosen. Clicking a card adds "Take <tag>: <name> (<value>)" to the reply. Every option carries a value and a size, so the founder compares like with like. An option that needs a number from the founder once chosen takes `ask` (the question) and `ph` (a placeholder): choosing it opens a box under the question, and the number goes into the reply.
- `points` draws a short bulleted list. Use it for every explanation: one fact per bullet, the lead words in bold. A paragraph of more than two sentences belongs in points.
- `bars` draws one row per item: its name, an optional value the founder clicks to change (a share, a year), a bar for its size and the result on the right. Every editable value carries its source on its own row (`src`), so the founder never scrolls to learn where a number comes from. `open: true` shows an empty box the founder fills, with the question on top of it (`ask`; for `"ph": "year"` it reads "Year you start selling here"). `mark` highlights the row that matters (the limit that sets the SOM); `total` draws a heavier line above a total row. Use it for a funnel (TAM, each cut, SAM), a value per market, or limits side by side.
- `range` draws how far each assumption moves the result: one row per assumption, a bar from its low to its high around a line for the result now, the low and high values written under it. Rows in order of how much they move it. Use it for the ranking in step 6.
- A lever with `"set": "step 1"` came from an earlier step: it stays editable and shows "Set in step 1 · a change here changes it everywhere".
- `adds` draws dashed cards for things the founder can add (a market, a customer type), each with what it adds. Clicking Add marks it and puts "Add <name>" in the reply; with `"year": true` an added card shows a box for the year it opens.
- `sources` draws one row per source with its value as a bar, the one the result rests on marked Used. Where sources differ, follow it with `points` saying where they agree and where they part.
- A lever with `"lever": true` shows its value in a dashed box the founder clicks to change in place; an open line shows an empty box. A lever with `"lever": false` shows without a box (an output of the model, not an input).
- The founder types a new value in a lever's box; the reply reads "Change <name> from <value> to <new value>".
- An **open** line (`"from": "open"`, tag "Needed from you") is one only the founder can fill and hasn't yet: `value` is `"Open"`, `detail` says what it is needed for, and `src` holds a reference where a published one exists (a competitor's price, named). Its reply reads "Set <name> to <value>".
- Step 6 uses `crosscheck` plus, in a `sizing`-style `blocks` list under `ranking`, the assumptions ranked by how much they move the SOM.

## export (every exercise, on approval)

On approval, write one more step file, `<next number>-export.json` (ICP: `8-export.json`; Category: `3-export.json`; Competitive matrix: `4-export.json`), and rebuild. The page adds an **Export** tab: the approved deliverable on a white sheet, with a button that copies it formatted for a Google Doc and one that copies plain text. It holds only the deliverable as it goes into the startup's document: no sharpening, no working notes.

```json
{
  "type": "export",
  "eyebrow": "<Exercise> · Export",
  "title": "Your <deliverable>, ready for your Google Doc",
  "sub": "Copy it into the <Exercise> section of your document.",
  "blocks": [
    {"heading": "<section heading>"},
    {"text": "<paragraphs; **bold**, [link](https://…) and footnote numbers ^1^ allowed; blank line between paragraphs>"},
    {"list": ["<item>", "<item>"]},
    {"table": {"cols": ["<col>", "<col>"], "facts": ["<optional small line under each column name>"], "rows": [["<cell>", "<cell>"]]}},
    {"matrix": {"x": {"low", "high"}, "y": {"low", "high"}, "players": [ {"name", "short", "x", "y", "me"} ], "file": "<startup>-competitive-matrix", "caption": "<one line>"}},
    {"circles": {"items": [ {"name": "TAM | SAM | SOM", "value": "<€ value>", "year": "<year>", "route": "Top-down: from published market sizes | Bottom-up: from your customers", "who": "<who is in it, at most fifteen words>"} ], "som": "SOM <€> in <year> = <customers> × <revenue per customer> a year", "file": "<startup>-market-size", "caption": "<one line>"}},
    {"sources": [ {"t": "<publisher, title, date>", "url": "https://…"} ], "sourcesTitle": "Sources"},
    {"note": "<small grey line>"}
  ]
}
```

- **No marks.** The export carries no GUESS or UNVERIFIED marks: they belong to the working page, where they drive the sharpening.
- **Sources as footnotes.** Put `^1^` (or `^1,3^`) after the claim in the text or cell, and list the sources in a `sources` block in the same order, each linked to its page from the working file. Only sources: a claim without one gets no number.
- A block can combine `heading` with `text`, `list`, `table` or `sources`. The `matrix` block draws the chart with a button to download it as an image to paste into the doc. The `circles` block (Market size) does the same with three nested circles; the copied text carries the same numbers as a list.
