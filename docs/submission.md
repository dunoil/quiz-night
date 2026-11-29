# Competition submission, QUIZ NIGHT — POSTED 29 Nov 2026 as Discussion #410
https://github.com/hyper-elements/hyper-elements/discussions/410

Target: GitHub Discussions, **Challenge Submissions** in `hyper-elements/hyper-elements`
Repository: https://github.com/dunoil/quiz-night
All numbers below come from the actual run on 28 Nov 2026 (`out/checks.json`, `out/batch.json`).

---

### Which challenge are you entering?
Hyper Elements Template Challenge (November 2026)

### Project name
QUIZ NIGHT: Twelve teams, one chalkboard, a pub quiz league kit (team email, league page, printed scoresheet PDF, team cards from one league file)

### Project description

One league file in → **12 personalised team emails, a 12-page scoresheet PDF, a public league page and 12 team cards** out, from one theme and one set of shared components.

A pub quiz runs on trust and on chalk. If the email says a team is third on 63 points and the scoresheet on the quizmaster's table says fourth on 62, the trophy goes to the wrong table and the pub hears about it for a year. This kit makes disagreement impossible by construction, and its central rule is a league rule: **a team's league position is computed, never typed**. `standings()` sorts every team by total points, then rounds won, then best single round, then name, so no output anywhere can call a team "2nd" that the file knows is 5th. Four teams are in the trophy race (The Know-It-Alls lead on 68, Quizteama Aguilera trail by two on 66, the Chalkboard Heroes are third on 63 and Smarty Pints fourth on 62), and the Wipeout is double points, so the trophy is still any of the four's to lose, and the trophy-race block names them, with the warning, in both the email and the page. The league scored 701 of the 960 points on the table, and that count is computed too, never typed.

- **Team email** (`Email` → `render()`), each captain's own team first (table, position, points, best round, standing), the trophy-race list, the league table, and the five house rules. No Svg, no remote images: the ChalkMark (a row of little chalk sticks, brass bodies at different heights with cream tips, like the chalks in the tray under the board) is a `Row` of fixed-width `Column`s, so the email survives image-blocking inboxes. `MergeTag` greeting; plain-text twin from the same render.
- **League page** (`Page` → `render()`), a deep chalkboard hero with real `Svg` chalk art (a question mark, a tally, a trophy, allowed here, forbidden in the email), every team as a typed `quiz.TeamCard`, and how to find the pub where everyone can read it. No client-side JavaScript.
- **Scoresheets** (`Document` → `renderPdf()`), one A4 scoresheet per team, printed for the quizmaster: the team's facts, its round-by-round scores with a running total, the house rules and a signature line. Document pages clip, never flow, so each team gets its own page, twelve teams, twelve pages, verified from the real PDF bytes. No browser makes this PDF.
- **Team cards** (`Canvas` → `renderImage()`), 1080x1080 PNGs, one per team, the team's position and points as the heroes on a deep chalkboard ground. Server-rendered; fonts in as bytes; nothing fetched.

**Measured on the demo run (28 Nov 2026):** 12 team emails · 12 scoresheets in one 12-page PDF · 12 team cards · **gate: 0 errors, 0 warnings** · full batch in **9.6s**.

**Corrections pass:** captain generation is deterministic (no clock, no randomness), one captain per team in team order, so fixing one record re-renders only that record, the other 11 emails are byte-identical.

### Public GitHub repository URL
https://github.com/dunoil/quiz-night

### How did you use Hyper Elements?

- **One `defineTheme()`** carries all four roots, chalkboard green, brass, warm amber, cream, named `card`/`stamp`/`mono` styles, Button variants, per-format overrides. The theme carries no `mobile` blocks on purpose, phone styles are an error in a Document or a Canvas.
- **Shared components across roots** (`Wordmark`, `ChalkMark`, `LeagueLine`, `TeamFacts`, `TrophyRaceBlock`, `TeamTable`) are why the emailed team and the printed team are the same team.
- **Each root plays to its medium.** The Page gets full `Svg` chalk art; the Email, which cannot hold an Svg, gets the ChalkMark as layout instead, the same information, drawn the way each medium allows.
- **A custom element with `defineElement()`**: `quiz.TeamCard` with typed props (`prop.text`, `prop.number`, `prop.choice`). A mistyped points total is a diagnostic with a path, before anything renders.
- **`validate()` as a gate, not a linter.** The batch validates before writing a single file. `out/checks.json` makes the verdict a file instead of a claim.
- **Token scopes for the dark grounds**: the Page hero and the Canvas card invert via `tokens` on a Section/Column, the theme itself never changes.
- **`@hyper-elements/email-clients`** for client proof (`npm run clients`): 5 previews of the email as classic Outlook, Gmail and Apple Mail draw it; screenshots in `docs/`.
- **CLI-ready**: `npx hyper-elements check templates/` reports **4 templates: 0 errors, 0 warnings, 0 skipped** (verified 28 Nov 2026).
- **Written for agents too** (`AGENTS.md`): twelve invariants an agent must not break, including "a team's league position is only ever the `standings()` computation" and "Document pages clip, never flow".

**Run it:** `npm install && npm run check && npm run render && npm run make` (12 emails) · `npm run make:sample` (4) · `npm run clients`. Node 20+. `examples/` holds one artefact of each kind. The Brass Fox Quiz League is fictional; its teams and captains are sample data.

### Live preview URL (optional)
No hosted preview. `examples/` in the repository contains the team email (HTML + plain text), the league page, the scoresheets as a PDF and the first team's card PNG, all from the demo run, and `docs/` holds screenshots of every output, including the email as Outlook and Gmail render it.

### Submission confirmation
- [x] I have starred the Hyper Elements repository. (Starred 18 Nov 2026; same account.)
- [x] My repository is public and contains the complete source code and required README.
- [x] My submission meets the requirements of the selected challenge.
