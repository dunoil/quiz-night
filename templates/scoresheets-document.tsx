import {
  Column,
  Document,
  Heading,
  List,
  ListItem,
  PageFooter,
  PageHeader,
  PageNumber,
  Row,
  Text,
} from "@hyper-elements/react";
import { leagueNight } from "../src/data/league";
import type { LeagueNight } from "../src/data/league";
import { bestRound, positionOf, statusOf, totalPoints } from "../src/data/league";
import { quizTheme } from "../src/theme";
import { ChalkMark } from "../src/components/shared";

/**
 * OUTPUT 3: The scoresheets (Document root -> print HTML via
 * render(), PDF via renderPdf() from @hyper-elements/react/pdf).
 *
 * One A4 scoresheet per team, printed for the quizmaster: the team's
 * facts, its round-by-round scores with a running total, the house
 * rules and a signature line. Document pages clip, never flow, so
 * each team gets its own Document.Page, twelve teams, twelve pages,
 * verified from the real PDF bytes.
 */
export function ScoresheetsDocument({ night = leagueNight }: { night?: LeagueNight }) {
  return (
    <Document
      theme={quizTheme}
      size="A4"
      margin={42}
      title={`Scoresheets, ${night.date}`}
      lang="en"
      style={{ gap: 20 }}
    >
      <PageHeader style={{ padding: { bottom: 10 } }}>
        <Row style={{ gap: 10, alignItems: "center" }} stackOnMobile={false}>
          <ChalkMark size={1} />
          <Text style={{ fontWeight: 700, fontSize: 11 }}>
            {night.league} · Scoresheets · {night.date}
          </Text>
        </Row>
      </PageHeader>
      <PageFooter style={{ padding: { top: 10 } }}>
        <Text style={{ fontSize: 10, color: "#55685a" }}>
          Scoresheet <PageNumber /> of <PageNumber total /> · One league
          file rendered this scoresheet · {night.league} · {night.date}
        </Text>
      </PageFooter>

      {night.teams.map((team) => {
        let running = 0;
        return (
          <Document.Page key={team.id} style={{ gap: 16 }}>
            <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
              <Column style={{ gap: 4 }}>
                <Heading level={1} style={{ fontSize: 26 }}>
                  {team.teamName}
                </Heading>
                <Text>
                  Table {team.table} · {team.id} · {team.captain} ·{" "}
                  {team.members} members · position{" "}
                  {positionOf(team, night)} of {night.teams.length} ·{" "}
                  {totalPoints(team)} points · status:{" "}
                  {statusOf(team, night)}
                </Text>
              </Column>
              <Column style={{ gap: 0, alignItems: "end" }}>
                <Text
                  style={{ apply: ["stamp"], color: "#1e4d3a", width: 110 }}
                >
                  SCORESHEET
                </Text>
              </Column>
            </Row>

            <Text style={{ fontWeight: 700, fontSize: 15 }}>
              Best round: {bestRound(team, night)} · “{team.motto}”
            </Text>
            <Text>{team.note}</Text>

            <Heading level={3}>The rounds</Heading>
            <List type="bullet">
              {night.rounds.map((round, i) => {
                running += team.scores[i];
                return (
                  <ListItem key={round}>
                    Round {i + 1}, {round}: {team.scores[i]} of 10
                    (running total {running}).
                  </ListItem>
                );
              })}
            </List>
            <Text style={{ fontWeight: 700 }}>
              Total: {totalPoints(team)} of{" "}
              {night.rounds.length * 10} points.
            </Text>

            <Heading level={3}>The house rules</Heading>
            <List type="number">
              {night.rules.map((rule) => (
                <ListItem key={rule}>{rule}</ListItem>
              ))}
            </List>

            <Column
              style={{
                gap: 6,
                padding: { top: 12 },
                border: { top: "1px dashed #55685a" },
              }}
            >
              <Text style={{ fontWeight: 700 }}>
                Sign at the quizmaster's table, then play.
              </Text>
              <Text>
                Captain ______________________ · Quizmaster
                ______________________ · Date ____________
              </Text>
            </Column>
          </Document.Page>
        );
      })}
    </Document>
  );
}

ScoresheetsDocument.PreviewProps = { night: leagueNight };
export default ScoresheetsDocument;
