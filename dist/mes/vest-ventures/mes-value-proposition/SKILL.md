---
name: mes-value-proposition
description: Value proposition exercise of the Market Engineering Sprint (Day 2). Builds the investor-grade value proposition statement in the method's anatomy, THE VALUE (what gets better for the ICP, the delta, quantified) and THE MECHANISM (how the product achieves it, plainly), from the TO column of the FROM–TO table and the problem statement. Starts from the founder's own draft if they have one. Checks the statement against the problem statement and the FROM–TO table. Reads mes/startup.md, keeps notes in mes/value-proposition/, shows every step on a page, mes/value-proposition.html. Use when a founder writes, sharpens or checks their value proposition statement during the sprint.
---

# Value proposition: what gets better, and how?

A strong value proposition statement has two parts:
- **THE VALUE:** what gets better for this customer: the outcome, the delta, quantified.
- **THE MECHANISM:** how the product achieves it: what it does, how it works, what it replaces.

The value earns attention. The mechanism earns belief. It is the problem statement's answer: the same customer, the same problem, now solved. No marketing poetry, no feature lists: the logic of the value, plainly stated.

**The anatomy.** Six lines carry both parts, in this order:
1. **Name:** the product's name.
2. **What it is:** its product type, a noun a stranger can picture: a digital agronomist, clinic management software, a climate-controlled dog house.
3. **What it does for the buyer:** the outcome, in the buyer's words.
4. **The return:** what the buyer gains, as a multiple, a payback time or a share of the problem's number ("pays for itself within a year", "returns seven times its price"), so it holds in every market the startup sells to. The product's price set against the alternative's price is no return: say what the buyer gets for the money. When the founder has no figure for the gain yet, write the line around [X] and mark it NEEDED.
5. **The mechanism:** the concrete action the product performs, a scene a stranger can picture ("tracks each field's growth and the local weather, and messages the farmer on WhatsApp when it's time to act").
6. **Why it beats the alternatives:** the product's own edge over what the customer uses today, stated as what the product does or is ("built for this one job, it costs a quarter of a humanoid robot", "every chain that joins appears in one app people already use"). Say why the product wins; never that the alternative is bad.

The founder confirms the anatomy before any sentence is written. The statement then translates it, one line per sentence or clause.

## How this skill divides the work

- **You do the heavy lifting:** the value and its numbers, the mechanism in plain words, the drafts, the checks.
- **The founder supplies facts and judgement:** their own results (what customers save, how fast it works, what pilots showed), how the product works, and the final say on every line.
- **Bring the receipts.** Every number needs a source the founder can open. Numbers about the product's own performance come from the founder: draft your best estimate, mark it GUESS, and ask for theirs.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 0 Your draft (only if they bring one) | Run the checks on it, show what holds and what to fix | Reads, then moves on |
| 1 VALUE | Draft who it is for, what gets better, by how much, and the proof | Sharpens, corrects or moves on |
| 2 MECHANISM | Draft what the product does, why it beats the alternatives, and what it replaces; then the anatomy, six lines | Confirms or corrects each line of the anatomy |
| 3 Statement | Translate the confirmed anatomy into five versions, recommend one, run the checks on it | Picks, edits, approves |
| 4 Check | Compare the statement with the problem statement and the FROM–TO table, propose edits; how to sharpen | Accepts or rejects each edit, approves |

**When the founder replies to a step:** apply their corrections, show only the lines that changed, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next", "ok" or "skip" means the draft stands. "Pause" means save and stop.

**Research happens inside every step,** about three minutes and at most eight searches or page reads per step. Log every search and source in `mes/value-proposition/working.md`. When the budget is spent, stop and mark what is still open.

**Saving and resuming.** After each step, update the first line of `mes/value-proposition/working.md`: `Progress: VALUE ✓ · next: MECHANISM`. While a step waits for the founder, keep it word for word in `working.md` under "Waiting". On a new start, if that line exists, say where the founder left off and continue.

If the founder asks for everything at once, run steps 1–4 in one turn with your own choices, then take corrections.

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Starter, Found along the way, the ICP section and every deliverable already filled, above all the Problem statement and the FROM–TO table. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. If the ICP section is empty, ask them to run `/mes-icp` first; if they want to go on anyway, take the customer the material names and mark it GUESS.

**Read the startup's own website** (the address in the Starter): the homepage and the product pages. It is the founder's material, not research, and it says how the product works. If it doesn't load, say so in one line and work from the rest.

**A two-sided marketplace** needs the exercise once per side. Ask which side this run is for, starting with the side the startup must win first, and say the other side gets its own run.

**The value answers the problem.** Take the customer and the problem from the Problem statement section or `mes/problem/statement.md`, and the outcomes from the TO column of the FROM–TO table (the final table, the focused row first). Without either, draft from the Starter and the website, and say in one line that the statement gets sharper once both exist.

Then open with a few lines. Name only what is actually there:

> This builds your value proposition statement in two parts, the way the sprint asks for it: THE VALUE (what gets better for your customer, by how much) and THE MECHANISM (how your product does it). I'm working from [your problem statement / your FROM–TO table / your website].
>
> Have you written one? Paste it: I'll check it and sharpen it with you. No draft is fine too.
>
> These make it sharper, at any step: your own results (what a customer saved, how fast it works, what a pilot showed), and how the product works, in your words.

If the founder's first message already holds a draft, or says to start without one ("go" from the START page counts), skip the question and go to step 0 or step 1.

## Step 0: your draft

Only when the founder brings a draft. Show it as written, then run the checks in `references/checks.md` (VP1–VP7) on it:
- **Holds:** the checks it passes, one line each saying what works.
- **Fix:** each check it fails, with the concrete fix: the number that replaces a vague promise, the missing mechanism, the feature list turned into one plain sentence.

Then: "Next, I build THE VALUE and THE MECHANISM around your draft. Say 'next', or tell me what I got wrong." Keep the founder's wording wherever it passes.

## Step 1: THE VALUE

Draft four boxes:
- **FOR WHOM:** the same customer as the problem statement, in a few words.
- **WHAT GETS BETTER:** the outcomes from the TO column, the focused row first, each as what the customer can now do or no longer suffers, in plain words.
- **HOW MUCH:** the delta for the focused outcome, before → after, in the same unit and the same buyer's logic as the problem's number (`references/quantify.md`): the risk that drops, the cost that falls, the time saved, the revenue or income kept. Then the same delta as the return: a multiple, a payback time or a share of the problem's number. Then, where they exist, the deltas of one or two other kept rows.
- **PROOF:** what backs the numbers: the founder's results, pilots, customers, benchmarks of the approach. Where there is none, say so and mark the number GUESS with a question to the founder. When the founder has no result of their own yet, say in one line that the statement gets much stronger with one real customer number, and ask for it in the sharpening block.

## Step 2: THE MECHANISM

Draft three boxes:
- **WHAT IT DOES:** what the customer experiences, in two to four plain bullets: what they do, what the product does for them. No feature list: one bullet per thing that makes the value happen.
- **WHY IT WORKS WHERE OTHERS DON'T:** the one approach that lets the product deliver the value, tied to the problem's WHY: what blocked the current solutions, and how this approach gets past it. "Runs on the bank's own servers, so customer data never leaves" answers "policy keeps data off cloud AI".
- **WHAT IT REPLACES:** the status quo alternatives it replaces, each with what it costs today, from the problem statement's STATUS QUO or the table's "Resorts to" cells.

Then draft **the anatomy** (on the page: the step's `chain` field, a numbered list under the boxes): the six lines at the top of this file, written for this startup, one plain sentence each. Each line says one thing, with at most one number, in words a stranger can retell. Line 2 takes the plainest product noun the material supports; lines 3 and 4 come from step 1, lines 5 and 6 from the boxes above. Where a line still lacks its fact or number, write it around the gap with [X] and mark it NEEDED. A fact that sits on no line stays in the boxes: it is evidence, never statement material.

The anatomy is the spine of the statement, and the founder's to judge. End the step on: "Is this the anatomy of your value proposition? Confirm it, or correct the line that's wrong." A correction changes the anatomy before step 3 starts.

## Step 3: the statement

Steps 1 and 2 hold the evidence; the confirmed anatomy holds the logic. This step is writing: it translates the anatomy, one line per sentence or clause, in its order. Read `references/examples.md` first: the cohort pairs show drafts that packed the evidence together, next to the version written from their anatomy.

Write **five versions**, each three or four sentences, under 80 words and as short as the meaning allows. **Every version's first sentence holds lines 1 to 3 and nothing more: the product's name, what it is, and what it does for the buyer** ("[Name] is a digital agronomist that tells grain farmers when to sow and spray each field, and how much fertiliser it needs."), and never says "we". Lines 4 to 6 follow, each in its own sentence or clause; the versions differ in how they word and join them. A fact that sits on no line of the anatomy stays out of the statement. **Meet the word cap by cutting facts, never the words that make a fact readable.** Recommend one and say why in one line.

Four things hold for every version:
- **The first sentence is a hook:** what the product is and what it does for this customer, grasped in one read.
- **Written for a stranger:** plain words and round numbers. The exact figures, units and ranges stay in the boxes and the sources.
- **The mechanism is there:** the action the product performs, in plain words, enough to make the value believable. Never cut it to fit the word count; cut something else.
- **Nothing that breaks the reading:** no feature lists, no marketing poetry, no source names, no GUESS or UNVERIFIED marks. Names that are part of the claim stay (the product, the regulation, the tool it replaces). Under the versions, list the sources: each claim or number, then its source and year and its mark, one line each; the founder's own material is named by where it lives (your ICP, your deck slide 4, your FROM–TO row 2), with no year. When a name that belongs in the claim is itself jargon to a stranger ("the MLC"), put the plain words first and the name after, if there is room: "the US body that collects streaming royalties for songs (the MLC)".

Then run the checks VP1–VP7 on your pick and show each one's status:
- **Holds:** passes as written.
- **Fixed:** failed in an earlier draft and is now fixed; say what changed.
- **Open:** still fails or rests on a GUESS; say what would settle it.

End with: "Pick a version, edit it, or approve my pick."

## Step 4: the check

Open the step with one line on what it does: whether the value proposition answers the problem statement and the FROM–TO table, and what would sharpen it.

**With a problem statement and a FROM–TO table,** compare them:
- the value answers the statement's problem: the same customer, and the delta in the same unit as the problem's number;
- the mechanism answers the statement's WHY: it gets past what blocks today's solutions;
- every value claim is backed by a TO cell of the final table; a round number may round a cell's figure;
- the statement never restates the problem.

Show each mismatch as: what you found, the proposed edit, and which side it changes ("Edit the value proposition", "Edit the table" or "Edit the problem statement"). Ask: "Accept these edits, or tell me which to keep as they are." Apply only the accepted ones and show the statement as it now stands. When a table edit is accepted, update `mes/from-to/table.md`, the FROM–TO section of the hub and the FROM–TO page (`4-final.json` and `5-check.json`; rebuild with `build.py <mes> from-to`). When a problem statement edit is accepted, update `mes/problem/statement.md`, the hub's Problem statement section, and the problem page's step file that holds the line; rebuild with `build.py <mes> problem`. Tell the founder in one line.

**With only one of the two,** compare against what exists. **With neither,** run the final checks only.

Every check step ends with **How to sharpen this value proposition**: the GUESS points that would change it most if wrong, most important first, at most five, each with one action the founder can take this week (a result to pull from a pilot, a question to ask three customers, a number from their own data). Then ask: "Approve your value proposition?"

On approval:
- write the Export step, `5-export.json` (type `export` in `schema.md`): the value proposition statement, without sources, word for word as approved; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc;
- write the statement, its sources, the date, the sharpening list and a link to `mes/value-proposition/` into the Value proposition section of `mes/startup.md`; keep the five versions and the steps in `mes/value-proposition/statement.md`;
- end there. Don't point to the next exercise.

## The page

The founder follows the exercise on a page, `mes/value-proposition.html`. The page system sits in a `page` folder: inside this skill's own folder when the skill was uploaded on its own (`page/` next to this file), otherwise in the plugin, two levels up (`../../page/`). Use whichever exists. Read its `schema.md` before the first step.

**At the opening,** before step 1, build the page once (`python3 <page folder>/build.py <mes folder> value-proposition`): with no step files yet it shows START, a one-screen explainer of the exercise. Show it as described in point 3 below and point to it in the opening message.

Each time you show a step, and again when the founder's reply changes it:
1. Write the step's JSON file in `mes/page/value-proposition/steps/` (`0-draft.json`, `1-value.json`, `2-mechanism.json`, `3-statement.json`, `4-check.json`), as `schema.md` describes: steps 1 and 2 use the `dimension` type (step 2 with `chain`, the six lines of the anatomy, and `chainTitle` "The anatomy"), steps 0 and 3 the `statement` type (step 3's `parts`: the anatomy as six one-bullet boxes, as `schema.md` describes), step 4 the `crosscheck` type with `statement` showing the value proposition as it now stands. The text is word for word what the founder reads.
2. Build: `python3 <page folder>/build.py <path to the founder's mes folder> value-proposition`.
3. The first time (at the opening), show `mes/value-proposition.html` in a preview pane if your environment has one. Otherwise give its full path as a `file://` link and say to refresh it after each step; if you can run the system's open command, open it for them. After that, say in one line that the page is updated.

**With the page, keep the chat message short:** one line naming the step, the two or three lines that matter most (at step 3, your pick in full), and the sharpening block's first three questions.

**Without the page** (no Python or no file access): skip these steps without comment and show the full step in the chat.

## Sharpening

Steps 1 and 2 end with a **Sharpen this** block (step 3 ends only on its own question, with its sharpening questions above it), in the same format as the ICP skill: one question per GUESS on the step, each asking for a fact only the founder holds and naming the line it settles; the three that would change the step most up front, the rest under "More to sharpen"; then "Anything else wrong or missing? Tell me in your own words." and "Say 'next' to keep it as it is." The line "GUESS = my prediction, check it. Sources are in the working file." sits just above the closing question; the question is always the last line.

Questions to draw from (ask only what the material doesn't already answer):

| Step | B2B | B2C |
|---|---|---|
| VALUE | What did your best customer save or gain in the first three months, in money, hours or risk? | What changes for your users in the first month, in numbers? |
| VALUE | Which result from a pilot or a customer can you show an investor? | Which result do your users mention when they recommend you? |
| MECHANISM | In one sentence, how does the product do it that the alternatives can't? | What do your users do differently with you, step by step? |
| MECHANISM | What did your customers use before you, and what did it cost them? | What were your users doing before they found you? |
| Statement | Which number would your best customer repeat to a colleague? | Which line would your users repeat to a friend, word for word? |

**Holding the standard.** A founder's correction replaces your draft, but write it to the checks. If a correction turns the statement into a feature list or a slogan, say which check it fails and offer a sharper version they can take or leave. The founder decides.

## Research

Research fills in and checks; the founder's answers still decide.

- **What research can back:** benchmarks for the approach (what similar products achieve, what the replaced alternative costs), prices of the current alternatives, published results of comparable deployments. Vendor reports marked as such.
- **What only the founder can back:** the product's own performance and results. Never present a researched benchmark as the founder's result.
- **Recent:** the last two years where possible, never older than four. No Wikipedia. One famous case is an example, not evidence.
- **Never research facts about the startup itself** beyond reading its website: the founder's numbers come from the founder. Public facts that turn up along the way go into "Found along the way" in `mes/startup.md`, each with its source.
- **Where research contradicts the founder,** list it under "To check" in the working file and raise it in a sharpening question; don't overwrite the founder.
- **Figures carried over from an approved section** of `mes/startup.md` keep the mark (or no mark) they have there.
- **Keep the research behind the statement.** The working file logs each claim, its source and link, and what you could not reach. Only a page you opened confirms a fact; one seen only in a search summary stays UNVERIFIED.

## How to write

Before you write anything the founder reads, read `references/writing-rules.md` and run its audit on each step. Follow it silently: never mention the rules or the file. Read `references/examples.md` before the first draft, `references/quantify.md` before step 1, and `references/checks.md` before step 0 or 3.

- **Boxes:** two to five bullets each, one dense fact per bullet, no running prose.
- **Numbers:** before → after, in the same unit as the problem's number, each with its unit and period.
- **Name things:** the product, the alternatives it replaces, the regulation or standard it relies on.

### Marking what is a prediction

- **GUESS** after every number without a source, and after every unsourced claim the statement depends on.
- **UNVERIFIED** after a fact you know but did not open a source for in this session.
- **NEEDED** where only the founder holds the number (their own results, prices or customers) and you have no honest estimate: write the claim around the gap, mark it NEEDED, and ask for it in a sharpener. The page shows it as "Needed from you".
- **Sources on the page:** every number in a box ends with its source in brackets (publisher, year); the founder's own material is named by where it lives (your ICP, your deck slide 4, your FROM–TO row 2), with no year. The founder sees where a number comes from on the step that shows it; PROOF says what backs the approach, not where each number came from.
- Inside the statement itself, the mark goes on its sources line instead.
- A founder's answer removes the mark.

## Files

- `mes/value-proposition/working.md`: the progress line, "Waiting", every claim with its source and link, the searches run, the founder's corrections, "To check".
- `mes/value-proposition/statement.md`: the approved statement with its sources, the five versions, the VALUE and MECHANISM boxes, the anatomy as confirmed, the check results.
- `mes/startup.md`: the Value proposition section gets the approved statement, the date, the sharpening list and the link to `mes/value-proposition/`.
- `mes/page/value-proposition/steps/*.json` and `mes/value-proposition.html`: the page.

**No file access** (a plain chat): keep everything in the conversation, and at the end output one markdown block with the Value proposition section for the founder to save.

**Files that last.** In Claude.ai, ChatGPT or another chat app, files written during a chat are gone when it ends. There, at the end, give the founder `mes/startup.md`, `mes/value-proposition/statement.md` and `mes/value-proposition.html` to download, and ask them to add the .md files to the Project they work in.

## Checks before showing a step

1. The customer is the problem statement's customer.
2. Every delta is in the same unit as the problem's number, sourced or marked.
3. The mechanism answers the problem's WHY, in plain words.
4. From step 3 on: under 80 words, every sentence translating a line of the confirmed anatomy, the mechanism there, no feature list, no source names or marks inside.
5. The step ends on its question, with nothing from the next step on screen.
6. The step's page file is written and the page rebuilt.

## Rules

1. **The skill does the heavy lifting; the founder does the judging.** The statement is a draft until the founder approves it.
2. **One step per turn.**
3. **Every number has a source the founder can open, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
