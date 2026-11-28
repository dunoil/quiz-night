import {
  Button,
  Column,
  Email,
  Heading,
  Link,
  List,
  ListItem,
  MergeTag,
  Text,
} from "@hyper-elements/react";
import { leagueNight } from "../src/data/league";
import type { Captain, LeagueNight } from "../src/data/league";
import { positionOf, totalPoints } from "../src/data/league";
import { quizTheme } from "../src/theme";
import {
  KitFooter,
  LeagueLine,
  TeamFacts,
  TeamTable,
  TrophyRaceBlock,
  Wordmark,
} from "../src/components/shared";

/**
 * OUTPUT 1: The team email (Email root -> email-safe HTML + a
 * plain-text twin from the same render).
 *
 * Personal in the way a league needs: each captain gets their own
 * team first, table, position, points, best round, with the standing
 * computed from the file, then the trophy race, the league table and
 * the house rules. No Svg, no remote images: the ChalkMark is
 * layout, so the email survives image-blocking inboxes.
 */
export function TeamEmail({
  night = leagueNight,
  captain,
}: {
  night?: LeagueNight;
  captain?: Captain;
}) {
  const team = captain ? night.teams[captain.teamIndex] : undefined;
  const position = team ? positionOf(team, night) : undefined;
  return (
    <Email
      theme={quizTheme}
      width={600}
      previewText={
        team
          ? `Your team: ${team.teamName}, Table ${team.table}, ${position} of ${night.teams.length} on ${totalPoints(team)} points.`
          : "The Brass Fox Quiz League, Sunday 29 November: 12 teams, one chalkboard."
      }
      title={`Your table assignment, ${night.date}`}
      lang="en"
      style={{ gap: 20 }}
    >
      <Column style={{ apply: ["card"] }}>
        <Wordmark night={night} />
        <Heading level={1} style={{ mobile: { fontSize: 26 } }}>
          Hello, <MergeTag name="first_name" />
        </Heading>
        <Text>{night.summary}</Text>
        <LeagueLine night={night} />
        {team ? <TeamFacts night={night} team={team} /> : null}
        <TrophyRaceBlock night={night} />
        <Heading level={2}>The league table</Heading>
        <TeamTable night={night} />
        <Heading level={2}>The house rules</Heading>
        <List type="number">
          {night.rules.map((rule) => (
            <ListItem key={rule}>{rule}</ListItem>
          ))}
        </List>
        <Text>
          The chalk goes up at 19:30 and the first question follows
          it. Arrive at your table by 19:15, so the board is full
          before the first round starts.
        </Text>
        <Button href="https://brassfox.example/standings">
          See the standings
        </Button>
        {captain ? (
          <Text style={{ apply: ["quiet"] }}>
            Table assignment for {captain.ref}. The position and points
            above are computed from the league file, the same numbers
            the printed scoresheet shows.
          </Text>
        ) : null}
      </Column>
      <KitFooter />
      <Text style={{ apply: ["quiet"], textAlign: "center" }}>
        You receive table assignments because you captain a team in
        The Brass Fox Quiz League.{" "}
        <Link href="{{unsubscribe_url}}">Unsubscribe</Link>
      </Text>
    </Email>
  );
}

TeamEmail.PreviewProps = { night: leagueNight };
export default TeamEmail;
