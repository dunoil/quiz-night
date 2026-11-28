import { Column, Row, Text, defineElement, prop, token } from "@hyper-elements/react";

/**
 * `quiz.TeamCard`, one team, as a card: its name, captain, table,
 * members, points, position, best round and standing.
 *
 * A custom element because the team is the kit's unit of reuse: the
 * page grids twelve of them, and a points total typed by hand,
 * instead of read from the league file, should be impossible, not
 * just unlikely. Props are typed with the prop.* builders.
 */
export const TeamCard = defineElement({
  type: "quiz.TeamCard",
  label: "Team card",
  description:
    "One pub quiz team: name, captain, table, members, points, league position, best round and standing.",
  props: {
    teamName: prop.text({ label: "Team name", required: true }),
    captain: prop.text({ label: "Captain", required: true }),
    table: prop.number({ label: "Table number", required: true }),
    members: prop.number({ label: "Members", required: true }),
    points: prop.number({ label: "Points", required: true }),
    position: prop.number({ label: "League position", required: true }),
    bestRound: prop.text({ label: "Best round", required: true }),
    status: prop.choice(["trophy race", "mid-table", "pride round"] as const, {
      label: "Standing",
      default: "mid-table",
    }),
    motto: prop.text({ label: "Motto", required: true }),
  },
  render: ({ teamName, captain, table, members, points, position, bestRound, status, motto }) => {
    const statusColor =
      status === "trophy race" ? "#166534" : status === "mid-table" ? "#92400e" : "#55685a";
    return (
      <Column
        style={{
          gap: 8,
          backgroundColor: token("colors.paper"),
          border: {
            width: 1,
            style: "solid",
            color: status === "trophy race" ? "#166534" : token("colors.border"),
          },
          borderRadius: 8,
          padding: 18,
        }}
      >
        <Row style={{ gap: 10, alignItems: "center" }} stackOnMobile={false}>
          <Column
            style={{
              backgroundColor: "#c98a1b",
              width: 14,
              height: 18,
              borderRadius: 2,
            }}
          />
          <Text style={{ fontWeight: 700, fontSize: 16 }}>{teamName}</Text>
          <Text
            style={{
              color: statusColor,
              fontWeight: 700,
              fontSize: 12,
              textTransform: "uppercase",
            }}
          >
            {status}
          </Text>
        </Row>
        <Text style={{ fontWeight: 700, fontSize: 15 }}>
          {position} of 12 · {points} points · Table {table}
        </Text>
        <Text style={{ fontSize: 14 }}>
          {captain} · {members} members · best round {bestRound}.
        </Text>
        <Text style={{ fontSize: 14 }}>“{motto}”</Text>
      </Column>
    );
  },
});
