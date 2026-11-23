# mes: the Market Engineering Sprint as skills

Founders run it in their own AI tool. Each exercise of the sprint is one skill.

## Skills

| Skill | What it does | State |
|---|---|---|
| `/mes:onboarding` | Asks for the website and the investor deck, reads both, asks only what they leave open, writes the master document `mes/startup.md` | built, tested |
| `/mes:icp` | The ICP workshop as a wizard: pick the target, then WHO, WHAT, WHY, HOW, WHERE, then the full ICP | built, tested |
| `problem`, `from-to`, `why-now`, `value-proposition`, `category-definition`, `competitive-matrix`, `market-sizing`, `competitive-analysis`, `usp`, `investor-storyline` | The other exercises | not built |

## How every skill works

- **Steps.** One step per turn; each ends on a question. A workshop exercise takes the workshop's steps; an exercise founders do on their own time has fewer.
- **Research inside every step,** a few minutes each, logged in the exercise's working file. The founder sees the result on the slide.
- **Marks.** `GUESS` for the skill's predictions, `UNVERIFIED` for facts it could not open a source for.
- **Sharpening.** Every step ends with "Sharpen this slide": one question per guess, three up front, the rest under them, then an open line for anything else.
- **Writing rules.** Each skill carries `references/writing-rules.md` and follows it silently. The founder never sees the rules.
- **The page.** Every step is shown on `mes/icp.html` in the founder's project.

## The page system: `page/`

| File | What it is |
|---|---|
| `schema.md` | The JSON each step writes to `mes/page/steps/` |
| `build.py` | `python3 page/build.py <founder's mes folder>` writes `mes/icp.html` |
| `template.html` | Layout and behaviour: stepper, step views, the sharpening bar |
| `themes/*.json` | One look per accelerator: colours, fonts, corners, bullet style, the name in the top left |
| `config.json` | Which look this copy of the plugin uses: `{"theme": "default"}` |
| `empty.json` | The get-started page, shown before the founder has given anything |

**A new accelerator:** copy `themes/default.json`, change its values, and set its name in `config.json`. A founder's project can override the look with one line in `mes/page/theme.txt`.

**Looks so far:** `default` (the proposal deck's look) and `vest-ventures`.

## What a founder's project holds

```
mes/startup.md          the master document (hub)
mes/icp/slides.md       approved slides
mes/icp/working.md      progress line, sources, searches, the step that is waiting
mes/page/steps/*.json   one file per step
mes/page/meta.json      startup name and chosen target
mes/icp.html            the page
```

## Not done yet

- Navigation above one exercise (from ICP to problem and on).
- The other ten skills.
