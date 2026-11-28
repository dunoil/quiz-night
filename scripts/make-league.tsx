import { mkdir, writeFile } from "node:fs/promises";
import { render, validate, formatDiagnostics } from "@hyper-elements/react";
import { renderPdf } from "@hyper-elements/react/pdf";
import { renderImage } from "@hyper-elements/react/image";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import TeamEmail from "../templates/team-email";
import ScoresheetsDocument from "../templates/scoresheets-document";
import { TeamCanvas } from "../templates/team-canvas";
import { leagueNight, makeCaptains } from "../src/data/league";

/**
 * The batch: one league file -> a personalised table-assignment email
 * for every captain (their own team first, position computed from the
 * file), the printed scoresheets (one A4 page per team) and one team
 * card per team.
 *
 *   npm run make               12 team emails + scoresheets + 12 cards
 *   npm run make:sample        4 emails, for a quick look
 *
 * The gate runs first: the team email is validated before a single
 * file is written, so one bad league file never becomes 12 bad
 * assignments. Captain generation is deterministic, a corrections run
 * re-renders only the records that changed.
 */
const arg = process.argv.indexOf("--count");
const count = arg >= 0 ? Number(process.argv[arg + 1]) : 12;
const started = Date.now();

const gate = validate(<TeamEmail />);
if (!gate.valid) {
  console.error(formatDiagnostics(gate.diagnostics));
  process.exit(1);
}

await mkdir("out/teams", { recursive: true });
const captains = makeCaptains(count);
let emails = 0;
for (const captain of captains) {
  const { html, text } = await render(<TeamEmail captain={captain} />);
  const stem = `out/teams/${captain.ref.toLowerCase()}`;
  await writeFile(`${stem}.html`, html);
  if (text) await writeFile(`${stem}.txt`, text);
  emails++;
}

const scoresheets = await renderPdf(<ScoresheetsDocument />);
await writeFile("out/scoresheets.pdf", scoresheets.pdf);
const scorePages = (Buffer.from(scoresheets.pdf).toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;

let cards = 0;
const bold = "assets/fonts/Inter-Bold.woff";
const regular = "assets/fonts/Inter-Regular.woff";
if (existsSync(bold) && existsSync(regular)) {
  const fonts = [
    { family: "Inter", src: await readFile(regular), weight: 400 as const },
    { family: "Inter", src: await readFile(bold), weight: 700 as const },
  ];
  for (const team of leagueNight.teams) {
    const { image } = await renderImage(<TeamCanvas team={team} />, { fonts });
    await writeFile(`out/teams/card-${team.id.toLowerCase()}.png`, image);
    cards++;
  }
} else {
  console.log("cards skipped: add Inter font files to assets/fonts/ (see its README)");
}

const summary = {
  night: `${leagueNight.league}, ${leagueNight.date}`,
  emails,
  scoresheets: leagueNight.teams.length,
  scorePages,
  cards,
  seconds: Math.round((Date.now() - started) / 100) / 10,
};
await writeFile("out/batch.json", JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
