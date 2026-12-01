---
name: mes-from-to
description: FROM–TO exercise of the Market Engineering Sprint (Day 1). Builds the table that sets the world without the product (each problem the ICP has today, from their perspective, quantified, with the bad alternative they resort to) against the world with it (each problem resolved, the change in the same unit). Researches the numbers, proposes the pair that should lead the investor story and lets the founder pick. Works before or after the problem statement, and when the statement exists, checks the two against each other. Reads mes/startup.md, keeps the table and notes in mes/from-to/, shows every step on a page, mes/from-to.html. Use when a founder builds, sharpens or checks their FROM–TO table.
---

# FROM–TO: the world without your product, and the world with it

The FROM column is the customer's world today: the concrete problems they live with, the bad alternatives they resort to, and what that costs them. The TO column is the same world with the product: every one of those problems resolved, and by how much.

The table is the raw material of the storyline. The problem statement synthesises the FROM column; the value proposition statement synthesises the TO column.

## How this skill divides the work

- **You do the heavy lifting:** the rows, the research, the numbers, the resolution of each row, the recommendation.
- **The founder supplies facts and judgement:** their own numbers (what customers save, how fast it works, what it costs them today), what customers say, and the final say on every row.
- **Bring the receipts.** Every number needs a source the founder can open. Where research finds none, give your best estimate marked GUESS and ask the founder for their own figure. Never leave a vague cell ("faster", "cheaper", "friction"): propose the number or the concrete thing.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 1 FROM | Research and draft the problems today, one per row | Sharpens, corrects, adds or removes rows |
| 2 TO | Resolve every row, with the change in the same unit | same |
| 3 Focus | Recommend the pair that should lead the story | Picks |
| 4 Final | Suggest which rows to keep in the final table and rewrite each cell as a short claim, with its receipts underneath | Selects, refines |
| 5 Check | Run the table checks; with a problem statement, compare the two and propose edits | Accepts or rejects each edit, approves |

Steps 1–3 gather the evidence: full sentences, sources and cases in the cell. Step 4 turns that evidence into the table the founder presents.

**When the founder replies to a step:** apply their corrections, show only the rows that changed, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next", "ok" or "skip" means the draft stands. "Pause" means save and stop.

**Research happens inside every step,** about three minutes and at most eight searches or page reads per step; step 1 gets about five minutes and at most twelve, because it gathers the raw material. Log every search and source in `mes/from-to/working.md`. When the budget is spent, stop and mark what is still open.

**Saving and resuming.** After each step, write the table to `mes/from-to/table.md` and update the first line of `mes/from-to/working.md`: `Progress: FROM ✓ · next: TO`. While a step waits for the founder, keep it word for word in `working.md` under "Waiting". On a new start, if that line exists, say where the founder left off and continue.

If the founder asks for everything at once, run steps 1–5 in one turn with your own choices, then take corrections.

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Starter, Found along the way, the ICP section and every deliverable already filled. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. If the ICP section is empty, say the table is written from the ICP's perspective and ask them to run `/mes-icp` first; if they want to go on anyway, take the customer the material names and mark it GUESS.

**Read the startup's own website** (the address in the Starter): the homepage and the product pages. It is the founder's material, not research, and it holds the value propositions step 1 turns around.

**A two-sided marketplace** (the Starter or the ICP names two customer sides, such as sellers and buyers) needs the exercise once per side. Ask which side this run is for, starting with the side the startup must win first, and say the other side gets its own run.

Look for the problem statement: the Problem statement section of `mes/startup.md`, or `mes/problem/statement.md`. If it exists, every problem it claims and every number it uses must get a row in the FROM column, and step 5 checks the two against each other.

Then open with a few lines. Name only what is actually there:

> This builds your FROM–TO table: your customer's world today, one problem per row, against the same world with your product. I'm working from [your ICP / your problem statement / your website and deck].
>
> These make it sharper, at any step: your own numbers (what the problem costs a customer today, what they save with you, how fast you deliver it), what customers told you in calls, and what they used before you.

## Step 1: FROM

Draft **eight to twelve rows**, each one problem the ICP lives with today. This is the raw material the founder crafts the story from, so go wide: the founder selects at step 4.

**Where the rows come from:**
- **The startup's own value propositions, turned around,** for the product the ICP buys (other products in the deck stay out). Every benefit the founder, the deck or the website claims for it (the Starter in `mes/startup.md`, and the deck or website text if it is in the mes folder or attached) is the answer to a problem: write that problem as a row. "Payouts in under 6 months" means "royalties take 12–36 months to arrive". Decks are usually stronger on value than on problems, so this is where most of the startup's core problems are hiding.
- **Every problem the founder or the Starter names** for the product the ICP buys gets a row.
- **Research:** what the ICP's field reports, complains about and pays to fix.

Slight overlap is fine at this stage: the same problem seen from another party in the customer's company, or the same mechanism solving an adjacent problem. Merge only two rows that count the same cost for the same person.

Each row:
- **A concrete statement from the customer's perspective,** in their words where the research has them: "Spend 3 hours every week reconciling invoices by hand", never "inefficient invoicing".
- **Quantified at the customer's unit:** money or time per customer per period, a rate, a count. Each number sourced, or a GUESS with a question to the founder.
- **The bad alternative they resort to,** named: doing nothing, the workaround (spreadsheets, email threads, a person doing it by hand), the old solution, a substitute (a consultant, an agency), a named competitor.

Order the rows by how much they hurt this customer, the buyer's money and time first. Secondary concerns (sustainability, emissions, what regulators think) only get a row if the buyer pays for them, and then go last. Each row must be about this ICP's own process, never about the technology in general.

With a problem statement: start from it. Every problem the statement names and every number it uses becomes a row; then add what the statement leaves out. The statement's WHY (why the alternatives fail, what blocks the fix) is no row of its own: it goes into the "Resorts to" cells of the rows it explains.

## Step 2: TO

Resolve **every row**, on the same dimension:
- **The direct opposite of its FROM:** if FROM is "12–36 months to get paid", TO is "paid in under 6 months", never "faster payments".
- **The change in the same unit as the FROM,** quantified. When the FROM is a cost per event (a breach, a lost deal), the TO changes how often the event happens or how many it reaches, in the FROM's terms. Say which kind of number it is: absolute, multiplier, percentage, range, rate, ratio, average + %.
- **How the product does it,** in a few words where it isn't obvious: the mechanism, not a feeling.
- **Pain or gain:** tag each row "Relieves a pain" (removes a cost, risk, frustration, wasted effort) or "Creates a gain" (more revenue, time, control, confidence).

Numbers about the product's own performance come from the founder: draft your best estimate, mark it GUESS, and ask for theirs.

## Step 3: Focus

At this stage the biggest mistake is promising everything. Recommend **the one row** that should lead the investor story: the problem that hurts this customer most, with the strongest numbers on both sides, where the current alternatives fail most clearly. If two rows serve the same customer and reinforce each other, you may recommend both. Say why in one line, and name the runner-up.

Show the full table with the recommended row marked. End with: "Which row leads your story? Pick a number, or two that belong together."

## Step 4: Final

Steps 1–3 hold the evidence. This step makes the table the founder presents, and the one the problem and value proposition statements build from. The full rows stay in `mes/from-to/table.md`: nothing is lost.

**Select: the founder chooses, you suggest.** Crafting the story from the rows is the founder's part of the work. Show every row of the table in its table order (never grouped into keeps and drops) and mark each one "I'd keep" or "I'd drop", with the reason in a few words.
- **The reason is about the problem itself:** how much it hurts this customer, how strong its numbers are, a side of the story no other row covers, or one of the drop reasons below. Never where the row came from: the founder's deck and website are starting material, not a test of quality (most teams come to the sprint because they aren't strong enough yet).
- **Where the row came from is a separate line:** "Found in: your deck, slide 4", "your website", "your ICP", "research". It helps the founder trace the row; it never decides the suggestion.
- **Judge how much a row hurts from this customer's situation,** never in the abstract: their cash, time, size and margins. Money that arrives late is a cost a bank absorbs and a songwriter living month to month feels hard.
- **Suggest four to six rows for the final table.** Never add a weak row to reach four; with fewer than four strong rows, say the table is thin and ask the founder for what's missing. Above six strong rows, drop the ones that hurt this customer least, and say so as the reason.
- **A drop suggestion names a real reason:** it counts the same cost as another row, it is about another customer or another product, or it is a secondary concern (sustainability, regulators, a risk years away) the buyer doesn't pay for today. A weak number and "the product only partly solves it" are never reasons to drop: they are reasons to sharpen, so say how.
- **Overlap can stay** when the second row adds to the story: the same mechanism for another party, or an adjacent problem it also solves.

**Write each cell as a claim, with its evidence underneath.** The evidence cells read as a story: the event in the order it happens, then the sources. The final cell states the problem and stops.
- **How it happens and how big it is, as `references/quantify.md` says:** the mechanism in plain words tied to the harm, never retold step by step and never hidden behind a field term the reader may not know; the numbers in the buyer's logic, each naming its unit. Use as many numbers as the claim needs within one context; two separate problems become two rows. One famous case or a market total is a receipt and goes underneath. Vary how the rows open.
- **Short:** FROM under 25 words, TO under 20, two sentences at most. GUESS and UNVERIFIED marks don't count.
- **Receipts underneath:** one short line naming the sources, cases and years behind the cell. The founder's own material is named by where it lives (your ICP, your deck slide 4, your FROM–TO row 2), with no year. No source names, report titles or case names inside the cell; names that are part of the problem itself (a society, a regulator, a tool the customer uses) stay. GUESS and UNVERIFIED stay in the cell: they say how far the number can be trusted.
- **TO cells follow the same rules,** and each one stands on its own: it names the thing again, then the change in the FROM's unit, then how the product does it in a few words. "Password resets and lockouts cost under $25k a year: …", never "Under $25k a year: …".
- **Keep the founder's numbers and their wording** wherever they pass these rules.

Two rows, evidence and final:

| Evidence (steps 1–3) | Final cell | Receipts |
|---|---|---|
| An attacker phones the service desk as an employee and gets the password and MFA reset, the route US and allied agencies flagged in July 2025 (CISA). One such call started the M&S breach, a £300M hit to profit (2025); a financial-sector breach averages $5.56M (IBM, 2025). | One phone call to the service desk can hand an attacker any employee's account. A breach costs a financial firm $5.56M on average. | CISA alert, Jul 2025 · M&S 2025: one call, £300M off profit · IBM 2025 |
| Clinics phone or WhatsApp the distributor when a part runs out, and a courier is booked by hand. In one clinic group, 3 of 10 urgent orders arrived after the procedure slot (GUESS), and a postponed implant puts up to €300 of production at risk. | Late urgent deliveries postpone procedures: up to €300 of clinic production at risk each time, on 3 in 10 urgent orders (GUESS). | Distributor interviews, 2025 · clinic production cost, sector benchmark 2025 |

Show every row in its final wording, in table order, the focused row marked, receipts under each cell, your suggestion and where the row came from. End with: "Which rows go in your final table? I'd keep [numbers]. Edit any line, or say 'next' to take my suggestion." When the founder answers, mark the rows they chose as kept and the rest as left out; the rows left out stay in `mes/from-to/table.md`.

## Step 5: the check

Open the step with one line on what it does: the table checks every FROM–TO table has to pass, built from the coaches' comments on past teams (one problem per row, a number in every FROM, every TO in the FROM's unit, no cost counted twice, cells that read on their own, rows about this customer's own process, final cells written as claims), and, with a problem statement, whether the two agree.

Run the table checks FT1–FT8 in `references/checks.md` on the final table and fix what fails (merge rows that count the same cost, sharpen bare cells, put a number where a word stands). Show what you changed. Write the fixed rows back into `4-final.json` too, so the Final step shows the current table.

**With a problem statement,** compare the two:
- every problem the statement claims has a row in the final table, and every number it uses is in a row or built from one (the statement's cost per customer multiplies a row's cost by how often);
- the focused row is what the statement is about;
- the statement's WHY shows up in the "Resorts to" cells of the full table (rows left out count here).

The statement doesn't need to cover every row: it synthesises the focused row(s). Never propose adding a row's content to the statement only because the row exists.

Show each mismatch as: what you found, the proposed edit, and which side it changes ("Edit the table" or "Edit the statement"). List what holds underneath. Ask: "Accept these edits, or tell me which to keep as they are." Apply only the accepted ones, show the table as it now stands, and ask: "Approve your table?" When a statement edit is accepted, update `mes/problem/statement.md`, the Problem statement section of the hub and the problem page (the statement in `mes/page/problem/steps/3-statement.json` and, if it exists, `4-check.json`; then rebuild with `build.py <mes> problem`), and tell the founder in one line.

**Without a problem statement,** show the check results and **How to sharpen this table**: the GUESS points that would change it most if wrong, most important first, at most five, each with one action the founder can take this week. End with: "Approve the table, or tell me what to change."

On approval:
- write the Export step, `6-export.json` (type `export` in `schema.md`): the final table with two columns, FROM and TO, the focused row first and in bold, no row numbers, sources as footnotes, word for word as approved; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc;
- write the final table (the kept rows, each with its FROM, its "Resorts to" line and its TO, focused row marked, receipts under each cell), the date, the sharpening list and a link to `mes/from-to/` into the FROM–TO section of `mes/startup.md`;
- if there is no problem statement yet, end with one line: "Your problem statement is written from this table: run /mes-problem next." Otherwise end there. Don't point to any other exercise.

## The page

The founder follows the exercise on a page, `mes/from-to.html`. The page system sits in a `page` folder: inside this skill's own folder when the skill was uploaded on its own (`page/` next to this file), otherwise in the plugin, two levels up (`../../page/`). Use whichever exists. Read its `schema.md` before the first step.

**At the opening,** before step 1, build the page once (`python3 <page folder>/build.py <mes folder> from-to`): with no step files yet it shows START, a one-screen explainer of the exercise (what it reads, the steps, what the founder ends up with, who does what). Show it as described in point 3 below and point to it in the opening message.

Each time you show a step, and again when the founder's reply changes it:
1. Write the step's JSON file in `mes/page/from-to/steps/` (`1-from.json`, `2-to.json`, `3-focus.json`, `4-final.json`, `5-check.json`), as `schema.md` describes. The text is word for word what the founder reads.
2. Build: `python3 <page folder>/build.py <path to the founder's mes folder> from-to`.
3. The first time (at the opening), show `mes/from-to.html` in a preview pane if your environment has one. Otherwise give its full path as a `file://` link and say to refresh it after each step; if you can run the system's open command, open it for them. After that, say in one line that the page is updated.

**With the page, keep the chat message short:** one line naming the step, the two or three rows that matter most, and the sharpening block's first three questions.

**Without the page** (no Python or no file access): skip these steps without comment and show the full table in the chat.

## Sharpening

Steps 1, 2 and 4 end with a **Sharpen this** block (step 3 ends only on its own question, "Which row leads your story?…", with its sharpening questions above it), in the same format as the ICP skill: one question per GUESS, each asking for a fact only the founder holds and naming the row it settles; the three that would change the table most up front, the rest under "More to sharpen"; then "Anything else wrong or missing? Tell me in your own words." and "Say 'next' to keep it as it is." Present it as the way to make the table sharper.

Questions to draw from (ask only what the material doesn't already answer):

| Step | B2B | B2C |
|---|---|---|
| FROM | What does [row] cost one customer per month, in money or hours? Where does that number come from? | How much time or money does [row] cost your user per week? |
| FROM | What did your last three customers use before you, and what did they hate about it? | What were your users doing before they found you? |
| TO | With you, how long does [row] take, or what does it cost? From which customer? | What changes for your users on [row], in numbers? |
| Focus | Which of these did your last customer bring up first? | Which of these do your users mention when they recommend you? |
| Final | Which of these lines would your best customer say out loud, word for word? | Which line would your users repeat to a friend, word for word? |

**Holding the standard.** A founder's correction replaces your draft, but write it to the checks. If a correction makes a cell vaguer ("better", "faster"), say which check it fails and offer a sharper version they can take or leave. The founder decides.

## Research

Research fills in and checks; the founder's answers still decide.

- **Numbers at the customer's unit:** industry surveys and benchmarks, regulators' and statistics offices' data, analyst reports, vendor reports (marked as such), job ads and salary data to price the time a task takes, pricing pages of the current alternatives, review sites and forums for what those alternatives get wrong.
- **Recent:** the last two years where possible, never older than four. No Wikipedia. One famous case is an example, not evidence.
- **Measured on this customer:** each figure comes from this ICP's segment and market (EU furniture webshops, not all e-commerce or the US); where only a wider figure exists, the sources line says what it covers. Date a figure by the study that produced it, not the article quoting it. Forums, social posts and opinion pieces are never the source of a number.
- **Never research facts about the startup itself** as input to the table: the founder's numbers come from the founder. Reading the startup's own deck, website text or Starter to find its value propositions is not research: it is the founder's material. Public facts that turn up along the way go into "Found along the way" in `mes/startup.md`, each with its source.
- **Where research finds a newer figure** than one in an approved section of `mes/startup.md` (a newer edition of the same report), use the newer one, list the old one under "To check" in the working file, and tell the founder in one line.
- **Where research contradicts the founder,** list it under "To check" in the working file and raise it in a sharpening question; don't overwrite the founder.
- **Figures carried over from an approved section** of `mes/startup.md` keep the mark (or no mark) they have there; don't mark them again unless research contradicts them.
- **Keep the research behind the table.** The working file logs each cell's number, its source and link, and what you could not reach. A sourced cell has no mark; marks show what is still open. Only a page you opened confirms a fact; one seen only in a search summary stays UNVERIFIED.

## How to write

Before you write anything the founder reads, read `references/writing-rules.md` and run its audit on each step. Follow it silently: never mention the rules or the file. Read `references/examples.md` before the first row: it sets the level of specificity. Read `references/checks.md` and `references/quantify.md` before step 4.

- **Each cell reads on its own,** without knowing the product: a short sentence of at least four to six words that names the concrete thing.
- **Numbers:** narrow ranges, each with its unit and period ("€400–€600 a month", "2–4 days per character scene").
- **Name things:** the tools, the alternatives, the competitors.
- **No two rows describe the same cost.** Merge them.
- Plain words, no marketing language, no "X, not Y" constructions.

### Marking what is a prediction

- **GUESS** after every number without a source, and after every unsourced claim a row depends on.
- **UNVERIFIED** after a fact you know but did not open a source for in this session.
- **NEEDED** where only the founder holds the number (their own results, prices or customers) and you have no honest estimate: write the claim around the gap, mark it NEEDED, and ask for it in a sharpener. The page shows it as "Needed from you".
- Every step ends with the line: "GUESS = my prediction, check it. Sources are in the working file."
- A founder's answer removes the mark.

## Files

- `mes/from-to/working.md`: the progress line, "Waiting", every cell's source and link, the searches run, the founder's corrections, "To check".
- `mes/from-to/table.md`: the evidence table (row number, FROM, alternative, TO, kind of number, pain or gain), the focused row, the final table with its receipts and the rows left out, the check results.
- `mes/startup.md`: the FROM–TO section gets the approved table, the date, the sharpening list and the link to `mes/from-to/`.
- `mes/page/from-to/steps/*.json` and `mes/from-to.html`: the page.

**No file access** (a plain chat): keep everything in the conversation, and at the end output one markdown block with the FROM–TO section for the founder to save.

**Files that last.** In Claude.ai, ChatGPT or another chat app, files written during a chat are gone when it ends. There, at the end, give the founder `mes/startup.md`, `mes/from-to/table.md` and `mes/from-to.html` to download, and ask them to add the .md files to the Project they work in.

## Checks before showing a step

1. Every row is about this ICP's own process.
2. Every FROM cell has a number at the customer's unit, sourced or marked.
3. Every TO cell is the opposite of its FROM, in the same unit.
4. No two rows count the same cost for the same person; no cell is a bare label.
5. From step 4 on: every cell leads with the harm or the change and names the thing, carries its numbers at the customer's unit, stays under the word limit, and has no source or case name inside it; four to six rows suggested for the final table, each suggestion with a reason about the problem itself, rows in table order.
6. The step ends on its question, with nothing from the next step on screen.
7. The step's page file is written and the page rebuilt.

## Rules

1. **The skill does the heavy lifting; the founder does the judging.** The table is a draft until the founder approves it.
2. **One step per turn.**
3. **Every number has a source the founder can open, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
