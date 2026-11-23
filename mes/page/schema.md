# The page: one JSON file per step

The founder follows the exercise on a page, `mes/icp.html`, built from one JSON file per step. Write a step's file when you show that step, and write it again when the founder's reply changes it. Then build the page:

`python3 <this folder>/build.py <path to the founder's mes folder>`

- Step files go in `mes/page/steps/`: `0-start.json`, `1-target.json`, `2-who.json`, `3-what.json`, `4-why.json`, `5-how.json`, `6-where.json`, `7-full.json`.
- `mes/page/meta.json` holds the startup's name and, once picked, the target: `{"startup": "<startup name>", "target": {"letter": "<letter>", "text": "<the chosen candidate in one line, as on the slide>"}}`. `/mes:onboarding` writes the name; `/mes:icp` adds the target.
- Every text value is exactly what the founder reads for that step: same words, same marks. Marks stay inline: `(GUESS)`, `(UNVERIFIED)`.
- Valid JSON, UTF-8. The build stops and names the file if one is not valid.
- With no step files yet, the build writes the get-started page.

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
