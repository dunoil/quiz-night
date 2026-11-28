# QUIZ NIGHT: Twelve teams, one chalkboard

A Hyper Elements template kit for a fictional pub quiz league.
**One league file** (`src/data/league.ts`), twelve teams, each
with its captain, its table, its members and its score in each of
the eight rounds, renders everything the league publishes that
night: the team emails, the public league page, the printed
scoresheets as a real PDF, and the team cards, from **one theme**
and **one set of shared components**.

![QUIZ NIGHT overview, the same league night as a team email, a league page, a scoresheet and a team card](docs/overview.png)

*Every screenshot in this README is a photograph of a real render
(`npm run render` + `npm run shots`): if it is pictured, it was rendered.*

**Measured on the demo run (28 Nov 2026):** one league file → **12
personalised team emails** (each captain's own team first,
position computed from the file), a **12-page scoresheet PDF** (one A4
scoresheet per team, with its round-by-round scores, the house rules
and a signature line), **12 team cards** (one per team), gate at **0
errors, 0 warnings**, batch in **9.6s**. Reproduce it: `npm run check
&& npm run make`, then read `out/checks.json` and `out/batch.json`.

| The team email (600px) | The league page (desktop) | The league page (mobile) |
|---|---|---|
| ![Team email](docs/email.png) | ![League page, desktop](docs/page-desktop.png) | ![League page, mobile](docs/page-mobile.png) |

| The scoresheet (A4) | The email in Outlook | The email in Gmail |
|---|---|---|
| ![Scoresheet](docs/scoresheet.png) | ![Team email as classic Outlook draws it](docs/email-outlook.png) | ![Team email as Gmail draws it](docs/email-gmail.png) |

The first team's card is in
[`examples/team-card.png`](examples/team-card.png).

## Why one league file?

A pub quiz runs on trust and on chalk. If the email says a team is
third on 63 points and the scoresheet on the quizmaster's table says
fourth on 62, the trophy goes to the wrong table and the pub hears
about it for a year. This kit makes disagreement impossible by
construction: the email, the page, the scoresheet and the cards are
four roots over one data file. And the kit's central rule is a
league rule:

> **A team's league position is computed, never typed.**

`standings()` sorts every team by total points, then rounds won,
then best single round, then name, so no output anywhere can call a
team "2nd" that the file knows is 5th. Four teams are in the trophy
race, two points separate first from second, and the Wipeout is
double points, so the trophy is still any of the four's to lose, and
that is written into the copy, not just the design. The
**ChalkMark** (a row of little chalk sticks, brass bodies at
different heights with cream tips, like the chalks in the tray under
the board) is built from a `Row` of fixed-width `Column`s, so the
same mark survives an image-blocking inbox, a printed scoresheet
and a social card.

## The four outputs

| Output | Root | Script | What it is |
|---|---|---|---|
| Team email | `Email` → `render()` | `templates/team-email.tsx` | Per-captain: their own team first (table, position, points, best round, standing), the trophy-race list, the league table, the house rules, MergeTag greeting, plain-text twin |
| League page | `Page` → `render()` | `templates/league-page.tsx` | Chalkboard hero with Svg chalk art, every team as a typed `quiz.TeamCard`, how to find it, no client-side JavaScript |
| Scoresheets | `Document` → `renderPdf()` | `templates/scoresheets-document.tsx` | One A4 scoresheet per team to pin at the quizmaster's table: facts, its round-by-round scores with a running total, the house rules, a signature line |
| Team cards | `Canvas` → `renderImage()` | `templates/team-canvas.tsx` | 1080x1080 PNGs, one per team, the team's position and points as the heroes, on a deep chalkboard ground |

## Run it

```bash
npm install
npm run check        # validate() gate: core + lint + email-clients -> out/checks.json
npm run render       # one of each output -> out/
npm run clients      # the email as Outlook / Gmail / Apple Mail draw it -> out/clients/
npm run make         # the batch: 12 emails + scoresheets PDF + 12 cards
npm run make:sample  # same, 4 emails
npm run shots        # screenshots of the real renders -> docs/
npx hyper-elements check templates/   # 4 templates: 0 errors, 0 warnings, 0 skipped
```

Node 20+. The PDF and PNG steps take their fonts as files, see
`assets/fonts/README.md`. Without them the HTML still renders and the
scripts say exactly what is missing; nothing is ever fetched.

## How Hyper Elements is used

- **One `defineTheme()`** for all four roots: chalkboard green,
  brass, warm amber, cream, named `card` / `stamp` / `mono` /
  `chalkRule` / `boardRule` styles, Button variants, per-format
  overrides. No `mobile` blocks in the theme, phone styles are an
  error in a Document or a Canvas.
- **Shared components across roots** (`Wordmark`, `ChalkMark`,
  `LeagueLine`, `TeamFacts`, `TrophyRaceBlock`, `TeamTable`), the
  emailed team and the printed team are the same team.
- **Each root plays to its medium.** The Page gets full `Svg`
  chalk art; the Email, which cannot hold an Svg, gets the
  ChalkMark as layout instead.
- **A custom element with `defineElement()`**: `quiz.TeamCard`,
  typed props via `prop.text` / `prop.number` / `prop.choice`. A
  mistyped points total is a diagnostic with a path, before anything renders.
- **`validate()` as a gate**: the batch validates before writing a
  single file; `out/checks.json` makes the verdict an artefact.
- **Token scopes for the dark grounds**: the Page hero and the Canvas
  card invert via `tokens` on a Section/Column.
- **Deterministic batch**: captain generation uses no clock and no
  randomness, one captain per team in team order, so a corrections
  run re-renders only changed records.

## Structure

```
src/theme.ts                  the one theme
src/data/league.ts            the one league file (+ captains)
src/components/shared.tsx     components shared by all four outputs
src/components/team-card.tsx  quiz.TeamCard (defineElement)
templates/                    one default-exported component per output
scripts/                      check / render / clients / make / shots
examples/                     one real artefact of each kind
docs/                         design notes, screenshots
AGENTS.md                     twelve invariants an agent must not break
```

## Data & privacy

The Brass Fox Quiz League is a fictional league; its teams, captains
and figures are sample data generated in this repository. All captains
are fictional. No network calls, no credentials, no paid services.

## License

MIT, see `LICENSE`.
