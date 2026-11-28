/**
 * The league file, the kit's single source of truth.
 *
 * One night at The Brass Fox, a fictional pub on Lantern Row: twelve
 * quiz teams, each with its captain, its table, its members and its
 * score in each of the eight rounds. The team emails, the public
 * league page, the printed scoresheets and the team cards all read
 * this file, so they can never disagree about which team is top of
 * the league, or what it scored in the Wipeout.
 *
 * "Tonight" is fixed in the file (Sunday 29 November 2026, Week 12,
 * the Autumn League season finale), never read from the clock, so a
 * re-run of the batch reproduces the same standings, the same
 * scoresheets and the same cards.
 */

export type TeamStatus = "trophy race" | "mid-table" | "pride round";

export interface Team {
  /** Stable team id, e.g. "QN-01". */
  id: string;
  table: number; // table number, 1 to 12
  teamName: string;
  captain: string;
  members: number;
  /** One score per round, in ROUNDS order, each out of 10. */
  scores: number[];
  motto: string;
  note: string;
}

export interface LeagueNight {
  league: string;
  venue: string;
  address: string;
  season: string;
  date: string; // fixed "tonight" for the whole kit
  hours: string;
  summary: string;
  rules: string[];
  rounds: string[];
  teams: Team[];
}

export const TONIGHT = "2026-11-29";

/** Ten points a round, eight rounds, eighty on the table. */
export const POINTS_PER_ROUND = 10;

/** A team's total, computed from its round scores, never typed. */
export function totalPoints(team: Team): number {
  return team.scores.reduce((sum, s) => sum + s, 0);
}

/** A team's best single round score. */
export function bestScore(team: Team): number {
  return Math.max(...team.scores);
}

/** The round a team scored best in, first best round on a tie. */
export function bestRound(team: Team, night: LeagueNight): string {
  const best = bestScore(team);
  return night.rounds[team.scores.indexOf(best)];
}

/** Rounds a team topped: its score equals the round's best score. */
export function roundsWon(team: Team, night: LeagueNight): number {
  let won = 0;
  for (let r = 0; r < night.rounds.length; r++) {
    const roundBest = Math.max(...night.teams.map((t) => t.scores[r]));
    if (team.scores[r] === roundBest) won++;
  }
  return won;
}

export interface Standing {
  team: Team;
  position: number;
  total: number;
  won: number;
  best: number;
}

/**
 * The league table, computed, never typed. Total points first, then
 * rounds won, then best single round, then the team name, so the
 * order is total and deterministic even on a tie.
 */
export function standings(night: LeagueNight): Standing[] {
  const rows = night.teams.map((team) => ({
    team,
    total: totalPoints(team),
    won: roundsWon(team, night),
    best: bestScore(team),
  }));
  rows.sort(
    (a, b) =>
      b.total - a.total ||
      b.won - a.won ||
      b.best - a.best ||
      a.team.teamName.localeCompare(b.team.teamName),
  );
  return rows.map((row, i) => ({ ...row, position: i + 1 }));
}

/** A team's league position, computed from the standings. */
export function positionOf(team: Team, night: LeagueNight): number {
  return standings(night).find((s) => s.team.id === team.id)!.position;
}

/** The top four teams play for the trophy tonight. */
export function trophyRace(team: Team, night: LeagueNight): boolean {
  return positionOf(team, night) <= 4;
}

/** A team's band, computed from its position, never typed. */
export function statusOf(team: Team, night: LeagueNight): TeamStatus {
  const position = positionOf(team, night);
  if (position <= 4) return "trophy race";
  if (position <= 8) return "mid-table";
  return "pride round";
}

export function teamById(night: LeagueNight, id: string): Team {
  const team = night.teams.find((t) => t.id === id);
  if (!team) throw new Error(`unknown team ${id}`);
  return team;
}

/** Points the whole league scored, out of the points on the table. */
export function totalScored(night: LeagueNight): number {
  return night.teams.reduce((sum, t) => sum + totalPoints(t), 0);
}

export function totalPossible(night: LeagueNight): number {
  return night.teams.length * night.rounds.length * POINTS_PER_ROUND;
}

export const leagueNight: LeagueNight = {
  league: "The Brass Fox Quiz League",
  venue: "The Brass Fox",
  address: "12 Lantern Row, Kota Harapan",
  season: "Autumn League, Week 12, the season finale",
  date: "Sunday 29 November 2026",
  hours: "19:30 to 22:30",
  summary:
    "Twelve teams, one chalkboard. Week 12 is the season finale of the Autumn League at The Brass Fox: eight rounds, eighty points on the table, four teams in the trophy race, and one chalkboard that never lies. The Know-It-Alls lead on 68, Quizteama Aguilera trail by two, and every captain gets the same assignment: a table, a position, the round scores and the house rules, in the email, on the page and on the printed scoresheet.",
  rules: [
    "Phones in the basket at 19:30. A phone on the table forfeits the round, no exceptions, no appeals, not even for the quizmaster's mother.",
    "One answer sheet per team, written in ink. The quizmaster reads what is written, not what was meant, and spelling counts when the answer is a name.",
    "No shouting out. An answer heard by another table is an answer given to every table, and the round is void for all of them.",
    "The Wipeout is the last round, double points, and no conferring once the question has been read twice. The chalk decides.",
    "The quizmaster's word is final, including when it is wrong, which is how this league has run for eleven weeks, and how it will run tonight.",
  ],
  rounds: [
    "General Knowledge",
    "Music",
    "Pictures",
    "Sport",
    "History",
    "Science",
    "Geography",
    "The Wipeout",
  ],
  teams: [
    {
      id: "QN-01",
      table: 1,
      teamName: "Smarty Pints",
      captain: "Elin Bergström",
      members: 5,
      scores: [7, 8, 9, 6, 8, 7, 9, 8],
      motto: "We came for the glory, we stayed for the crisps.",
      note: "Best round: Pictures, 9. The team that names every flag and every face, and still argues about the 1986 World Cup.",
    },
    {
      id: "QN-02",
      table: 2,
      teamName: "The Daily Doubles",
      captain: "Nina Petrova",
      members: 4,
      scores: [5, 5, 7, 6, 6, 5, 5, 7],
      motto: "Twelfth tonight, first in our hearts.",
      note: "Best round: Pictures, 7. The league's kindest losers, and the only team that applauds the quizmaster's jokes.",
    },
    {
      id: "QN-03",
      table: 3,
      teamName: "The Know-It-Alls",
      captain: "Mara Quinn",
      members: 6,
      scores: [9, 8, 9, 7, 10, 8, 9, 8],
      motto: "We did not come to play. We came to win.",
      note: "Best round: History, a perfect 10. Top of the league, and the only team to take a perfect round all season.",
    },
    {
      id: "QN-04",
      table: 4,
      teamName: "Les Quizerables",
      captain: "Anaïs Dubois",
      members: 4,
      scores: [6, 8, 7, 7, 7, 8, 8, 6],
      motto: "One more round, and the trophy is ours.",
      note: "Best round: Music, 8. They hum the answer before they write it, and they are usually right.",
    },
    {
      id: "QN-05",
      table: 5,
      teamName: "Quizteama Aguilera",
      captain: "Dev Patel",
      members: 5,
      scores: [8, 10, 7, 8, 8, 9, 7, 9],
      motto: "Hit us with your best shot.",
      note: "Best round: Music, a perfect 10. Second in the league, two points behind the leaders, and they know it to the point.",
    },
    {
      id: "QN-06",
      table: 6,
      teamName: "The Brass Foxes",
      captain: "Ruth Adler",
      members: 3,
      scores: [6, 6, 5, 8, 5, 8, 6, 8],
      motto: "The pub's own team, and proud of it.",
      note: "Best round: Sport, 8. The house team, named after the pub, and the only team that ever beat the quizmaster at his own questions.",
    },
    {
      id: "QN-07",
      table: 7,
      teamName: "Trivia Newton John",
      captain: "Priya Nair",
      members: 6,
      scores: [6, 9, 8, 7, 6, 9, 7, 8],
      motto: "Let's get physical. Let's get quizzical.",
      note: "Best round: Music, 9. Six members, one brain, and a singing voice that carries to Table 12.",
    },
    {
      id: "QN-08",
      table: 8,
      teamName: "The Fact Hunters",
      captain: "Leo Tanaka",
      members: 4,
      scores: [8, 5, 6, 6, 9, 6, 7, 7],
      motto: "We read the question. All of it. Twice.",
      note: "Best round: History, 9. Slowest to hand in, every single week, and the only team that has never lost a point to a spelling mistake.",
    },
    {
      id: "QN-09",
      table: 9,
      teamName: "The Chalkboard Heroes",
      captain: "Tom Okafor",
      members: 5,
      scores: [9, 7, 8, 9, 7, 8, 8, 7],
      motto: "Written in chalk, remembered in ink.",
      note: "Best round: General Knowledge, 9. Third in the league, and the team the quizmaster writes the hardest questions for.",
    },
    {
      id: "QN-10",
      table: 10,
      teamName: "The Answer Is Always C",
      captain: "Joe Ferreira",
      members: 4,
      scores: [8, 6, 7, 8, 9, 6, 8, 9],
      motto: "When in doubt, C.",
      note: "Best round: History, 9. They answer C when they do not know, and tonight they knew more than they let on.",
    },
    {
      id: "QN-11",
      table: 11,
      teamName: "Quiz Khalifa",
      captain: "Omar Haddad",
      members: 5,
      scores: [5, 7, 8, 5, 6, 7, 9, 6],
      motto: "Started from the bottom, now we're mid-table.",
      note: "Best round: Geography, 9. The loudest table in the room, and the only team to name all seven continents in under ten seconds.",
    },
    {
      id: "QN-12",
      table: 12,
      teamName: "The Quizzard of Oz",
      captain: "Sam Whitfield",
      members: 6,
      scores: [7, 7, 6, 9, 8, 7, 6, 9],
      motto: "There's no place like the quiz.",
      note: "Best round: Sport, 9. They arrived as strangers in September, and they leave as the league's seventh-best team.",
    },
  ],
};

export interface Captain {
  firstName: string;
  teamIndex: number;
  ref: string;
}

export const sampleCaptain: Captain = {
  firstName: "Elin",
  teamIndex: 0,
  ref: "QZ-0101",
};

/**
 * Deterministic captain generation, no clock, no randomness.
 * One captain per team, in team order, so a corrections run
 * re-renders only the records that changed.
 */
export function makeCaptains(count: number): Captain[] {
  const out: Captain[] = [];
  for (let i = 0; i < count; i++) {
    const team = leagueNight.teams[i % leagueNight.teams.length];
    out.push({
      firstName: team.captain.split(" ")[0],
      teamIndex: i % leagueNight.teams.length,
      ref: `QZ-${String(101 + ((i * 37) % 880)).padStart(4, "0")}`,
    });
  }
  return out;
}
