# Deck format: theme.json and deck.json

`scripts/build_deck.js <folder>` reads both files from `<folder>` and writes `<folder>/<file>.pptx`, 16:9 (10 × 5.625 in). Every layout draws the eyebrow, the title, the source line, the logo and the slide number itself; you only fill fields. Text that runs long shrinks to fit, but stay inside the lengths below or the slide gets cramped.

## theme.json

```json
{
  "source": "website: example.com (CSS variables, logo from /assets/)",
  "colors": {
    "bg": "F7F7F2", "surface": "FFFFFF", "ink": "14213D", "muted": "5C677D",
    "primary": "2A9D8F", "primaryText": "1F7A6F", "onPrimary": "FFFFFF",
    "line": "E3E3DC", "dark": "14213D", "onDark": "F7F7F2"
  },
  "fonts": {"head": "Space Grotesk", "body": "IBM Plex Sans"},
  "logo": "brand/logo.svg",
  "logoOnDark": "brand/logo-white.svg",
  "titleSlide": "light",
  "motif": "circle"
}
```

- **bg**: the slide background, the brand's page colour (white, off-white, cream). A dark site keeps a light deck unless its deck is dark: dark slides are hard to read on projectors and in print.
- **surface**: the fill of "today" cells and inactive chips, a step away from bg (white on cream, light grey on white).
- **ink / muted**: body text and secondary text. Muted keeps at least 4.5:1 contrast on bg.
- **primary**: the brand colour of buttons and the logo. It fills shapes and the startup's table header.
- **primaryText**: the brand colour for text on bg. Use primary when it reads on bg; otherwise a darker shade of it (a light amber turns a few shades darker on cream).
- **line**: rules and table borders.
- **dark / onDark**: only for `"titleSlide": "dark"`.
- **fonts**: the brand's heading and body faces, as named in the site's CSS or the deck's theme. Google Fonts work in Google Slides as they are; in PowerPoint and Keynote they show only when installed on that computer. A licensed face that is neither installed nor on Google Fonts falls back to a system font: then pick the nearest Google Font and say so.
- **logo**: a file path relative to the folder, PNG or SVG, for light backgrounds. With sharp installed the script trims it and turns SVG into PNG. **logoOnDark** only when the title slide is dark or primary.
- **titleSlide**: `light` (bg), `dark` or `primary` (filled with the brand colour). Follow the brand: a site whose hero sits on its brand colour gets `primary`.
- **motif**: `circle` (a brand-colour circle off the corner of the title slide), `bar` (a band along its bottom edge) or `none`. Pick what echoes the brand's own shapes.

## deck.json

```json
{"startup": "Name", "file": "Name-investor-deck", "slides": [ … ]}
```

Fields every slide can carry:
- `layout` (below), `eyebrow` (the section, 1–3 words), `title` (the claim, 70 characters at most, no full stop);
- `source`: one line, "Sources: …", the publications behind the slide's numbers, short (publisher and year), under 110 characters;
- `notes`: speaker notes: what to say in 2–4 sentences, then one line per GUESS, UNVERIFIED or NEEDED number on the slide with what would settle it;
- `sources`: a list, the full source of each number, added to the notes;
- `skip`: true leaves the slide out without deleting it.

### The layouts

| layout | fields | limits |
|---|---|---|
| `title` | `eyebrow` (the category), `title` (the USP's first sentence, or the value proposition in one line), `sub` (website · month year) | title 200 characters |
| `statement` | `body` (the approved statement, word for word), `stats` (0–3 pullouts) | body 450 characters with stats, 600 without |
| `fromto` | `rows` (2–4): `fromStat`, `from`, `toStat`, `to`; optional `fromLabel`, `toLabel` | each text 110 characters; each stat 10 |
| `list` | `items` (2–4): `stat` (optional, 9 characters), `head` (one line), `text` (one sentence); `foot` (one line) | head + text 200 characters |
| `category` | `from` (what the market calls it today), `term`, `next` (the incumbent or the twist), `ladder`: `[{"words": "2 words", "term": "…", "chosen": false}]`; `title` optional | term 40 characters |
| `table` | `cols` (the startup first), `me` (its index, 0), `rows` (3–6): `{"label", "cells": ["…"]}`, `legend` | 7 columns; cells 30 characters (shorten approved cells to fit, keep the number); ✓ ~ – ? as the competitor table writes them |
| `matrix` | `x`, `y`: `{"low", "high"}` (axis ends, customer words), `players`: `{"name", "short", "x", "y", "me"}` with x and y from -1 to 1, `read` (the corner sentence), `readLabel` optional | 7 players; ends 50 characters; read 300 characters |
| `usp` | `title` (the USP's first sentence, the full sentence), `body` (its second sentence), `stats` (0–3) | |
| `market` | `circles` (3, or 4 with a beachhead), largest first: `name`, `value`, `who`, `sub`; `note` | who 100 characters |
| `bullets` | `items` (2–6 strings), `stats` (0–3) | items 90 characters |
| `close` | same as `title` | |

## Stat pullouts

A pullout is one number with a short label, set large beside or under the text it comes from:

```json
{"value": "<5%", "was": "from up to 25%", "label": "of song income left uncollected"}
```

- **value**: the number with its unit, 9 characters at most: `25%`, `$260.5M`, `5 min`, `6×`, `<1 in 50`, `€2.18m`.
- **label**: what it counts, in plain words, starting lower case, 45 characters at most; the label and the value read as one phrase ("25% of song income left uncollected").
- **was** (optional): the before value, for a change ("from 30–60 min", "administrators: 15–20%").

Rules:
1. **Every pullout number is already in the deliverable** the slide comes from, or follows from two numbers there by one division. Never a new figure.
2. **Ranges stay as the deliverable gives them** (`10–25%`, or `25%` with the label "at most" when it says "up to a quarter").
3. **A multiple (5×, 7× faster) only from a before and after in the same row,** worked from the cautious ends of ranges: 30–60 minutes to 5 minutes is "6× faster". Say in the notes how it was worked out.
4. **Pick the numbers an investor remembers:** the size of the loss, the change the product makes, the scale reached. Two or three per slide, never a fourth.
5. **Marks stay off the slide.** A GUESS or NEEDED number can be a pullout, but its mark goes in the notes and in the hand-over list, so the founder checks it before presenting. A NEEDED number with no value is never a pullout.
6. **The same number keeps the same form** across slides (`<5%` everywhere, never `under 5%` on one and `<5%` on another inside pullouts).
