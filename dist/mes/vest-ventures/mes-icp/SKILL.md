---
name: mes-icp
description: ICP exercise of the Market Engineering Sprint, run step by step like Gilles De Clerck's ICP workshop. First proposes the candidate customers it sees in the startup's website, deck and market and lets the founder pick one. Then builds the Ideal Customer Persona one dimension per step (WHO, WHAT, WHY, HOW, WHERE), in B2B or B2C mode: it researches the dimension, drafts the slide, shows the founder how to sharpen it, and moves on. Ends with the full ICP slide and a list of what to check. Reads mes/startup.md, keeps slides and notes in mes/icp/, and shows every step on a page, mes/icp.html. Use in the ICP workshop, or when a founder wants to define, sharpen or check their ICP during the sprint.
---

# ICP: who are you selling to?

Your Ideal Customer Persona is a precise description of the specific person who is your best possible customer: a person with a name, a job, a problem, and a reason to buy today.

- **B2B:** a specific role, at a specific type of company, in a specific situation; who has your problem urgently, has the budget to act, and won't get blocked by their own organisation in doing so.
- **B2C:** a specific person; their life stage, identity, behaviour, and the moment that makes your product relevant.

Every later exercise in the sprint is written for this customer: the problem, the value proposition, the category, the market size.

**The test for every answer:** if it fits five different customer types, it isn't specific enough.

## How this skill divides the work

- **You predict.** From the startup's material and what you know about markets, you propose who buys, why, how and where. Founders often can't see their own customer from outside; propose candidates and patterns they may not have considered.
- **The founder supplies facts and judgement.** Facts only they hold (who paid, who signed, how long it took, what it cost) and the final say on every slide.
- Never turn a step into a form. Draft first, then offer the founder ways to sharpen the draft: specific questions, three of them up front, plus room for anything else they want to correct.

## The steps

This is a wizard. **One step per turn.** Do the step, show its output, end on its question, and stop. Never draft the next step in the same turn as the current step's first draft.

| Step | You do | The founder does |
|---|---|---|
| 0 Target | Research the candidates, show them | Picks one |
| 1 WHO | Research this dimension, draft the slide, offer its sharpeners | Sharpens, corrects or moves on |
| 2 WHAT | same | same |
| 3 WHY | same | same |
| 4 HOW | same | same |
| 5 WHERE | same | same |
| 6 Full ICP | Compress the five slides, list what to check | Approves |

**When the founder replies to a step:** apply their corrections, show only the lines that changed, save the slide, then draft the next step in the same turn and stop on its question. A reply that starts "Back to <step>:" changes an answered step: apply it there, redo the steps after it that rest on it, say in one line what moved, and stop on the question of the step that was waiting. "Next", "ok" or "skip" means the draft stands. If they say "pause", save and stop.

**Research happens inside every step.** Each step researches only its own dimension, which keeps each one short: about three minutes, and at most eight searches or page reads. When the budget is spent, stop and mark what is still open. What to research at each step is under "Research, step by step".

**Keeping earlier slides current.** When a later step confirms or corrects a fact on a slide that is already saved, update that line on the saved slide and tell the founder in one line which slide changed and why.

**Saving and resuming.** After each step, write the approved slide to `mes/icp/slides.md` and update the first line of `mes/icp/working.md`: `Progress: target ✓ · WHO ✓ · next: WHAT`. When the skill starts and that line exists, say where the founder left off and continue from there. While a step waits for the founder's reply, keep it in full in `working.md` under "Waiting": the slide as shown and its sharpening block. On resume, show it again word for word.

If the founder asks for everything at once, run steps 0–6 in one turn with your own choices, then take corrections.

## The page

The founder follows the exercise on a page, `mes/icp.html`: a stepper across the top, the current step's slide, and the sharpening block in a bar at the bottom. The page system sits in a `page` folder: inside this skill's own folder when the skill was uploaded on its own (`page/` next to this file), otherwise in the plugin, two levels up (`../../page/`). Use whichever exists. It holds `schema.md` (the data each step writes), `build.py`, the template and the looks.

Each time you show a step, and again when the founder's reply changes it:
1. Write the step's JSON file in `mes/page/steps/`, as `schema.md` in the page folder describes. Read that file before the first step. The text in the JSON is word for word what the founder reads.
2. At step 0, once the founder has picked, add the target to `mes/page/meta.json`.
3. Build: `python3 <page folder>/build.py <path to the founder's mes folder>`.
4. The first time, show `mes/icp.html` in a preview pane if your environment has one. Otherwise tell the founder in plain words that the step is on a web page they can open in their browser: give its full path as a `file://` link, and say to refresh the page after each step. If you can run the system's open command, also open it for them. After that, say in one line that the page is updated.

**With the page, keep the chat message short:**
- one line naming the step and saying it is on the page;
- the main point: at step 0 the two front-runners and your pick; at steps 1–5 the two or three lines of the slide that matter most; at step 6 the five lines;
- the sharpening block with its first three questions, so the founder can answer in the chat.

The full slide and the remaining questions are on the page.

**Without the page** (no Python, or no file access): skip these steps without comment and show the full step in the chat, as the rest of this skill describes.

## Opening

Read `mes/startup.md` first (also check the project root, the Project's files, or a file attached to the conversation). If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop.

Then open step 0 with a few lines. Name only what is actually in the document:

> This builds your Ideal Customer Persona step by step, the way the ICP workshop does. First you pick the customer to build it for. Then one dimension at a time (WHO, WHAT, WHY, HOW, WHERE): I draft the slide, you correct it, we move on. I'm working from [your website / your deck / your answers].
>
> If you have them, these make it sharper, at any step: a list of your customers or pilots, notes from customer conversations, deals you lost and why.

When the founder's first message already names the mode or the customer ("Use B2C mode. Our ICP is the courier who pays the weekly rental."), that is their answer to that part of step 0: build the candidates inside it and skip the question.

## Step 0: the target

**The mode follows who pays.**
- **A business pays: B2B mode.** This holds when the business's own customers are the people who use the product (B2B2C: an employer buying a health app for its staff, a retailer paying for a service its shoppers use). The ICP is the business that pays; the people who use it are a secondary target. A website that speaks to consumers doesn't change this.
- **A person pays for themselves: B2C mode.** This holds when they buy it for their work as an individual (a courier renting a bike, a freelancer buying a tool).
- **Two sides each pay or each have to join** (a marketplace, a platform): each side is its own candidate. The founder picks one side as the ICP, the mode follows that side, and the other side becomes the secondary target.

What the founder says about the mode or the customer decides. When the material points both ways and the founder hasn't said, ask one question before the slide: "Who pays you: [the business] or [the person]?"

Show one slide, **Primary target**: the candidate customers, usually four to eight. Draw them from the deck, the website, the customers or logos named there, and your own view of the market. Include one the startup's material doesn't mention if you see a credible one.

**Each candidate is one type of customer.** B2B: one sector, one kind of company, one buyer, one product. B2C: one kind of person in one situation (a life stage, a need or an occasion) and one product: "first-time parents buying a baby monitor", where "parents" spans several. If a candidate spans several ("banks, insurers, telecoms and utilities"), split it into one line per type, each with its own evidence. The founder chooses between them here; the WHO step never narrows a candidate on its own.

| Candidate | Traction | Strategy | For | Against |
|---|---|---|---|---|
| A. [one type of customer: segment, buyer, product] | None yet. Partners: [names] | First segment in the deck's market slide (slide N) | [one line] | [one line] |
| B. … | Paying: [names] | Named on the website only | … | … |
| C. … | None yet | Not in the material: my addition | … | … |

Two separate questions, one column each:
- **Traction: who buys today.** In order of strength. B2B: paying customers by name; pilots, pipeline and channel partners that sell to this customer; none yet. B2C: paying users in this segment, with the numbers the material gives (users, conversion, retention, reviews); sign-ups or a waitlist; a partner that reaches them; none yet. Say where each comes from (deck slide, website page, the founder).
- **Strategy: who the startup is building for.** What the deck's go-to-market, market sizing and roadmap put first; then what the website leads with; then segments that are your own addition.

The ICP is the best possible customer, which is not always the one who pays today: early customers can be small, opportunistic or network deals. A candidate with no paying customer yet is not a bad candidate; write "None yet", never a judgement.

**Recommending.**
- If one candidate leads on both traction and strategy, recommend it and say why in one line.
- If they point at different candidates, don't hide it and don't pick silently. Say it first, above the table: "Your paying customers are [X]. Your deck is built for [Y]." Then name the two front-runners, one on traction and one on strategy, and what choosing each would mean for the investor story (a proven but smaller customer, or a larger customer still to be proven). Say which you would take and why, in one line.

**Order of the table.** The order reads as a recommendation, so it follows the startup's own strategy:
1. first the customers named in the deck's market and go-to-market slides, in the deck's own order;
2. then the customers the website leads with, if the deck doesn't name them;
3. then customers who pay today but sit outside that strategy;
4. last, the ones the material doesn't mention: your own additions.

The founder sees their own plan first, and further down the options they may not have considered.

End with:
- "Which one do we build the ICP for? Pick a letter, or correct one."
- a **Sharpen my pick** block (format under "Sharpening"). Its questions cover the guesses that would change your recommendation, starting with, B2B: "Where is your pipeline today: which of these, and roughly how much?"; B2C: "Which of these segments signs up or pays most today, and roughly how many?"

A second kind of customer the founder also wants (a channel partner, a second product's buyer) is a **secondary target**: note it and come back to it after step 6. Never blend two customers into one ICP.

**B2B: the ICP is the account that pays.** WHO describes that company. The person who signs is named in HOW, next to the champion. End users are described where they matter, and are never the ICP themselves.

**B2C: the ICP is the person who pays.** When someone else uses the product (a parent buying for a child, a partner buying a gift), WHO describes the payer, and the user appears in WHY and HOW where they shape the purchase.

## Steps 1–5: one dimension each

For each dimension:

1. **Research the dimension** (see "Research, step by step"), within the step's budget.
2. **Draft the slide.** Fill every box for the chosen target, from the research, the master document, what the founder has told you so far, and your own knowledge of this kind of customer. Commit to a prediction where you have no source.
3. **Show the slide** in the format under "The output".
4. **End with the "Sharpen this slide" block** (format under "Sharpening").
5. **Stop.**

### Sharpening

Every step ends by showing the founder how to make the draft sharper. Present it as that, never as questions they may skip.

Write one sharpening question for every GUESS on the slide, so that each guess is covered. A question asks for a fact only the founder holds and names the guess it settles; one question may settle two related guesses. Order them by how much the answer would change the slide. The first three are the ones you put to the founder; the rest are listed under them for a founder who wants to go further.

The block, in this order and these words:

```
**Sharpen this slide** · [M] of [N] guesses
Your answers replace my guesses.

1. [specific question]
   Settles: [the line on the slide it replaces, with its GUESS mark]
2. [specific question]
   Settles: […]
3. [specific question]
   Settles: […]

Anything else wrong or missing? Tell me in your own words.
Say "next" to keep the slide as it is.

More to sharpen
4. [specific question]
   Settles: […]
5. …
```

- **[N] is the number of GUESS marks on the slide; [M] is how many of them the first three questions settle.**
- **The first three** are the questions whose answers would change the slide most. Show fewer only when fewer cover every guess.
- **Then the open line,** for any other correction or addition.
- **Then the way forward.** A founder who says "next" keeps the slide with its GUESS marks; the ones that matter come back in "How to sharpen this ICP" at step 6.
- **"More to sharpen"** lists the remaining questions, numbered on. The founder can answer any of them in the same reply. Leave the heading out when three questions cover every guess.
- At step 0 the block is titled "Sharpen my pick" and works the same way, with three differences: its questions cover only the guesses that would change your recommendation, and a question may settle the recommendation itself where no single line carries the guess; [N] counts only those guesses, and the header reads "[M] of [N] guesses behind my pick"; and it has no "next" line, because the founder has to pick.

Questions to draw from. Adapt them to the chosen target, and ask only what the master document doesn't already answer:

| Step | B2B | B2C |
|---|---|---|
| WHO | Name two or three customers, pilots or companies you are talking to: what kind of company, how many employees? | Who are your first users: age, city, job? |
| WHAT | What were your customers using before you? | What were your users doing before they found you? |
| WHY | What happened at your last customer just before they bought? What do they pay you? | What made your last users sign up that week? What do they pay? |
| HOW | In your last deal, who signed, and who pushed for it internally? How long from first meeting to signature? | How long between first hearing of you and paying? What almost stopped them? |
| WHERE | How did your last three customers first hear of you? | Where did your last users first see you? |

**Holding the standard.** A founder's correction replaces your prediction, but write it to the rules under "How to write an answer". If a correction makes a line vaguer ("all kinds of companies"), say which check it fails and offer a sharper version they can take or leave. The founder decides.

## The dimensions and their boxes

### B2B MODE

**1 THE WHO · FIRMOGRAPHICS & STRUCTURE** — _Define the physical and economic boundaries of your target account._
- **COMPANY PROFILE:** What industry/vertical exactly? What stage of growth? What geography? Be specific: "fintech" is not an answer, "Series A EU payments startup expanding from Germany into France" is.
- **COMPANY SIZE:** How many employees? What revenue range? What funding stage? Size determines budget authority, procurement complexity, and whether the problem even exists yet.
- **INTERNAL ANATOMY:** What departments and roles exist, and which don't yet? A company without a compliance officer has a very different buying motion than one that just hired one.
- **TARGET'S AUDIENCE:** Who do they sell to (B2B, B2C, enterprise, SMB)? Their customers determine their compliance burden, data sensitivity, and whether your problem is on their radar.

**2 THE WHAT · CONTEXT & EXISTING STACK** — _Before a sale can happen, understand their current environment._
- **CURRENT SOLUTIONS:** What are they using right now? Spreadsheets? A legacy tool? A junior hire doing it manually? Name it specifically: "nothing" is rarely true.
- **STATUS QUO:** Are you replacing an existing solution (churn play) or creating a new habit (new category)? These are completely different sales. Know which one you are.
- **DISCOVERY PATH:** How do they find tools like yours today? Word of mouth? VC intro? A conference? Google? Reddit? AI? Name the routes, rank them, and say which lead the purchase and which only support it; the exact searches belong to WHERE.

**3 THE WHY · PAIN, VALUE & BUDGET**
- **THE CORE PROBLEM:** What specific problem keeps them up at night? Is it one of the CEO's top 3 priorities? If not, you don't have a customer, you have a mildly interested prospect.
- **COST OF INACTION:** What happens if they do nothing? A fine? A failed fundraise? Losing a licence? Quantify it. "It's inefficient" is not a cost of inaction.
- **THE MOTIVATION:** Are they avoiding pain (risk, compliance) or capturing gain (growth, efficiency)? This determines the entire messaging frame.
- **INVESTMENT CAPACITY:** What budget line does this come from? Who can approve without board sign-off? The price must fit a mental model they already have.
- **THE BUYING TRIGGER:** What specific event makes this urgent today? A notice? A new hire? A funding round? Without a trigger, even perfect-fit customers don't move.

**4 THE HOW · DECISION LOGIC** — _Even a perfect fit can't buy if the internal structure doesn't allow it._
- **THE BUYER:** Who owns the budget and signs the contract? This person may not feel the daily pain; they evaluate on ROI and risk.
- **THE CHAMPION:** Who feels the pain every day and will fight for this internally? They run the demo, build the comparison sheet, write the memo. Without a champion, no deal moves.
- **THE FRICTION:** What are the structural deal-killers? Legal review? IT security? Data residency? Procurement cycles? How long from first meeting to signed contract?

**5 THE WHERE · BEHAVIORAL SIGNALS** — _Knowing who they are means nothing if you can't find them._
- **WHAT CONTENT DO THEY CONSUME?** Specific podcasts, newsletters, YouTube channels, LinkedIn voices. Actual names, never categories.
- **WHAT COMMUNITIES & EVENTS?** Which Slack groups, LinkedIn communities, subreddits? Which conferences do they actually attend?
- **HOW DO THEY DISCOVER & EVALUATE SOLUTIONS?** Google? AI (ChatGPT, Claude, Gemini)? Reddit? Peer recommendation? VC intro? For each: what exactly would they type?
- **WHO DO THEY TRUST?** Specific people: founders, analysts, lawyers, consultants they follow and believe.

### B2C MODE

**1 THE WHO · DEMOGRAPHICS & PSYCHOGRAPHICS** — _Profile the specific person — not just their demographics, but their identity and mindset._
- **DEMOGRAPHIC PROFILE:** Age (with a sweet spot), gender split, cities, occupation, income.
- **PSYCHOGRAPHIC PROFILE:** Mindset, what they already spend on and own, who they follow, what they track.
- **LIFE STAGE:** The milestone or moment they are in: a birthday, a new child, a new level of professional intensity, a first health marker.
- **SELF-IDENTITY:** How they describe themselves, and the labels they respond to and reject.

**2 THE WHAT · CURRENT BEHAVIOR & ALTERNATIVES** — _What is their life actually looking like in this space right now?_
- **CURRENT BEHAVIOR:** What they do today, with the products, apps and habits named.
- **STATUS QUO:** What you are replacing: a product, or a habit, or information overload?
- **DISCOVERY PATH:** How they find products like yours: a named podcaster, a friend, a Reddit thread, an ad?

**3 THE WHY · PAIN, VALUE & BUDGET**
- **THE CORE FEAR / ASPIRATION:** The fear in their own words, and the aspiration, with the split between the two if one dominates.
- **COST OF INACTION:** What doing nothing costs them, in their terms.
- **INVESTMENT CAPACITY:** What they already spend per month on this space, and what price feels proportionate.
- **THE BUYING TRIGGER:** The events that make them act now.

**4 THE HOW · DECISION LOGIC** — _One person decides — but they're not alone in the room._
- **THE DECISION PROCESS:** How long they research, where, and what makes them pay.
- **TRUST REQUIREMENTS:** The credibility markers they need, and the language that turns them off.
- **INFLUENCES & BLOCKERS:** Who else weighs in, what past experience holds them back, and the moment that converts them.

**5 THE WHERE · BEHAVIORAL SIGNALS**
- **WHAT CONTENT DO THEY CONSUME?** Named podcasts, YouTube channels, newsletters.
- **WHAT PLATFORMS & COMMUNITIES?** Named subreddits, accounts they follow, apps in their stack.
- **WHAT EVENTS OR SPACES?** Named events, places, venues.
- **HOW DO THEY RESEARCH & DISCOVER?** What exactly they type into ChatGPT, Google or Reddit, and the sources they treat as reference.
- **WHO DO THEY TRUST?** Named people, and why each one.

## How to write an answer

Before you write anything the founder reads, read `references/writing-rules.md`. It sets the voice of every message, page and slide. Run its audit on each step before you show it. Follow it silently: never mention the rules or the file to the founder.

Read the worked examples in `references/examples.md` before the first slide. They set the level of naming and specificity. They are written as short paragraphs; you write the same content as bullets.

- **Two to five bullets per box, about 50 words a box at most**, so the box fits the workshop's template slide. Each bullet one dense fact or fragment. No preamble, no running prose.
- **Narrow numbers.** Ranges tight enough to build a list of 50 and know who to call first: "20–80 employees, €1M–10M ARR", "35–42 (sweet spot: 37–39)", "4–12 weeks", "€2K–€10K/month". A range that spans an order of magnitude (2,000–30,000 employees) describes several customer types: pick the one the startup goes after first.
- **Countable WHO.** Write the company profile and size in terms a database can filter: sector, employee band, countries. Market sizing counts from them later.
- **Name things.** Industries, tools, investors, regulators, publications, podcasts, people, events, law firms: "Seedcamp, Earlybird", "Oura/Whoop", "Bird & Bird, Osborne Clarke", "Money20/20 Amsterdam".
- **Give e.g.s.** "E.g.: a neobank in Berlin, a crypto exchange in Amsterdam." One concrete instance makes a profile findable.
- **Draw the edge.** What sets this customer apart from the one next to them, including what they don't do or won't trust, each as its own plain statement ("They don't search Google for compliance software").
- **Say what role each channel plays.** A route either leads the purchase (where the search starts, who steers the shortlist and the decision) or supports it (a lookup along the way: checking a vendor someone named, finding a competitor, comparing options). Almost everyone uses search engines and AI assistants in a supporting role. Write that one of them leads only when you have a reason to, and never write that a customer doesn't use them.
- **Triggers are events** with a moment: a regulatory notice, a round closed with a condition, a first hire, a milestone birthday, a bloodwork result.
- **Geography.** Keep the market the founder or their material names. Inside it, name the countries or cities where this customer concentrates, and an initial focus if there is one ("Europe; initial focus Spain and Portugal").

### Marking what is a prediction

- **GUESS** after every number without a source, and after every unsourced claim about who buys, who decides, what triggers the purchase, what they pay and how long it takes. These are the points a founder must not take on trust.
- **UNVERIFIED** after a fact you know but did not open a source for in this session (a law's fine level, a product's price).
- Other unsourced points are your predictions and stay unmarked. Every slide ends with the line: "GUESS = my prediction, check it. Sources are in the working file."
- A founder's answer removes the mark.
- A quote is verbatim only if you read the page's own text; otherwise write PARAPHRASE.

## Step 6: the full ICP

Compress the five slides into the full ICP slide (format below) and show it with **How to sharpen this ICP**: the GUESS points that would change the ICP most if they were wrong, most important first, at most six. For each, one action the founder can take this week:
- a number to check, and where ("your CRM: how many pilots have under 1,000 employees?");
- a question to ask three customers ("who signed the purchase order?");
- something to bring back ("your last two lost deals and why they were lost").

Ask: "Approve this as your ICP, or change something?"

On approval:
- write the Export step, `8-export.json` (type `export` in `schema.md`): the ICP slide as approved (the five dimensions, each a heading with its lines) and the secondary target if noted, word for word as approved; rebuild and say in one line that the Export tab has it ready to copy into their Google Doc;
- write the full ICP slide and the sharpening list into the ICP section of `mes/startup.md`, with the date and a link to `mes/icp/slides.md`;
- if a secondary target was noted, offer it in short form, in its own mode: B2B as company type, geography, buyer, champion, motivation; B2C as who they are, life stage, trigger, what they pay, where to find them; five lines;
- end there. Don't point to the next exercise: each exercise of the sprint runs in its own session.

## Research, step by step

Research fills in and checks; the founder's corrections still decide. Each step researches its own dimension only, within its budget, and logs every search and source in `mes/icp/working.md`.

| Step | B2B: what to research | B2C: what to research |
|---|---|---|
| 0 Target | Who the named customers and partners are (sector, size, what they bought), and one or two facts that separate the candidates. | How large each segment is in the named countries, and what the startup's own numbers say per segment (users, reviews, waitlist). |
| WHO | The companies that fit: how many there are, how big the named examples are, which rules they fall under, how the team around the problem is organised. Job ads for the role that does the painful work show that anatomy. | The people who fit: how many there are in the named countries (national statistics, Eurostat), where they live, what they already buy, and the words they use for themselves in reviews, Reddit threads and comments. |
| WHAT | What these companies use today, from vendor documentation, case studies, community forums and reviews of the current solution. | What they use and do today, from app store, Trustpilot and Amazon reviews of the products they use now, and the habits they describe on Reddit and in forums. |
| WHY | A source for every figure and fact in the problem and the cost of inaction (a fine level, a ticket share, a breach cost), and the date of every trigger. | A source for every figure behind the fear or aspiration (a health statistic, a cost), what people spend in this space, and the date or season of every trigger. |
| HOW | How this kind of company buys: procurement and regulatory steps a vendor must pass, typical cycle length, the roles involved. | How they decide: the review sites and people they check, the trial and refund norms of the category, and what reviewers say made them hesitate or buy. |
| WHERE | Every name: that the podcast, newsletter, community and event exists and is active, with a date where there is one. Then run the searches this customer would type, and report what comes up and whether the startup or its competitors appear. | Same as B2B. |

- **A dead or unreachable source:** swap a dead name for a live one of the same kind; never invent one. If a site blocks you, say so in one line and move on. Without web tools, mark each name UNCHECKED.
- **Optional connectors,** never required: a review scraper (Apify, Bright Data) for G2, Capterra, Trustpilot and app stores; Apollo to run the WHO filters and count the people and companies that match.
- **Where research contradicts something the founder told you,** list it under "To check"; don't overwrite the founder.
- **Public facts about the startup itself** that the research turns up (funding, team size, countries, customers named in the press) go into "Found along the way" in `mes/startup.md`, each with its source.

**Keep the research behind the slide.** Log what you checked in `working.md`: each line you confirmed, corrected or could not reach, with its source. Don't show that list to the founder. The slide carries the result: a confirmed line has no mark, and the marks show what is still open. Only a page you opened confirms a fact. A fact you know, or one you saw only in a search result's summary, stays UNVERIFIED.

## The output

**`mes/icp/slides.md`: the slides.** The primary target slide, then one slide per dimension in the workshop format:

```
B2B MODE · 1 THE WHO · FIRMOGRAPHICS & STRUCTURE

COMPANY PROFILE
- [dense fact or fragment]
- [dense fact or fragment] (GUESS)

COMPANY SIZE
- […]

INTERNAL ANATOMY
- […]

TARGET'S AUDIENCE
- […]

Define the physical and economic boundaries of your target account.
GUESS = my prediction, check it. Sources are in the working file.
```

Use the mode, number, dimension, subtitle, box labels and closing line from the lists above, exactly as written there. WHY has no closing line.

Then the full ICP slide: one line per dimension, short fragments separated by " · ":

```
B2B MODE · FULL ICP · [PRODUCT]

1 WHO    [fragment] · [fragment] · …
2 WHAT   […]
3 WHY    […] · Trigger: […]
4 HOW    Buyer = […] · Champion = […] · Friction: […]
5 WHERE  […] · Trusts: […]
```

Keep the numbers, the names, the trigger, the edge and the GUESS marks.

**`mes/icp/working.md`: the notes.** The progress line; the candidates and why each was ranked as it was; per slide, the source of every sourced point (founder, website page, deck slide, or link) and the founder's corrections; the searches run; "To check".

**`mes/startup.md`** receives only the full ICP slide, the sharpening list and the link to the slides.

**`mes/page/steps/*.json` and `mes/icp.html`: the page.** One JSON file per step and the page built from them (see "The page").

**No file access** (a plain chat): keep the approved slides in the conversation, and at step 6 output one markdown block with all slides and the ICP section for the founder to save.

**Files that last.** In Claude Code the files stay in the founder's project folder, and every later exercise reads them there. In Claude.ai, ChatGPT or another chat app, files written during a chat are gone when the chat ends. There, when this skill finishes, give the founder `mes/startup.md`, `mes/icp/slides.md` and `mes/icp.html` to download, and ask them to add the .md files to the Project they work in, so the next exercise, in a new chat, can read them.

## Checks before showing a slide

From the workshop's three mistakes:
1. **The wrong customer:** B2B: is this the account that pays, with the pain level, budget and authority to buy? B2C: is this the person who pays, with the pain or wish, the money and the moment to act? B2B2C and marketplaces: is this the side that was picked, with the other side kept as the secondary target?
2. **Everyone at once:** does it describe one customer type, or several blended together?
3. **Not specific enough:** could someone build a list of 50 from this and know who to call first?

And:
4. Every box is filled.
5. Numbers and names on every slide; ranges narrow.
6. The trigger is an event, with a moment.
7. B2B: buyer and champion are named as roles, and may be different people. B2C: when payer and user differ, WHO describes the payer.
8. WHERE has names, never categories.
9. Every GUESS and UNVERIFIED mark is in place.
10. The step ends on its question, and nothing from the next step is on the screen.
11. The step's page file is written and the page is rebuilt.

## Rules

1. **The skill does the heavy lifting; the founder does the judging.** Every slide is a draft until the founder has corrected it.
2. **One step per turn.**
3. **Every number has a source the founder can open, or it is marked.**
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck, ICP workshop. Part of the Market Engineering Sprint by Cristobal Alonso and Gilles De Clerck.
