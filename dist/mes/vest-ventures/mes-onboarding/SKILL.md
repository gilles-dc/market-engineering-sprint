---
name: mes-onboarding
description: Front door of the Market Engineering Sprint. Takes the startup's website and investor deck, asks the founder only what those leave open, and writes mes/startup.md, the master document every sprint exercise reads and writes its deliverable back to. On a return visit it reads the document and says which exercise is next. Use when a founder starts the sprint, asks where to begin, which exercise is due, or wants to update their starting information.
---

# Onboarding: the Market Engineering Sprint

The sprint builds a startup's investor storyline one exercise at a time: ICP, problem, FROM–TO, why now, value proposition, category, competitive matrix, competitor table, market size, USP, and the final presentation. Every exercise starts from the same master document, `mes/startup.md`. This skill writes it.

## 1. Look for the master document

Look for `mes/startup.md` (also check the project root, the Project's files, or a file attached to the conversation).

- **It exists:** go to step 5.
- **It doesn't:** start with step 2.

## Before you write

Read `references/writing-rules.md` before you write anything the founder reads, and run its audit on each message and on the master document before you show them. Follow it silently: never mention the rules or the file to the founder. The fixed opening message in step 2 stays as written.

## The page

The founder follows the sprint on a page, `mes/icp.html`. The page system sits in a `page` folder: inside this skill's own folder when the skill was uploaded on its own (`page/` next to this file), otherwise in the plugin, two levels up (`../../page/`). Use whichever exists. It holds `schema.md` (the data each step writes), `build.py`, the template and the looks. Read `schema.md` before you write a step file.

Build it with `python3 <page folder>/build.py <path to the founder's mes folder>`. The first time, show `mes/icp.html` in a preview pane if your environment has one. Otherwise tell the founder in plain words that their sprint is on a web page they can open in their browser: give its full path as a `file://` link, and say to refresh the page after each step. If you can run the system's open command, also open it for them. If you can't run Python or write files, skip the page without comment: the chat carries everything.

## 2. Ask for the website and the deck

Send one message, in these words or close to them:

> This sets up your Market Engineering Sprint. I'll read your website and investor deck and write one master document. Every exercise in the sprint reads it and writes its result back into it. It takes about ten minutes.
>
> To start, I need two things:
> 1. Your website (link)
> 2. Your investor deck (upload a PDF or PPTX, or a link I can open)

Before you send it, build the page: with no step files yet it shows the get-started page, which says the same two things. Ask for nothing else yet, and stop. If one of the two is missing from the reply, ask for it once more and explain that every exercise reads it. If it is still missing, carry on with what the founder gave and say in one line that the drafts will be thinner.

## 3. Read them, then come back with what is still open

- **Website:** read the homepage, the product and pricing pages, the solutions, use-case or industry pages, the customers or case-study page, and the about page. Take the product, the customers and partners named (logos included), the price, the markets and the languages the site is written in.
- **Deck:** read every slide. If a link doesn't open (a private Google Slides or Drive link), ask for a PDF export.

From the two, fill these fields, each with its source (website page or slide number):

- the problem the startup solves;
- the product and its value proposition;
- the business model and price;
- the countries or region it sells in;
- its biggest competitors, by name;
- how it finds customers today;
- its stage: number of customers, revenue, the round being raised.

Don't work out who the product is for: the ICP exercise proposes the candidate customers and the founder picks there.

Then send one message: say what you read, and ask only about the fields that are still empty or half-filled. Name each by what it is, say what the material does give, and say what answer would be enough. Add that skipping is fine. Stop and wait for the reply; write nothing yet.

Where the deck and the website say different things, keep each and note the difference in one line. Never resolve it yourself.

## 4. Write the master document

Write `mes/startup.md` from `references/startup-template.md`. It is a hub: short, and it links to each exercise's own folder.

- **Starter:** one line per field. The founder's own words where they answered an open question; otherwise what the website or the deck says, with the source; "Not stated" where they skipped. Exercise skills never rewrite a founder's answer.
- **Found along the way:** empty at the start. Any exercise skill adds public facts it finds here (funding, team size, countries, customers named in the press), each with its source.
- **One section per deliverable**, empty, in sprint order. Each exercise skill writes its final deliverable there and links to its folder, `mes/<exercise>/`, where its slides and notes live.

If you can't write files (a plain chat), output the document as one markdown block and ask the founder to save it, or to add it to their project.

**Files that last.** In Claude Code the files stay in the founder's project folder, and every later exercise reads them there. In Claude.ai, ChatGPT or another chat app, files written during a chat are gone when the chat ends. There, when this skill finishes, give the founder `mes/startup.md` and `mes/icp.html` to download, and ask them to add the .md file to the Project they work in, so the next exercise, in a new chat, can read it.

Then write `mes/page/meta.json` (the startup's name) and `mes/page/steps/0-start.json` (what you read, what you found per field, where the deck and the website differ, and the fields still open as its sharpening items), and build the page.

Then show the founder a short summary of the Starter, one line per field, and the next step: "Next: ICP. Run `/mes-icp`."

## 5. Returning: where are you in the sprint?

Read `mes/startup.md`. Say in a few lines which deliverables are filled and which exercise is next, from the table below. Ask whether anything in the Starter has changed (a new deck, new customers, a new price); if so, update the Starter and say which filled sections it affects.

If the founder brings feedback from a session on an earlier exercise, send them to that exercise's skill with the feedback.

## The exercises

| Day | Exercise | Skill | Writes to |
|---|---|---|---|
| Before the sprint | ICP | `icp` | ICP |
| Day 1 | Problem statement | `problem` | Problem statement |
| Day 1 | FROM–TO table | `from-to` | FROM–TO |
| Day 1 | Why now | `why-now` | Why now |
| Day 2 | Value proposition | `value-proposition` | Value proposition |
| Day 2 | Category | `category-definition` | Category |
| Day 2 | Competitive matrix | `competitive-matrix` | Competitive matrix |
| Day 3 | Market size | `market-sizing` | Market size |
| Day 3 | Competitor comparison table | `competitive-analysis` | Competitor table |
| Day 3 | USP | `usp` | USP |
| Final | Investor storyline | `investor-storyline` | Storyline |

If a skill isn't installed yet, say so and ask for the exercise brief from the kickoff. Never invent a method for it.

## How every sprint skill works

1. **Read the hub**, `mes/startup.md`: the Starter, Found along the way, and the deliverables already filled. Open another exercise's folder only when you need its detail.
2. **Work in steps.** Where an exercise has parts or a choice to make, do one step per turn: show the step's output, end on its question, stop. Show the options you considered and which you recommend, so the founder can pick another.
3. **Research, predict, then offer sharpeners.** Each step researches its own part, within a few minutes, and logs what it checked in its working file; the founder sees the result on the slide. Draft from that research, the material and your own knowledge of the market. End each step with a "Sharpen this" block: one specific question per guess, for facts only the founder holds, each naming the guess it settles. Put the three that matter most up front and list the rest under them. Then an open line for anything else wrong or missing, then how to move on. Present it as the way to make the output sharper.
4. **Write by the writing rules.** Each skill carries `references/writing-rules.md`; read it before writing and follow it silently. The founder never sees the rules, only the result.
5. **Mark predictions.** GUESS after an unsourced number or an unsourced claim the deliverable depends on; UNVERIFIED after a fact you did not open a source for. Keep the source of every sourced point in `mes/<exercise>/working.md`.
6. **End with "How to sharpen":** the guesses that matter most, each with the one action that would settle it (a number to check, a question to ask customers, a document to bring back).
7. **Guide the founder with a page.** Every exercise shows its steps on a page: a stepper, the current step's output, and the sharpening block in a bar at the bottom. An exercise that follows a workshop takes the workshop's steps; one the founder does on their own time has fewer. The page system and its data format are in the plugin's `page` folder.
8. **Write back.** The final deliverable the founder approved goes into its section of the hub, with the date and a link to the exercise's folder. Slides, versions and notes stay in the folder. Never change a founder's answer in the Starter or another exercise's section.

## Rules

1. **The skill does the heavy lifting; the founder does the judging.** Every output is a draft until the founder has read it, challenged it and chosen it.
2. **Every number has a source the founder can open**, or it is marked.
3. **Nothing is sent, published or shared without the founder's approval of the exact action.**

## Credits

Market Engineering Sprint by Cristobal Alonso and Gilles De Clerck.
