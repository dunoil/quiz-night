import {
  Canvas,
  Column,
  Heading,
  Row,
  Text,
  token,
} from "@hyper-elements/react";
import { leagueNight } from "../src/data/league";
import type { LeagueNight, Team } from "../src/data/league";
import { bestRound, positionOf, statusOf, totalPoints } from "../src/data/league";
import { quizTheme } from "../src/theme";
import { ChalkMark } from "../src/components/shared";

/**
 * OUTPUT 4: The team card (Canvas root, 1080 x 1080 -> PNG).
 *
 * A square card per team, rendered on the server with renderImage():
 * deep chalkboard ground, the chalk mark, and the team's position
 * and points as the heroes, the card a captain shares when the
 * night is on. The batch makes one card per team (12 cards); this
 * default export is the first team, Smarty Pints. Fonts arrive as
 * bytes; nothing is fetched.
 */
export function ordinal(n: number): string {
  if (n === 1) return "1st";
  if (n === 2) return "2nd";
  if (n === 3) return "3rd";
  return `${n}th`;
}

export function TeamCanvas({
  night = leagueNight,
  team,
}: {
  night?: LeagueNight;
  team?: Team;
}) {
  const hero = team ?? night.teams[0];
  const position = positionOf(hero, night);
  return (
    <Canvas
      theme={quizTheme}
      width={1080}
      height={1080}
      title={`${hero.teamName}, ${ordinal(position)} of ${night.teams.length} on ${totalPoints(hero)} points, ${night.league}, ${night.date}`}
      lang="en"
      style={{
        padding: 72,
        gap: 28,
        justifyContent: "space-between",
        backgroundColor: "#173528",
      }}
    >
      <Column
        style={{ gap: 28, justifyContent: "space-between", height: 936 }}
        tokens={{
          colors: { foreground: "#f7f2e7", muted: "#c9d6c9", primary: "#d9a441" },
        }}
      >
        <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
          <ChalkMark size={1} />
          <Column style={{ gap: 0 }}>
            <Text style={{ fontWeight: 700, fontSize: 30, letterSpacing: 2 }}>
              THE BRASS FOX QUIZ LEAGUE
            </Text>
            <Text style={{ fontSize: 20, color: token("colors.muted") }}>
              {night.venue} · {night.address}
            </Text>
          </Column>
        </Row>

        <Column style={{ gap: 22 }}>
          <Column
            style={{
              backgroundColor: "#c98a1b",
              height: 18,
              borderRadius: 4,
            }}
          />
          <Text
            style={{
              color: "#d9a441",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            TABLE {hero.table} · {statusOf(hero, night).toUpperCase()} ·{" "}
            {night.date}
          </Text>
          <Heading level={1} style={{ fontSize: 76, lineHeight: 1.05 }}>
            {ordinal(position)} of {night.teams.length}
          </Heading>
          <Text style={{ fontSize: 28 }}>
            {hero.teamName}, {totalPoints(hero)} points.
          </Text>
          <Text style={{ fontSize: 24, color: token("colors.muted") }}>
            Captain {hero.captain} · {hero.members} members · best round{" "}
            {bestRound(hero, night)} · “{hero.motto}”
          </Text>
        </Column>

        <Column style={{ gap: 12 }}>
          <Text style={{ apply: ["mono"], fontSize: 22, color: token("colors.muted") }}>
            Team {hero.id} · One league file rendered this card, the
            team email, the league page and the printed scoresheet.
          </Text>
          <Text style={{ fontSize: 20, color: token("colors.muted") }}>
            {night.league} · {night.season} · {night.hours} · Twelve
            teams, one chalkboard.
          </Text>
        </Column>
      </Column>
    </Canvas>
  );
}

TeamCanvas.PreviewProps = { night: leagueNight };
export default TeamCanvas;
