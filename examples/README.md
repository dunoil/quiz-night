# Examples, real artefacts from the demo run

Produced by `npm run render` on the league night in
`src/data/league.ts` (The Brass Fox Quiz League, Sunday 29 November
2026). Nothing here is hand-made: if it is in this folder, the
league rendered it.

- `team-email.html` / `team-email.txt`, the team assignment email
  and its plain-text twin (the greeting shows `{{first_name}}`
  because the sample renders the template itself; the batch fills
  real names and puts each captain's own team first).
- `league-page.html`, the public league page.
- `scoresheets.pdf`, the printed scoresheets: one A4 page per team,
  with its round-by-round scores, the house rules and a signature
  line.
- `team-card.png`, the first team's card (1080x1080).

Regenerate everything with `npm run check && npm run render`.
