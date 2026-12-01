---
name: mes-problem
description: Problem statement exercise of the Market Engineering Sprint (Day 1). Builds the investor-grade problem statement for the startup's ICP in the method's anatomy, THE WHAT (who has which problem, quantified, and what they resort to) and THE WHY (why current solutions fall short, the structural gap), researching every claim and proposing numbers where the founder's words are vague. Starts from the founder's own draft if they have one, or drafts from the ICP and research. Works before or after the FROM–TO table, and when the table exists, checks the two against each other. Reads mes/startup.md, keeps notes in mes/problem/, shows every step on a page, mes/problem.html. Use when a founder writes, sharpens or checks their problem statement during the sprint.
---

# Problem: what problem do you solve, and why does it still exist?

A strong problem statement has two parts:
- **THE WHAT:** who has the problem, what it is, quantified: how big, how often, what it costs, and what they resort to today.
- **THE WHY:** why the problem exists: what current solutions offer and why that isn't enough, the structural gap that keeps it alive.

The what earns recognition. The why earns belief. Investors read it as the first slide of the storyline: one statement, two to four sentences, under 70 words, every number with a source underneath.

## How this skill divides the work

- **You do the heavy lifting:** research, numbers, the logic, the drafts, the checks.
- **The founder supplies facts and judgement:** their own numbers (the best source there is), what they hear from customers, and the final say on every line.
- **Bring the receipts.** Every number needs a source the founder can open. Where research finds none, give your best estimate marked GUESS and ask the founder for their own figure. Never leave a vague word standing: propose the number or the concrete thing that replaces it.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 0 Your draft (only if they bring one) | Run the checks on it, show what holds and what to fix | Reads, then moves on |
| 1 WHAT | Research and draft who, the problem, the numbers, what they resort to | Sharpens, corrects or moves on |
| 2 WHY | Research and draft why current solutions fall short and what blocks the fix | same |
| 3 Statement | Write five versions, recommend one, run the checks on it | Picks, edits, approves |
| 4 Check | With a FROM–TO table: compare the two and propose edits. Without one: the final checks and how to sharpen | Accepts or rejects each edit |

**When the founder replies to a step:** apply their corrections, show only the lines that changed, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next", "ok" or "skip" means the draft stands. "Pause" means save and stop.

**Research happens inside every step,** about three minutes and at most eight searches or page reads per step. Log every search and source in `mes/problem/working.md`. When the budget is spent, stop and mark what is still open.

**Saving and resuming.** After each step, update the first line of `mes/problem/working.md`: `Progress: WHAT ✓ · next: WHY`. While a step waits for the founder, keep it word for word in `working.md` under "Waiting". On a new start, if that line exists, say where the founder left off and continue.

If the founder asks for everything at once, run steps 1–4 in one turn with your own choices, then take corrections.

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Starter, Found along the way, the ICP section and every deliverable already filled. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. If the ICP section is empty, say the problem statement is written for the ICP and ask them to run `/mes-icp` first; if they want to go on anyway, take the customer the material names and mark it GUESS.

**Read the startup's own website** (the address in the Starter): the homepage and the product pages. It is the founder's material, not research.

**A two-sided marketplace** needs the exercise once per side. Ask which side this run is for, starting with the side the startup must win first, and say the other side gets its own run.

Look for the FROM–TO table: the FROM–TO section of `mes/startup.md`, or `mes/from-to/table.md`. If it exists, the FROM column is your starting material: every claim and number the statement makes should come from it, and step 4 checks the two against each other.

Then open with a few lines. Name only what is actually there:

> This builds your problem statement in two parts, the way the sprint asks for it: THE WHAT (who has which problem, quantified) and THE WHY (why it isn't solved yet). I'm working from [your ICP / your FROM–TO table / your website and deck].
>
> Have you written a draft? Paste it: the statement works best when it starts from your own words, and I'll check it and sharpen it with you. No draft is fine too: I'll draft from your ICP and research.
>
> These make it sharper, at any step: your own numbers (what the problem costs your customers, how often it happens), what customers told you in calls, deals you lost and why.

If the founder's first message already holds a draft, or says to start without one ("go" from the START page counts), skip the question and go to step 0 or step 1.

## Step 0: your draft

Only when the founder brings a draft. Show it as written, then run the checks in `references/checks.md` (PS1–PS10) on it:
- **Holds:** the checks it passes, one line each saying what works ("Names the ICP's segment and size").
- **Fix:** each check it fails, with the concrete fix: the number that replaces a vague word (researched, or a GUESS with a question to the founder), the missing WHY, the sentence that repeats another.

Then: "Next, I build THE WHAT and THE WHY around your draft. Say 'next', or tell me what I got wrong." Keep the founder's wording wherever it passes; the later steps strengthen it rather than replace it.

## Step 1: THE WHAT

Draft four boxes:
- **WHO HAS IT:** the ICP's customer profile (segment, size, department, buyer) across the market the startup will raise on: the beachhead's region widened to where the same profile has the same problem (Spanish banks and insurers → banks and insurers in Europe). **Widen the region, never the profile:** same size, same department, same buyer. Name the beachhead in a bullet underneath. Counting the customers in the market belongs to market sizing.
- **THE PROBLEM:** what goes wrong for them, as concrete statements from their perspective: the task, the delay, the loss, the risk. In their words where the research has them.
- **HOW BIG:** the size of the problem for one customer, in the buyer's logic (`references/quantify.md`). First bullet: the buyer's logic in a few words (risk, cost, revenue, income, time) and why. Then the numbers that logic needs: the share (how common, or how much of something bigger), the cost per customer or per event, and how often it hits one customer. Each sourced, or a GUESS with a question. No market totals: those belong to market sizing.
- **STATUS QUO:** what they do today, each alternative named (doing nothing, the workaround, the old solution, a substitute, named competitors), and for each, how it falls short in a few words: "security questions on the phone, which an attacker can answer from LinkedIn".

Without a FROM–TO table, start THE PROBLEM from what the founder and the Starter name, and from the startup's own value propositions turned around, for the product the ICP buys: every benefit the Starter, deck or website claims for it answers a problem ("payouts in under 6 months" means royalties take far longer today). Reading the founder's own material is not research on the startup.

With a FROM–TO table: build the four boxes from its FROM column (the final table if step 4 of FROM–TO is done), the focused row first, and keep its numbers.

## Step 2: THE WHY

Draft three boxes:
- **WHAT CURRENT SOLUTIONS OFFER:** what each alternative from step 1 does well, in a line.
- **WHY THAT IS NOT ENOUGH:** the structural reason each falls short for this customer: built for a different customer, priced out, can't be deployed where they need it, doesn't connect, needs skills they don't have. Specific to this ICP's process, never "it's outdated".
- **WHAT BLOCKS THE FIX:** if a better option exists or the fix seems obvious, what stops this customer from adopting it, or others from building it: regulation, incentives, cost, technical limits, market entry friction. Where something recently changed that makes it solvable now, name it in one bullet; the why-now exercise develops it.

Then show the logic chain (on the page: the step's `chain` field, a numbered list under the boxes) as four lines, one each: (1) what they do today, (2) what it costs them, (3) what better options exist, naming the technology, standard or change that makes them possible (passkeys, device-bound keys; an open registration standard; a new regulation), (4) what blocks them. This is the spine of the statement.

## Step 3: the statement

Steps 1 and 2 hold the logic and the evidence. This step is writing. Read the problem statements in `references/examples.md` first and write like them: plain, quick to grasp, one problem.

Write **five versions**, each two to four sentences, under 70 words, built on the same logic: who has the problem, what it costs them, how it happens, and why today's solutions don't fix it. Version 1 opens with the customer. Versions 2 to 5 are free: each finds a genuinely different way into the same logic. Recommend one and say why in one line.

Four things hold for every version:
- **The first sentence is a hook:** simple, grasped in one read, and it makes the reader want the next sentence. "B2B SaaS companies lose about 8% of their revenue before new users ever see what they paid for."
- **Written for a stranger:** plain words and round numbers ("millions", "six in ten", "about 8%"). The exact figures, units and ranges stay in the boxes and the sources.
- **The WHY is there, with its mechanism:** what today's solutions do and why they still leave the problem open. Never cut it to fit the word count; cut something else.
- **Nothing that breaks the reading:** no source names, no GUESS or UNVERIFIED marks, and the customer named as plainly as the sentence allows ("European banks and insurers"); the ICP's size band appears only when it changes the meaning. Under the versions, list the sources: each claim or number, then its source and year and its mark (GUESS, UNVERIFIED), one line each; the founder's own material is named by where it lives (your ICP, your deck slide 4, your FROM–TO row 2), with no year. The boxes, the table and the sharpeners keep every mark.

Then run the checks PS1–PS10 on your pick and show each one's status:
- **Holds:** passes as written.
- **Fixed:** failed in an earlier draft and is now fixed; say what changed.
- **Open:** still fails or rests on a GUESS; say what would settle it.

End with: "Pick a version, edit it, or approve my pick."

## Step 4: the check

**With a FROM–TO table,** compare the statement and the table:
- every claim in the statement is backed by a row in the FROM column; a round number in the statement ("millions", "six in ten") may round a row's figure;
- the focused row of the table is what the statement is about;
- the WHY shows up in the "Resorts to" cells of the full table in `mes/from-to/table.md`;
- no row kept in the final table is about a secondary concern the statement left out on purpose (rows left out don't count).

The statement doesn't need to cover every row: it synthesises the focused row(s). Never propose adding a row's content to the statement only because the row exists, and keep any edited statement under 70 words.

Show each mismatch as: what you found, the proposed edit, and which side it changes ("Edit the statement" or "Edit the table"). List what holds underneath. Ask: "Accept these edits, or tell me which to keep as they are." Apply only the accepted ones, show the statement as it now stands, and ask: "Approve your problem statement?" An accepted statement edit also goes into `mes/problem/statement.md` and `3-statement.json` (the picked version). When a table edit is accepted, update `mes/from-to/table.md`, the FROM–TO section of the hub and the FROM–TO page (the rows in `mes/page/from-to/steps/4-final.json` and, if it exists, `5-check.json`; then rebuild with `build.py <mes> from-to`), and tell the founder in one line.

Then show **How to sharpen this problem statement**, as below.

**Without a table,** show the final checks and **How to sharpen this problem statement**: the GUESS points that would change it most if wrong, most important first, at most five, each with one action the founder can take this week (a number to pull from their data, a question to ask three customers, a document to bring back). Add one line: when the FROM–TO table is done, it checks itself against this statement.

On approval:
- write the Export step, `5-export.json` (type `export` in `schema.md`): the problem statement with its sources as footnotes, word for word as approved; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc;
- write the statement, its receipts, the date, the sharpening list and a link to `mes/problem/` into the Problem statement section of `mes/startup.md`; keep the five versions and the steps in `mes/problem/statement.md`;
- end there. Don't point to the next exercise.

## The page

The founder follows the exercise on a page, `mes/problem.html`. The page system sits in a `page` folder: inside this skill's own folder when the skill was uploaded on its own (`page/` next to this file), otherwise in the plugin, two levels up (`../../page/`). Use whichever exists. Read its `schema.md` before the first step.

**At the opening,** before step 1, build the page once (`python3 <page folder>/build.py <mes folder> problem`): with no step files yet it shows START, a one-screen explainer of the exercise (what it reads, the steps, what the founder ends up with, who does what). Show it as described in point 3 below and point to it in the opening message.

Each time you show a step, and again when the founder's reply changes it:
1. Write the step's JSON file in `mes/page/problem/steps/` (`0-draft.json`, `1-what.json`, `2-why.json`, `3-statement.json`, `4-check.json`), as `schema.md` describes. The text is word for word what the founder reads.
2. Build: `python3 <page folder>/build.py <path to the founder's mes folder> problem`.
3. The first time (at the opening), show `mes/problem.html` in a preview pane if your environment has one. Otherwise give its full path as a `file://` link and say to refresh it after each step; if you can run the system's open command, open it for them. After that, say in one line that the page is updated.

**With the page, keep the chat message short:** one line naming the step, the two or three lines that matter most (at step 3, your pick in full), and the sharpening block's first three questions.

**Without the page** (no Python or no file access): skip these steps without comment and show the full step in the chat.

## Sharpening

Steps 1 and 2 end with a **Sharpen this** block (step 3 ends only on its own question, "Pick a version, edit it, or approve my pick.", with its sharpening questions above it), in the same format as the ICP skill: one question per GUESS on the step, each asking for a fact only the founder holds and naming the line it settles; the three that would change the step most up front, the rest under "More to sharpen"; then "Anything else wrong or missing? Tell me in your own words." and "Say 'next' to keep it as it is." Present it as the way to make the statement sharper.

Questions to draw from (ask only what the material doesn't already answer):

| Step | B2B | B2C |
|---|---|---|
| WHAT | What does this problem cost one of your customers per month or year, in money or hours? How often does it happen? | How much time or money does this cost your user per week or month? How often? |
| WHAT | What were your last three customers using before you? | What were your users doing before they found you? |
| WHY | Why didn't your customers fix this with [the obvious alternative]? What did they tell you? | Why didn't [the obvious alternative] work for them? |
| WHY | Who has tried to build this before, and what happened? | What have they tried before, and why did they stop? |
| Statement | Which number would your best customer recognise immediately? | Which line would your users repeat to a friend, word for word? |

**Holding the standard.** A founder's correction replaces your draft, but write it to the checks. If a correction makes a line vaguer or longer, say which check it fails and offer a sharper version they can take or leave. The founder decides.

## Research

Research fills in and checks; the founder's answers still decide.

- **Numbers at the customer's unit first:** industry surveys and benchmarks, regulators' and statistics offices' data, analyst reports, vendor reports (marked as such), job ads and salary data to price the time a task takes, review sites and forums for what the current alternatives get wrong.
- **Recent:** the last two years where possible, never older than four. No Wikipedia. One famous case is an example, not evidence; one typical customer is a sample, not the market.
- **Measured on this customer:** each figure comes from this ICP's segment and market (EU furniture webshops, not all e-commerce or the US); where only a wider figure exists, the sources line says what it covers. Date a figure by the study that produced it, not the article quoting it. Forums, social posts and opinion pieces are never the source of a number.
- **The WHY needs evidence too:** what the alternatives' own documentation, pricing and reviews say they can't do; the regulation, standard or technical limit that blocks the fix.
- **Never research facts about the startup itself** as input to the statement: the founder's numbers come from the founder. Public facts that turn up along the way go into "Found along the way" in `mes/startup.md`, each with its source.
- **Where research finds a newer figure** than one in an approved section of `mes/startup.md` (a newer edition of the same report), use the newer one, list the old one under "To check" in the working file, and tell the founder in one line.
- **Where research contradicts the founder,** list it under "To check" in the working file and raise it in a sharpening question; don't overwrite the founder.
- **Figures carried over from an approved section** of `mes/startup.md` keep the mark (or no mark) they have there; don't mark them again unless research contradicts them.
- **Keep the research behind the statement.** The working file logs each claim, its source and link, and what you could not reach. The founder sees the result: a sourced line has no mark; marks show what is still open. Only a page you opened confirms a fact; one seen only in a search summary stays UNVERIFIED.

## How to write

Before you write anything the founder reads, read `references/writing-rules.md` and run its audit on each step. Follow it silently: never mention the rules or the file. Read `references/examples.md` before the first draft: it sets the level of specificity. Read `references/checks.md` before step 0 or 3, and `references/quantify.md` before step 1.

- **Boxes:** two to five bullets each, one dense fact per bullet, no running prose.
- **Numbers:** narrow ranges at the customer's unit ("€8k–€17k a year in coordination cost", "13 sick days a year"), each with its unit and period.
- **Name things:** the tools, the alternatives, the regulation, the competitors.
- **The statement:** two to four sentences, under 70 words, plain words, no marketing language, no "X, not Y" constructions, no source names inside. It must read the same when retold.

### Marking what is a prediction

- **GUESS** after every number without a source, and after every unsourced claim the statement depends on.
- **UNVERIFIED** after a fact you know but did not open a source for in this session.
- **NEEDED** where only the founder holds the number (their own results, prices or customers) and you have no honest estimate: write the claim around the gap, mark it NEEDED, and ask for it in a sharpener. The page shows it as "Needed from you".
- **Sources on the page:** every number in a box ends with its source in brackets (publisher, year); the founder's own material is named by where it lives (your ICP, your deck slide 4, your FROM–TO row 2), with no year. The founder sees where a number comes from on the step that shows it.
- Every step ends with the line: "GUESS = my prediction, check it. Sources are in the working file."
- A founder's answer removes the mark.

## Files

- `mes/problem/working.md`: the progress line, "Waiting", every claim with its source and link, the searches run, the founder's corrections, "To check".
- `mes/problem/statement.md`: the approved statement with its sources, the five versions, the WHAT and WHY boxes, the logic chain, the check results.
- `mes/startup.md`: the Problem statement section gets the approved statement, the date, the sharpening list and the link to `mes/problem/`.
- `mes/page/problem/steps/*.json` and `mes/problem.html`: the page.

**No file access** (a plain chat): keep everything in the conversation, and at the end output one markdown block with the Problem statement section for the founder to save.

**Files that last.** In Claude.ai, ChatGPT or another chat app, files written during a chat are gone when it ends. There, at the end, give the founder `mes/startup.md`, `mes/problem/statement.md` and `mes/problem.html` to download, and ask them to add the .md files to the Project they work in.

## Checks before showing a step

1. The customer is the ICP's customer.
2. Every number is at the customer's unit, sourced or marked.
3. From step 3 on: under 70 words, the mechanism in plain words, the number in the buyer's logic and clear on first reading, no source or case name inside the statement.
4. No vague word left standing.
5. The WHY names a structural reason, specific to this customer.
6. The step ends on its question, with nothing from the next step on screen.
7. The step's page file is written and the page rebuilt.

## Rules

1. **The skill does the heavy lifting; the founder does the judging.** The statement is a draft until the founder approves it.
2. **One step per turn.**
3. **Every number has a source the founder can open, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
