# Design notes, QUIZ NIGHT

## The idea

A pub quiz is the opposite of a night market: it happens every
week, in the same room, on the same chalkboard, and the whole night
is a table. The kit is built around that one-board feeling: a deep
chalkboard green ground, brass and warm amber, cream paper for the
documents. The visual difference from the previous kits is
deliberate, especially from Pasar Malam's indigo night: this kit is
a pub, not a street; chalk sticks, not lanterns.

## Concept score (Phase 2 method)

- Originality 9: no quiz league on the board. The nearest entries
  are a crossword kit (a puzzle, not a league) and a chess-homework
  kit (tutoring, not a competition). A league table with a computed
  trophy race is new.
- Visual 9: chalkboard green, brass chalks, cream paper. A board
  that reads as a pub at a glance, distinct from every kit before it.
- Usefulness 9: real pub quizzes run weekly, captains need their
  table and position, quizmasters need printed scoresheets.
- Market 8: pub quizzes run in every English-speaking town, and in
  many others besides.
- Feasibility 9: scores are a table, standings are a sort, the
  scoresheet is a list with a running total.
- Hyper Elements fit 9: one league file feeds four roots, the
  position is computed, the trophy race is a computed block, the
  team is a typed custom element.

## The four outputs, one file

One league file (`src/data/league.ts`) holds twelve teams. Every
output reads it, so the email, the page, the scoresheet and the team
card can never disagree about a team's table, position, points or
best round.

- **Team email**: the captain's own team first, then the trophy
  race, the league table and the five house rules.
- **League page**: a chalkboard hero with Svg chalk art (a question
  mark, a tally, a trophy), twelve `quiz.TeamCard`s, how to find it.
- **Scoresheets**: one A4 page per team, round-by-round scores with
  a running total, rules, signature line. Pages clip, never flow, so
  the pagination is explicit.
- **Team cards**: 1080x1080, position and points as the heroes on
  chalkboard green.

## Colour and contrast

- Board ground `#173528`, chalkboard green `#1e4d3a`, brass `#c98a1b`,
  bright amber `#d9a441`, cream paper `#fffdf5`, deep green ink
  `#1f2d24`.
- Bright brass and amber are shapes only on light paper. Body text
  is the deep green greys, all >= 4.5:1 on cream. The only bright
  text is amber on the dark board ground, where it clears 4.5:1, and
  the dark brass ink `#7a5200` on cream.
- Status colours are text-safe darks: trophy race `#166534`,
  mid-table `#92400e`, pride round `#55685a`.

## The ChalkMark

A row of little chalk sticks, brass bodies at different heights
with cream tips, built from a `Row` of fixed-width `Column`s. Never
a Grid (it scatters when columns stretch), never an Svg (an Email
cannot hold one), never an image (inboxes block them). The same mark
appears in the email, the page hero caption, the scoresheet header
and the team card.

## The computed rule

A team's league position is only ever `standings()` in the data
file: total points, then rounds won, then best single round, then
name. The Know-It-Alls lead on 68, Quizteama Aguilera trail by two
on 66, the Chalkboard Heroes are third on 63 and Smarty Pints fourth
on 62. The trophy-race block lists those four by name and points,
with the Wipeout double-points warning, in both the email and the
page, computed, never typed.

## Numbers

All numbers in the README and the submission come from the actual
run (`out/checks.json`, `out/batch.json`): 12 team emails, a 12-page
scoresheet PDF, 12 team cards, gate 0 errors and 0 warnings.
