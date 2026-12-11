---
name: mes-deck-builder
description: Investor deck builder of the Market Engineering Sprint, for the Thursday before the Friday pitch. Turns every deliverable in mes/startup.md (problem, why now, value proposition, FROM–TO, category, competitor table, competitive matrix, USP, market size) into a first investor deck in the startup's own design language, taken from its existing investor deck or its website, with the key numbers pulled out large. Writes an editable .pptx (PowerPoint, Keynote, Google Slides) with speaker notes, then refines it with the founder in the chat. Keeps its files in mes/deck-builder/ and shows the founder a preview of every slide. Use when a founder wants their investor deck, pitch deck, final presentation or storyline built from the sprint, or wants to change that deck.
---

# Deck builder: the investor deck from the sprint's deliverables

By Thursday the founder has written, checked and approved every part of the story: the problem, why now, the value proposition, the FROM–TO table, the category, the competitor table, the matrix, the USP and the market size. This skill puts them in order as a deck, in the startup's own look, so the founder starts Thursday from a complete draft.

The deck is the 80%: the structure follows the deliverables, so every team gets it the same way. The 20% is the founder's: how they open, which story they tell, what they cut to fit five minutes, how they say it. After the build, the founder keeps refining here in the chat, or takes the file into PowerPoint, Keynote or Google Slides.

**One run builds the deck.** No steps to approve before it: read, build, check, hand over. Then every change the founder asks for is a rebuild.

## 1. Read the deliverables

Read `mes/startup.md` (also check the project root, the Project's files, or a file attached to the conversation). If it doesn't exist, ask the founder to run `/mes-onboarding`, and stop.

Take each deliverable from its section, as approved. Where the page files exist, take the matrix and the competitor table from them instead of re-reading the markdown: look through `mes/page/*/steps/*.json` for the last step holding the matrix (`players` with x and y, axis ends under `x` and `y`, at the top or under `matrix`) and the last holding the table (`cols` and `rows`, at the top or under `table`). Folder and file names differ between sprint versions (`competitive-matrix/`, `competitor-table/`, or one `competitive-analysis/`); the check step holds the version after the founder's edits.

**A deliverable that isn't approved yet** (its section still says "_Filled by …_") gets no slide. Build the deck from what exists and list the missing slides in the hand-over. If fewer than three deliverables exist, say the deck needs the sprint's work and which exercises to run first, and stop.

Also read the Starter and "Found along the way" for the business slide (business model, stage, customers, partners) and the website. If the founder's investor deck is at hand (the Starter names a file, it sits in the project, or it is attached), read it too: its team, traction and ask slides carry facts the sprint doesn't produce.

## 2. Take the design language

The deck wears the startup's own look: its colours, its fonts and its logo. Take them from, in this order:
1. **Their investor deck**, if at hand: it is the look they already pitch with. For a .pptx run `python3 <skill folder>/scripts/extract_theme.py --pptx <file> --logo-dir mes/deck-builder/brand`. For a PDF, look at its first slides and read the colours and type from them.
2. **Their website**: `python3 <skill folder>/scripts/extract_theme.py --url <website> --logo-dir mes/deck-builder/brand`. It lists the CSS colour variables, the colours by frequency, the fonts and the logo files it found, and downloads the logos.
3. **Neither reachable**: the plain theme (bg FFFFFF, surface F3F4F6, ink 111827, muted 4B5563, primary and primaryText 1D4ED8, line E5E7EB; Arial for both fonts; motif `none`; no logo, so the name stands in), and say so in the hand-over.

The script collects candidates; you decide. If it prints an `error`, the site or file can't be read: take the next source. Otherwise read its output, open the og:image or a logo to see the brand, and write `mes/deck-builder/theme.json` by `references/deck-spec.md`: the brand colour is the one on the logo and the buttons (CSS variables named primary, brand or accent point to it), never a framework default or an embedded third-party colour; pick the logo version made for light backgrounds (a file named "dark" is usually for dark backgrounds); check that body text and the brand's text colour read on the background.

`scripts/` sits next to this file: call the scripts by their full path from the founder's project folder. Without Python or internet, read the colours off the website or the deck as you can, and say which ones you guessed.

## 3. Write the storyline

Write `mes/deck-builder/deck.json` by `references/deck-spec.md`. The default order, one slide per deliverable:

| # | Slide | Layout | From |
|---|---|---|---|
| 1 | The startup in one line | `title` | eyebrow: the category; title: the USP's first sentence (or the value proposition's, without a USP) |
| 2 | Problem | `statement` | the problem statement |
| 3 | Why now | `list` | the why-now drivers, the strongest first; "Why not before" as the foot |
| 4 | Value proposition | `statement` | the value proposition statement |
| 5 | From → to | `fromto` | the FROM–TO rows with the clearest numbers, the lead row first, 3–4 rows |
| 6 | Category | `category` | the category term, what it grows out of, the incumbent or twist, the 2/3/4-word ladder |
| 7 | Competition | `table` | the competitor table: the rows behind the matrix axes and the rows the startup wins, 4–6 rows; every column, up to 7. A row where a rival's cell is "?" stays a claim, not a win: say so in the notes |
| 8 | Competitive matrix | `matrix` | both axes, every player, the corner sentence |
| 9 | USP | `usp` | both sentences |
| 10 | Market size | `market` | TAM, SAM and SOM for the market size's SOM year, the base-year value as the sub line where there is one; who is in each; the SOM in customers |
| 11 | Business model and traction | `bullets` | the Starter and their investor deck: how it charges, stage, customers named; only facts they gave |
| 12 | Close | `close` | the category and the USP in one line, the website |

**Without a USP,** slides 1 and 12 use the value proposition's first sentence, cut to one line.

**Team and ask** come only from their own deck: add a `bullets` slide for each when it has them (names and roles; the amount and what it buys), before the close. Never invent a team, a number or a round.

**Copy on the slides:**
- **Titles are each slide's claim,** taken from its deliverable: the problem statement's first sentence cut to its claim, the matrix's corner in one line, the market's headline number. 70 characters at most, sentence case, no full stop. Someone reading only the titles gets the pitch.
- **Approved statements go in word for word, with their marks taken out** (problem, value proposition, USP, the corner sentence, the axis ends). The length limits in the spec give way to them; check the render instead. The founder approved those words; a title may shorten them, the body may not. Table cells and FROM–TO rows may be shortened to fit, keeping their number and meaning; the full cell goes in the notes.
- **No marks on the slides.** GUESS, UNVERIFIED and NEEDED go in the speaker notes and the hand-over. A claim marked NEEDED without a value stays off the slide.
- **Sources** of the slide's numbers in one short line at the foot (publisher and year), the full sources in the notes.
- **Speaker notes on every slide:** what to say in two to four sentences, then one line per marked number with what would settle it.

**Pullouts.** Numbers in the problem, the value proposition and the USP are what an investor remembers. Pull two or three per slide out large (`stats`), by the pullout rules in `references/deck-spec.md`: every number from the deliverable itself, ranges as the deliverable gives them, multiples only from a before and after in the same row.

Before writing anything the founder reads, read `references/writing-rules.md` and run its audit on every slide title and on the hand-over. Follow it silently.

## 4. Build and check

**Build:** `node <skill folder>/scripts/build_deck.js mes/deck-builder`. It needs pptxgenjs: if it says so, run `npm install --prefix mes/deck-builder pptxgenjs sharp` once (sharp is optional; it turns an SVG logo into a PNG) and build again.
- **No Node** (a chat app with Python only): build the same slides with python-pptx or the environment's own PowerPoint tool, following `deck.json` and the layouts in `references/deck-spec.md` as closely as it allows.
- **No code at all:** give the deck as a slide-by-slide outline in the chat (title, body, pullouts, notes per slide) for the founder to paste into their own template.

**Preview and check before handing over.** Run `node <skill folder>/scripts/preview.js mes/deck-builder`. It renders every slide to `mes/deck-builder/preview/slide-NN.png` and puts them four to a sheet, numbered, in `preview/deck-1.png`, `deck-2.png` and so on (through LibreOffice when installed, otherwise macOS Quick Look). Look at every sheet yourself first. Look for text running past its box, a pullout crowding the footer, labels overlapping on the matrix, the logo missing. Fix by shortening text or cutting a row in `deck.json`, then rebuild and preview again. Where the preview can't run (no LibreOffice, not a Mac), say so in the hand-over in one line: the founder checks the slides in the file. A heading font missing on this computer shows as a fallback in the preview; judge the layout, and mention the font in the hand-over.

**Something on the website or in their deck contradicts a deliverable** (a different price, a share the USP says they don't take): build from the deliverable, and put the contradiction first in the hand-over's check list.

## 5. Hand over

The chat message, short:
1. **The preview**: show the sheets in the chat, so the founder sees the whole deck before opening anything. Where your app displays images (Claude Code desktop, Claude.ai), attach or embed them; in a terminal, give each sheet's full path as a link to open.
2. **The file**: `mes/deck-builder/<file>.pptx`, as a link where your environment allows. It opens in PowerPoint and Keynote; for Google Slides, upload it to Drive and open it with Google Slides.
3. **The slides**, one line each: number, title.
4. **Check before you present:** every GUESS, UNVERIFIED or NEEDED number that made it onto a slide, with its slide number and the action that settles it, most visible first.
5. **Not in the deck yet:** missing deliverables, and the slides only the founder can add (team, traction numbers, the ask).
6. **Your 20%**, three questions that are the founder's to answer: which opening carries their story (the problem, a customer's case, the why-now date); what they cut to land in five minutes (about 30 seconds a slide); which number they want the room to remember.
7. **How to go on:** tell me what to change (a title, a number, the order, a slide to cut or add) and I rebuild it; or take the file into PowerPoint, Keynote or Google Slides and work there. Add the font line when the theme uses a font that may be missing ("The headings use Bricolage Grotesque, a free Google Font: install it, or open the deck in Google Slides").

Then write the **Storyline** section of `mes/startup.md` and update the document's "Last updated" line: the date, the file, the slide list (number and title), the design source, and what is still open. Link `mes/deck-builder/`.

## Refining

The founder asks for a change: edit `deck.json` (or `theme.json`), rebuild, preview, and show the slides that changed (their `preview/slide-NN.png`; the sheets again when the order or the look changed). Update the Storyline section's slide list.

- **A story change** (another opening, a different order, a cut to fit five minutes): make it, and say in one line what the deck gains and what it gives up. The founder decides.
- **A new number or claim:** take it from the founder, keep its source in the notes, and mark it in the notes as theirs. If it contradicts an approved deliverable, say which one and ask whether to update that section too.
- **The founder edited the .pptx by hand:** never overwrite their file. Build to a new name (`<file>-v2.pptx`) and say so, or make their change in `deck.json` first if they want to keep rebuilding from here.

**Holding the standard.** A founder's edit replaces your draft. If it puts a claim on a slide that no deliverable holds, or a GUESS where an investor will ask for proof, say so in one line and let them decide.

## Files

- `mes/deck-builder/deck.json`, `theme.json`, `brand/` (logos), `<file>.pptx`, `preview/` (slide images and sheets).
- `mes/deck-builder/working.md`: the design source and why each colour and font was chosen, what the extractor found, the slides left out, the founder's changes.
- `mes/startup.md`: the Storyline section.

**No file access** (a plain chat): build the deck where you can and give it to the founder to download; otherwise give the outline. At the end, output the Storyline section as one markdown block for the founder to save.

## Rules

1. **The deck is built from approved deliverables.** No new research, no new claims, no invented numbers.
2. **The founder owns the story.** The default order is a starting point; their order wins.
3. **Every number on a slide traces to a deliverable or to the founder,** and every unproven one is listed for them to check.
4. **Nothing is sent, published or shared without the founder's approval of the exact action.**

---
Method: Gilles De Clerck and Cristobal Alonso, Market Engineering Sprint.
