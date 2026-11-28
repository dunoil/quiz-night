import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { formatDiagnostics, render } from "@hyper-elements/react";
import { renderPdf } from "@hyper-elements/react/pdf";
import { renderImage } from "@hyper-elements/react/image";
import TeamEmail from "../templates/team-email";
import LeaguePage from "../templates/league-page";
import ScoresheetsDocument from "../templates/scoresheets-document";
import TeamCanvas from "../templates/team-canvas";

/**
 * Render the four committed examples into out/ :
 *   team-email.html + .txt | league-page.html
 *   scoresheets.html + scoresheets.pdf
 *   team-card.html (+ team-card.png when font files are present)
 *
 * renderPdf() and renderImage() fetch nothing: fonts go in as bytes.
 * Drop Inter WOFF files into assets/fonts/ (see assets/fonts/README.md)
 * to enable the PNG; without them the script says so, plainly.
 */
await mkdir("out", { recursive: true });

const email = await render(<TeamEmail />);
await writeFile("out/team-email.html", email.html);
await writeFile("out/team-email.txt", email.text);
console.log("team-email:", formatDiagnostics(email.diagnostics) || "clean");

const page = await render(<LeaguePage />);
await writeFile("out/league-page.html", page.html);
console.log("league-page:", formatDiagnostics(page.diagnostics) || "clean");

const bold = "assets/fonts/Inter-Bold.woff";
const regular = "assets/fonts/Inter-Regular.woff";
const hasFonts = existsSync(bold) && existsSync(regular);
const fontFiles = hasFonts
  ? [
      { family: "Inter", src: await readFile(regular), weight: 400 as const },
      { family: "Inter", src: await readFile(bold), weight: 700 as const },
    ]
  : undefined;

const doc = <ScoresheetsDocument />;
const printed = await render(doc);
await writeFile("out/scoresheets.html", printed.html);
// With no font files given, renderPdf() draws in the standard PDF fonts
// (Helvetica/Times) and warns about it in diagnostics, it never fetches.
const pdf = await renderPdf(doc, fontFiles ? { fonts: fontFiles } : undefined);
await writeFile("out/scoresheets.pdf", pdf.pdf);
console.log(
  "scoresheets: print HTML + PDF written",
  formatDiagnostics(pdf.diagnostics) || "",
);

const card = <TeamCanvas />;
const cardHtml = await render(card);
await writeFile("out/team-card.html", cardHtml.html);

if (hasFonts && fontFiles) {
  const { image, diagnostics } = await renderImage(card, {
    fonts: fontFiles,
  });
  await writeFile("out/team-card.png", image);
  console.log("team-card PNG:", formatDiagnostics(diagnostics) || "clean");
} else {
  console.log(
    "team-card: HTML written. PNG skipped, add Inter WOFF files to assets/fonts/ (they are passed to renderImage() as bytes; nothing is fetched).",
  );
}
