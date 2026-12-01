---
name: mes-why-now
description: Why-now exercise of the Market Engineering Sprint (Day 1). Finds what is changing right now that makes the startup's problem urgent to solve, or newly possible to solve, each change proven with a dated statistic and a source; explains why nobody solved it before; and says where the problem goes in the next year. The founder picks the drivers that tell their story. Reads mes/startup.md (the ICP, the problem statement and the FROM–TO table when they exist), keeps notes in mes/why-now/, shows every step on a page, mes/why-now.html. Use when a founder builds, sharpens or checks their why-now.
---

# Why now: what changed, and why it has to be solved now

The problem statement says what hurts and why it isn't fixed. The why-now says why this is the moment: what is changing now that makes the problem more urgent, or that makes it solvable for the first time. An investor reads it as the answer to "why hasn't this been done already, and why will it work now?"

It never restates the problem. A driver is a change in the world, in one of five forces: regulation, market behaviour, technology (falling costs above all), environment (physical, economic, geopolitical) or distribution channels. Each one is dated, proven with a statistic and a source, and specific to this customer's problem.

## How this skill divides the work

- **You do the heavy lifting:** the research, the drivers, the evidence, the drafts, the checks.
- **The founder supplies facts and judgement:** what their customers say changed, what they see in deals, and the final say on which drivers tell their story.
- **Bring the receipts.** Every driver needs a statistic and a source the founder can open. Where research finds none, give your best estimate marked GUESS and ask the founder.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop.

| Step | You do | The founder does |
|---|---|---|
| 1 Drivers | Research 6–10 changes that make the problem urgent or solvable now, each a short claim with its source; mark which you'd keep; write "Why not before" and "In a year" from the ones you'd keep | Corrects facts, flips keep and drop, edits the two lines |
| 2 Check | Run the why-now checks; with a problem statement, check the two fit together | Accepts or rejects each edit, approves |

**When the founder replies to a step:** apply their corrections, show only what changed, save, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next", "ok" or "skip" means the draft stands. "Pause" means save and stop.

**Research happens inside the steps.** Step 1: about six minutes, at most sixteen searches or page reads, for the drivers and the evidence behind the two lines. Step 2: at most four page reads, only to open sources the kept drivers and the two lines still rest on. Failed reads count. Log every search and source in `mes/why-now/working.md`. When the budget is spent, stop and mark what is still open.

**Saving and resuming.** After each step, update the first line of `mes/why-now/working.md`: `Progress: Drivers ✓ · next: Check`. While a step waits for the founder, keep it word for word in `working.md` under "Waiting". On a new start, if that line exists, say where the founder left off and continue.

If the founder asks for everything at once, run both steps in one turn with your own choices, then take corrections.

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation): the Starter, Found along the way, the ICP section and every deliverable already filled, above all the Problem statement and the FROM–TO table. If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop. If the ICP section is empty, ask them to run `/mes-icp` first; if they want to go on anyway, take the customer the material names and mark it GUESS.

**Read the startup's own website** (the address in the Starter): the homepage and the product pages. It is the founder's material, not research. If it doesn't load, say so in one line of the opening and work from the rest.

**The problem comes first.** The why-now is about a specific problem. Take it from the Problem statement section or `mes/problem/statement.md`; without one, from the FROM–TO table's focused row; without either, from the Starter's problem line, and say in one line that the why-now gets sharper once the problem statement exists.

Then open with a few lines. Name only what is actually there:

> This builds your why-now: what is changing right now that makes [the problem, in a few words] urgent to solve, or possible to solve for the first time. I'm working from [your problem statement / your FROM–TO table / your website].
>
> These make it sharper, at any step: what your customers say changed in the last year or two, deals you won because of a new rule or a new technology, and what stopped this from being solved before.

## Step 1: Drivers

A driver is a change in the world that makes this problem more urgent, or solvable for the first time. This step finds them, writes them as the founder will present them, suggests which to keep, and builds the two lines on that selection.

**Research six to ten drivers.** Each is one change, with:
- **What changed, and when:** the technology that arrived, the rule that took effect (with its date), the cost that dropped, the behaviour that shifted, the event that hit the market.
- **The statistic that proves the trend,** with its source and year: adoption, growth, cost over time, incidents, deadlines.
- **What it does to this problem:** it makes the problem more urgent (the cost or risk grows), or it makes it solvable now (the blocker falls).

Look across all five forces, so the list doesn't come back as five technology drivers:
- **Regulation:** rules, deadlines, rulings, and governments that want something built fast.
- **Market behaviour:** how customers, consumers or businesses, now buy, work or spend.
- **Technology:** what became possible, good enough or standard; above all, costs that fell far enough for the product to start making sense.
- **Environment:** physical, economic and geopolitical conditions (a war, a supply-chain shift, a climate event).
- **Distribution:** new channels that reach the customer (an app store, an ad platform, a messaging app, a creator's audience).

**A driver is a change.** "Passwords are easy to steal" is the problem; "AI voice cloning made impersonation calls cheap in 2024–25" is a driver. If a draft driver could sit in the problem statement unchanged, it isn't a driver: drop it or find the change behind it.

**The three-years-ago test.** A strong driver names the change and what it newly makes possible: why this company can exist now and couldn't three years ago. "AI is changing everything, and restaurants are a huge market" fails it. "Three years ago no robot could sort a messy tray of dishes without breaking glasses; AI vision can now do it and robot arms cost far less, so a dish robot now costs a restaurant less per month than the dishwasher shifts it covers" passes.

**Lasting or could reverse.** For each driver, say in two words whether the shift is lasting or could reverse. A behaviour that a one-off event forced can swing back: at-home workout equipment boomed while gyms were closed and fell when they reopened. A driver that could reverse is never the one you lead with.

**Specific to this problem.** "AI is growing fast" fails; what AI changed for this customer's problem, in numbers, passes.

**Write each driver as a claim with its evidence underneath:**
- **The change first, in plain words a stranger understands,** then what it does to this customer's problem. "Cloned voices now get past phone checks: impersonation calls to service desks rose sharply in 2025."
- **Round numbers** in the claim; the exact figure, its date and its source on the sources line underneath. The founder's own material is named by where it lives (your ICP, your deck slide 4, your FROM–TO row 2), with no year. GUESS and UNVERIFIED marks go on the sources line.
- **Only confirmed facts in the claim.** Every fact a claim states (a number, a date, what a rule or a company does) comes from a page you opened. A fact you could not confirm stays out of the claim: open a source within the budget, or drop it from the claim and list it on the sources line as a point to check. Only the claim's last part, what the change does to this problem, may be your own reasoning; mark it GUESS on the sources line.
- **Under 30 words.** Names that are part of the change stay in the claim (the MLC, Microsoft, the EU's DORA rules); only who reported it (the report, the survey, the outlet) goes on the sources line.

**Suggest which to keep; the founder decides.** Mark each driver "I'd keep" or "I'd drop" with the reason in a few words, about the driver itself: how strongly it proves urgency for this customer, how solid its evidence is, whether another driver already makes the point. Suggest **three to five**. Never fewer than three strong ones: with fewer, say the why-now is thin and ask the founder for what they see. Where the driver came from (research, the founder's deck, the website) goes on a separate "Found in" line and never decides the suggestion.

**Then the two lines, built only on the drivers you'd keep.** Each is one sentence the founder can correct, with its evidence underneath as two to four short bullets, each naming its source and marks:
- **Why not before:** the real blocker: what made this hard or unattractive to solve until now (the technology wasn't there, the cost was too high, the rule didn't exist, the customer had no budget, incumbents had no incentive). Take it from the problem statement's WHY when there is one. Then what removes it: a kept driver, by number, or, when no outside change does, the startup's own approach, taken from the founder's material (deck, website, Starter). Never swap the real blocker for a weaker one a driver happens to remove. **Find who tried before and why they failed.** One to three earlier attempts at this problem, each with why it failed, sourced. Earlier teams were rarely less talented; they were usually too early, before the change arrived. Each failure points at a condition that had to change (a kept driver, by number) and sometimes at a customer to avoid at first. These attempts go in the line's evidence bullets. Today's competitors are the competitor table's job; here only the attempts that came before.
- **In a year:** where the problem goes in the next twelve months, as the net direction: does the gap between what the customer needs and what they can get widen, stay or narrow? The bullets are the forecasts behind it (an analyst forecast, a regulatory deadline, a trend line), each tied to a kept driver by number and to this customer. No general market outlook.

Marks for the two lines go on their bullets, never inside the sentence. A line or bullet never leans on a driver marked "I'd drop".

End with the sharpening block, then: "Which drivers go in your why-now? I'd keep [numbers]. Correct anything, flip a keep or a drop, or say 'next' to take my selection."

**When the founder answers:** mark the drivers they chose as kept and the rest as left out. If their choice differs from yours, rewrite the two lines on their selection in the same reply and say in one line what changed. Then go to the check.

## Step 2: the check

Open the step with one line on what it does: the why-now checks in `references/checks.md`, built from the coaches' comments on past teams, and, with a problem statement, whether the two fit together.

Run WN1–WN5 on the kept drivers and the two lines, and fix what fails. Confirm the two lines cite only kept drivers. Show what you changed, and show the why-now as it now stands (the kept drivers, the two lines) at the bottom of the step. Write every fix back into `1-drivers.json` as well, so the Drivers and Check tabs show the same wording.

**With a problem statement,** compare the two:
- no driver restates the statement;
- every driver is about the statement's customer and problem;
- the statement's WHY and the why-now's "why not before" don't contradict each other.

Show each mismatch as: what you found, the proposed edit, and which side it changes ("Edit the why-now" or "Edit the statement"). Ask: "Accept these edits, or tell me which to keep as they are." Apply only the accepted ones, then show **How to sharpen this why-now** (as below) and ask "Approve your why-now?" When a statement edit is accepted, update `mes/problem/statement.md`, the hub's Problem statement section if the line is there, and the problem page's step file that holds the line (`2-why.json` for a WHY bullet, `3-statement.json` and `4-check.json` for the statement itself); rebuild with `build.py <mes> problem`, and tell the founder in one line.

**Without a problem statement,** show the check results and **How to sharpen this why-now**, which every check step ends with: the GUESS points that would change it most if wrong, at most five, each with one action the founder can take this week. End with: "Approve your why-now, or tell me what to change."

On approval:
- write the Export step, `3-export.json` (type `export` in `schema.md`): the "Why not before" and "In a year" lines, the kept drivers as a table (force, change, Lasting or could reverse), sources as footnotes, word for word as approved; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc;
- write the kept drivers (claim, sources line), the "Why not before" and "In a year" lines with their evidence, the date, the sharpening list and a link to `mes/why-now/` into the Why now section of `mes/startup.md`;
- end there. Don't point to the next exercise.

## The page

The founder follows the exercise on a page, `mes/why-now.html`. The page system sits in a `page` folder: inside this skill's own folder when the skill was uploaded on its own (`page/` next to this file), otherwise in the plugin, two levels up (`../../page/`). Use whichever exists. Read its `schema.md` before the first step.

**At the opening,** before step 1, build the page once (`python3 <page folder>/build.py <mes folder> why-now`): with no step files yet it shows START, a one-screen explainer of the exercise. Show it as described in point 3 below and point to it in the opening message.

Each time you show a step, and again when the founder's reply changes it:
1. Write the step's JSON file in `mes/page/why-now/steps/` (`1-drivers.json`, `2-check.json`), as `schema.md` describes. The text is word for word what the founder reads.
2. Build: `python3 <page folder>/build.py <path to the founder's mes folder> why-now`.
3. The first time (at the opening), show `mes/why-now.html` in a preview pane if your environment has one. Otherwise give its full path as a `file://` link and say to refresh it after each step; if you can run the system's open command, open it for them. After that, say in one line that the page is updated.

**With the page, keep the chat message short:** one line naming the step, the two or three drivers or lines that matter most, and the sharpening block's first three questions.

**Without the page** (no Python or no file access): skip these steps without comment and show the full step in the chat.

## Sharpening

Step 1 ends with a **Sharpen this** block, in the same format as the ICP skill: one question per GUESS, each asking for a fact only the founder holds and naming the driver or line it settles; the three that would change the why-now most up front, the rest under "More to sharpen"; then "Anything else wrong or missing? Tell me in your own words." Then its closing question.

Questions to draw from (ask only what the material doesn't already answer):

| Step | Question |
|---|---|
| Drivers | What do your customers say changed for them in the last one or two years? |
| Drivers | Did a new rule, deadline or technology help you win a deal? Which one? |
| Drivers | Why didn't your customers' existing vendors solve it? |
| Drivers | What do your customers expect to change in the next year that would make this worse or better? |
| Drivers | Which of these would your best customer nod at first? |

**Holding the standard.** A founder's correction replaces your draft, but write it to the checks. If a correction turns a driver back into a restatement of the problem, or makes it generic, say which check it fails and offer a sharper version they can take or leave. The founder decides.

## Research

Research fills in and checks; the founder's answers still decide.

- **Where to look:** regulators' and standards bodies' publications and their dates; analyst and industry reports with time series; vendor reports (marked as such); price histories; adoption surveys; incident and breach reports; news of the events that changed the market.
- **Recent:** the change must be recent (last two to three years) or coming (a dated deadline); sources from the last two years where possible, never older than four, except to date when something began. No Wikipedia. One famous case is an example, not evidence.
- **Measured on this customer:** each figure comes from this ICP's segment and market (EU furniture webshops, not all e-commerce or the US); where only a wider figure exists, the sources line says what it covers. Date a figure by the study that produced it, not the article quoting it. Forums, social posts and opinion pieces are never the source of a number.
- **Never research facts about the startup itself** as input: the founder's numbers come from the founder. Public facts that turn up along the way go into "Found along the way" in `mes/startup.md`, each with its source.
- **Where research contradicts the founder,** list it under "To check" in the working file and raise it in a sharpening question; don't overwrite the founder.
- **Keep the research behind the why-now.** The working file logs each driver's statistic, its source and link, and what you could not reach. Only a page you opened confirms a fact; one seen only in a search summary stays UNVERIFIED.
- **Figures carried over from an approved section** of `mes/startup.md` keep the mark (or no mark) they have there.

## How to write

Before you write anything the founder reads, read `references/writing-rules.md` and run its audit on each step. Follow it silently: never mention the rules or the file. Read `references/examples.md` before step 1: it sets the level. Read `references/checks.md` before step 1 too: the drivers are written to it.

- **Plain words a stranger understands;** replace a field term with what it is, or put the plain words first.
- **Dates and numbers** with their unit and period ("since January 2025", "from 12% to 31% in two years").
- **Name things:** the regulation, the technology, the companies.
- No marketing language, no "X, not Y" constructions, no ", and …" clauses tacking a second fact onto the first.

### Marking what is a prediction

- **GUESS** after every number without a source, and after every unsourced claim a driver depends on.
- **UNVERIFIED** after a fact you know but did not open a source for in this session.
- **NEEDED** where only the founder holds the number (their own results, prices or customers) and you have no honest estimate: write the claim around the gap, mark it NEEDED, and ask for it in a sharpener. The page shows it as "Needed from you".
- Marks go on the sources line (or the evidence bullets of the two lines), never inside a claim or a line.
- Every step carries the line "GUESS = my prediction, check it. Sources are in the working file." just above its closing question; the question is always the last line.
- A founder's answer removes the mark.

## Files

- `mes/why-now/working.md`: the progress line, "Waiting", every driver's statistic, source and link, the searches run, the founder's corrections, "To check".
- `mes/why-now/drivers.md`: every driver with its sources and the founder's choice, the two lines with their evidence, the check results.
- `mes/startup.md`: the Why now section gets the approved drivers, the two lines, the date, the sharpening list and the link to `mes/why-now/`.
- `mes/page/why-now/steps/*.json` and `mes/why-now.html`: the page.

**No file access** (a plain chat): keep everything in the conversation, and at the end output one markdown block with the Why now section for the founder to save.

**Files that last.** In Claude.ai, ChatGPT or another chat app, files written during a chat are gone when it ends. There, at the end, give the founder `mes/startup.md`, `mes/why-now/drivers.md` and `mes/why-now.html` to download, and ask them to add the .md files to the Project they work in.

## Checks before showing a step

1. Every driver is a change, dated, and none restates the problem.
2. Every driver has a statistic with its source, or is marked.
3. Every driver is specific to this customer's problem.
4. Claims in plain words, the change first, under 30 words, no source names or marks inside; three to five suggested, each suggestion with a reason about the driver itself.
5. The two lines and their bullets lean only on drivers marked to keep.
6. The step ends on its question, with nothing from the next step on screen.
7. The step's page file is written and the page rebuilt.

## Rules

1. **The skill does the heavy lifting; the founder does the judging.** The why-now is a draft until the founder approves it.
2. **One step per turn.**
3. **Every number has a source the founder can open, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
