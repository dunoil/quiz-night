import {
  Column,
  Row,
  Span,
  Table,
  TableCell,
  TableRow,
  Text,
  token,
} from "@hyper-elements/react";
import type { LeagueNight, Team } from "../data/league";
import {
  bestRound,
  bestScore,
  positionOf,
  standings,
  statusOf,
  totalPoints,
  totalPossible,
  totalScored,
} from "../data/league";

/**
 * Shared components, plain functions returning elements, used under
 * several roots, which is exactly why the team email, the public
 * page and the printed scoresheet can never disagree about a team.
 */

/** Text-safe colour for a team's band, computed from its position. */
export function statusColor(team: Team, night: LeagueNight): string {
  const status = statusOf(team, night);
  if (status === "trophy race") return "#166534";
  if (status === "mid-table") return "#92400e";
  return "#55685a";
}

/**
 * The ChalkMark: a row of little chalk sticks, brass bodies at
 * different heights with cream tips, like the chalks in the tray
 * under the pub's board. Built from a Row of fixed-width Columns,
 * never a Grid, never an Svg, never an image: an Email cannot hold
 * an Svg and inboxes block images. A Grid mark scatters when its
 * columns stretch; this Row carries an explicit width.
 */
export function ChalkMark({ size = 1 }: { size?: number }) {
  const sticks = [0, 1, 2, 3, 4, 5];
  const heights = [22, 30, 18, 26, 20, 28];
  const width = sticks.length * (16 * size + 2);
  return (
    <Row
      style={{ gap: 2 * size, width, alignItems: "start" }}
      stackOnMobile={false}
    >
      {sticks.map((i) => (
        <Column
          key={i}
          style={{ gap: 0, width: 16 * size, alignItems: "center" }}
        >
          <Column
            style={{
              backgroundColor: "#f7f2e7",
              width: 8 * size,
              height: 4 * size,
              borderRadius: 1,
            }}
          />
          <Column
            style={{
              backgroundColor: "#c98a1b",
              width: 14 * size,
              height: heights[i] * size,
              borderRadius: 2 * size,
            }}
          />
          <Column
            style={{
              backgroundColor: "#1e4d3a",
              width: 14 * size,
              height: 3 * size,
              borderRadius: 1,
            }}
          />
        </Column>
      ))}
    </Row>
  );
}

export function Wordmark({ night }: { night: LeagueNight }) {
  return (
    <Row style={{ gap: 12, alignItems: "center" }} stackOnMobile={false}>
      <ChalkMark />
      <Column style={{ gap: 0 }}>
        <Text style={{ fontWeight: 700, fontSize: 17, letterSpacing: 1 }}>
          THE BRASS FOX QUIZ LEAGUE
        </Text>
        <Text style={{ apply: ["quiet"] }}>
          {night.venue} · {night.address} · {night.date}
        </Text>
      </Column>
    </Row>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return <Text style={{ apply: ["eyebrow"] }}>{children}</Text>;
}

/** The night at a glance, as a mono line. Counts are computed, never typed. */
export function LeagueLine({ night }: { night: LeagueNight }) {
  const race = standings(night).filter((s) => s.position <= 4).length;
  return (
    <Text style={{ apply: ["mono"], color: token("colors.muted") }}>
      {`${night.teams.length} teams · ${night.rounds.length} rounds · ${totalScored(night)} of ${totalPossible(night)} points scored · ${race} in the trophy race`}
    </Text>
  );
}

/** One captain's own team, first in the email: table, position, points, best round. */
export function TeamFacts({
  night,
  team,
}: {
  night: LeagueNight;
  team: Team;
}) {
  const position = positionOf(team, night);
  const total = totalPoints(team);
  const status = statusOf(team, night);
  return (
    <Column
      style={{
        gap: 6,
        padding: 16,
        backgroundColor: "#f7f2e7",
        border: { width: 1, style: "solid", color: "#d8cdb4" },
        borderRadius: 8,
      }}
    >
      <Text style={{ fontWeight: 700 }}>
        Your team: {team.teamName} (Table {team.table}, {team.id})
      </Text>
      <Text style={{ fontSize: 14 }}>
        Position{" "}
        <Span style={{ fontWeight: 700 }}>
          {position} of {night.teams.length}
        </Span>{" "}
        · {total} points of {night.rounds.length * 10} · best round{" "}
        {bestRound(team, night)} ·{" "}
        <Span style={{ color: statusColor(team, night), fontWeight: 700 }}>
          {status.toUpperCase()}
        </Span>
      </Text>
      <Text style={{ fontSize: 14 }}>
        Captain {team.captain} · {team.members} members · “{team.motto}”
      </Text>
      <Text style={{ fontSize: 14 }}>{team.note}</Text>
      <Text style={{ fontSize: 14 }}>
        {status === "trophy race"
          ? "You are in the trophy race. Win the Wipeout and the trophy is yours, lose it and the chalk decides."
          : status === "mid-table"
            ? "Mid-table, and the Wipeout is double points. One great round tonight moves you four places."
            : "The trophy is out of reach, but the Wipeout is double points, and the league remembers a team that finishes with a flourish."}
      </Text>
    </Column>
  );
}

/** The four teams in the trophy race, called out on their own, email and page. */
export function TrophyRaceBlock({ night }: { night: LeagueNight }) {
  const race = standings(night).filter((s) => s.position <= 4);
  if (race.length === 0) return null;
  return (
    <Column
      style={{
        gap: 10,
        padding: 18,
        backgroundColor: "#eef3ec",
        border: { width: 1, style: "solid", color: "#166534" },
        borderRadius: 8,
      }}
    >
      <Text style={{ fontWeight: 700, color: "#166534" }}>
        The trophy race: {race.length} teams, two points between first
        and second
      </Text>
      {race.map((row) => (
        <Text key={row.team.id} style={{ fontSize: 14 }}>
          <Span style={{ fontWeight: 700 }}>
            {row.position}. {row.team.teamName}, {row.team.captain},{" "}
            {row.total} points.
          </Span>{" "}
          Best round {bestRound(row.team, night)}, {bestScore(row.team)}.
        </Text>
      ))}
      <Text style={{ fontSize: 14 }}>
        The Wipeout is double points, so the trophy is still any of
        these four teams' to lose. The chalk decides, and the chalk
        never lies.
      </Text>
    </Column>
  );
}

/** Every team as a standings table, email and document. Cells hold text/Spans. */
export function TeamTable({ night }: { night: LeagueNight }) {
  const table = standings(night);
  return (
    <Table>
      <TableRow header>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Pos</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Team</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Captain</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Points</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Best round</Span>
        </TableCell>
        <TableCell>
          <Span style={{ fontWeight: 700 }}>Standing</Span>
        </TableCell>
      </TableRow>
      {table.map((row) => (
        <TableRow key={row.team.id}>
          <TableCell>
            <Span style={{ apply: ["mono"], fontWeight: 700 }}>
              {row.position}
            </Span>
          </TableCell>
          <TableCell>
            <Span style={{ fontWeight: 700 }}>
              {row.team.teamName}
            </Span>
          </TableCell>
          <TableCell>{row.team.captain}</TableCell>
          <TableCell>
            <Span style={{ apply: ["mono"] }}>{row.total}</Span>
          </TableCell>
          <TableCell>
            {bestRound(row.team, night)}, {row.best}
          </TableCell>
          <TableCell>
            <Span
              style={{
                color: statusColor(row.team, night),
                fontWeight: 700,
              }}
            >
              {statusOf(row.team, night)}
            </Span>
          </TableCell>
        </TableRow>
      ))}
    </Table>
  );
}

export function KitFooter() {
  return (
    <Column style={{ gap: 6, alignItems: "center" }}>
      <Text style={{ apply: ["quiet"], textAlign: "center" }}>
        The Brass Fox Quiz League · 12 Lantern Row, Kota Harapan ·
        Sunday 29 November 2026, 19:30 to 22:30 · Twelve teams, one
        chalkboard
      </Text>
      <Text style={{ apply: ["quiet"], textAlign: "center" }}>
        One league file rendered this, team email, league page,
        scoresheets and team cards, with Hyper Elements.
      </Text>
    </Column>
  );
}
