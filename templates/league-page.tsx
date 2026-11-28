import {
  Button,
  Circle,
  Column,
  Grid,
  Heading,
  Line,
  Page,
  Path,
  Row,
  Section,
  Svg,
  Text,
  token,
} from "@hyper-elements/react";
import { leagueNight } from "../src/data/league";
import type { LeagueNight } from "../src/data/league";
import { bestRound, positionOf, statusOf, totalPoints } from "../src/data/league";
import { quizTheme } from "../src/theme";
import { ChalkMark, KitFooter, LeagueLine, TrophyRaceBlock } from "../src/components/shared";
import { TeamCard } from "../src/components/team-card";

/**
 * OUTPUT 2: The public league page (Page root -> responsive web
 * HTML, no client-side JavaScript).
 *
 * The pub door: a deep chalkboard hero with real Svg chalk art
 * (allowed here, forbidden in the email), every team as a typed
 * quiz.TeamCard, and the house rules and directions where everyone
 * can read them.
 */
export function LeaguePage({ night = leagueNight }: { night?: LeagueNight }) {
  return (
    <Page
      theme={quizTheme}
      width={1100}
      title={`${night.league}, ${night.date}`}
      description={night.summary}
      lang="en"
      style={{ gap: 0 }}
    >
      <Section
        style={{
          backgroundColor: "#173528",
          padding: [48, 40],
          gap: 20,
          mobile: { padding: [32, 20] },
        }}
        tokens={{
          colors: {
            foreground: "#f7f2e7",
            muted: "#c9d6c9",
            primary: "#d9a441",
          },
        }}
      >
        <Row style={{ gap: 32, alignItems: "start" }}>
          <Column style={{ gap: 14 }}>
            <Text
              style={{
                color: "#d9a441",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {`${night.league} · ${night.venue} · ${night.date}`}
            </Text>
            <Heading level={1} style={{ fontSize: 46, mobile: { fontSize: 30 } }}>
              Twelve teams, one chalkboard.
            </Heading>
            <Text style={{ fontSize: 17 }}>{night.summary}</Text>
            <LeagueLine night={night} />
            <Row style={{ gap: 12 }}>
              <Button
                href="https://brassfox.example/visit"
                style={{
                  backgroundColor: "#d9a441",
                  color: "#1f2d24",
                  hover: { backgroundColor: "#b98a1f", color: "#1f2d24" },
                }}
              >
                Plan your visit
              </Button>
              <Button
                href="https://brassfox.example/scoresheets"
                variant="secondary"
                style={{ color: "#1f2d24" }}
              >
                Print the scoresheets
              </Button>
            </Row>
          </Column>
          <Column style={{ gap: 12, alignItems: "center" }}>
            <Svg
              width={220}
              height={170}
              viewBox="0 0 220 170"
              title="Chalk on the board: a question, a tally, a trophy"
            >
              <Path
                d="M100 22 C 84 22, 76 36, 81 48 C 86 60, 100 62, 102 72"
                style={{ stroke: "#f7f2e7", strokeWidth: 5, fill: "transparent" }}
              />
              <Circle cx={103} cy={92} r={6} style={{ fill: "#f7f2e7" }} />
              <Line
                x1={140}
                y1={28}
                x2={140}
                y2={52}
                style={{ stroke: "#c9d6c9", strokeWidth: 3 }}
              />
              <Line
                x1={152}
                y1={28}
                x2={152}
                y2={52}
                style={{ stroke: "#c9d6c9", strokeWidth: 3 }}
              />
              <Line
                x1={164}
                y1={28}
                x2={164}
                y2={52}
                style={{ stroke: "#c9d6c9", strokeWidth: 3 }}
              />
              <Line
                x1={176}
                y1={28}
                x2={176}
                y2={52}
                style={{ stroke: "#c9d6c9", strokeWidth: 3 }}
              />
              <Line
                x1={136}
                y1={48}
                x2={180}
                y2={32}
                style={{ stroke: "#c9d6c9", strokeWidth: 3 }}
              />
              <Path
                d="M30 108 L62 108 L58 128 L34 128 Z"
                style={{ fill: "#d9a441" }}
              />
              <Path
                d="M28 108 C 22 100, 22 96, 28 96"
                style={{ stroke: "#d9a441", strokeWidth: 4, fill: "transparent" }}
              />
              <Path
                d="M64 108 C 70 100, 70 96, 64 96"
                style={{ stroke: "#d9a441", strokeWidth: 4, fill: "transparent" }}
              />
              <Line
                x1={46}
                y1={128}
                x2={46}
                y2={138}
                style={{ stroke: "#d9a441", strokeWidth: 4 }}
              />
              <Line
                x1={34}
                y1={138}
                x2={58}
                y2={138}
                style={{ stroke: "#d9a441", strokeWidth: 4 }}
              />
              <Line
                x1={10}
                y1={152}
                x2={210}
                y2={152}
                style={{ stroke: "#d9a441", strokeWidth: 3 }}
              />
            </Svg>
            <ChalkMark size={1} />
            <Text style={{ apply: ["quiet"], color: "#c9d6c9", textAlign: "center" }}>
              The chalk mark: brass chalks in the tray under the board,
              the same mark your team email and the printed scoresheet
              carry.
            </Text>
          </Column>
        </Row>
      </Section>

      <Section style={{ padding: [36, 40], gap: 24, mobile: { padding: [24, 20] } }}>
        <TrophyRaceBlock night={night} />
        <Heading level={2}>The twelve teams</Heading>
        <Grid columns={2} style={{ gap: 16 }}>
          {night.teams.map((team) => (
            <TeamCard
              key={team.id}
              teamName={team.teamName}
              captain={team.captain}
              table={team.table}
              members={team.members}
              points={totalPoints(team)}
              position={positionOf(team, night)}
              bestRound={bestRound(team, night)}
              status={statusOf(team, night)}
              motto={team.motto}
            />
          ))}
        </Grid>
        <Heading level={2}>How to find it</Heading>
        <Text style={{ color: token("colors.muted"), fontSize: 14 }}>
          {night.address}, {night.date}, {night.hours}. The pub opens
          at 17:00 and the chalk goes up at 19:30, so come early for a
          table, order at the bar, and follow the sound of the
          quizmaster's bell: the first question is General Knowledge,
          the last is the Wipeout, and everything between them is
          worth the walk. Bring a pen, the house provides the paper.
        </Text>
      </Section>

      <Section style={{ padding: [28, 40], mobile: { padding: [20, 20] } }}>
        <KitFooter />
      </Section>
    </Page>
  );
}

LeaguePage.PreviewProps = { night: leagueNight };
export default LeaguePage;
