import { defineTheme } from "@hyper-elements/react";

/**
 * QUIZ NIGHT theme: "chalkboard pub": deep chalkboard green, brass
 * and warm amber, cream paper.
 *
 * One theme serves all four roots, so it carries NO `mobile` blocks
 * (phone styles are an error in a Document or a Canvas); Email and
 * Page templates set their own phone styles.
 *
 * Brass #c98a1b and bright amber #d9a441 are shape colours only on
 * light paper, they never set body text there. Text ink is the dark
 * green greys, all >= 4.5:1 on the cream paper. Status colours are
 * dark enough to be text: trophy race green #166534, mid-table amber
 * #92400e, pride round muted #55685a. On the dark board ground, text
 * is cream #f7f2e7 and soft sage #c9d6c9, and amber #d9a441 is bright
 * enough to be an eyebrow there.
 */
export const quizTheme = defineTheme({
  colors: {
    background: "#f7f2e7",
    paper: "#fffdf5",
    foreground: "#1f2d24",
    muted: "#55685a",
    primary: "#1e4d3a",
    primaryForeground: "#ffffff",
    border: "#d8cdb4",
    brass: "#c98a1b",
    brassInk: "#7a5200",
    amber: "#d9a441",
    board: "#173528",
    boardSoft: "#1e4d3a",
    cream: "#f7f2e7",
    chalk: "#f7f2e7",
    sage: "#c9d6c9",
    trophy: "#166534",
    midtable: "#92400e",
    pride: "#55685a",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 28, xl: 44 },
  fontSizes: { sm: 12, md: 15, lg: 19, xl: 30 },
  lineHeights: { tight: 1.25, normal: 1.55 },
  fonts: {
    body: "Inter, Helvetica, Arial, sans-serif",
    heading: "Inter, Helvetica, Arial, sans-serif",
    mono: "'Cascadia Code', Consolas, 'Courier New', monospace",
  },
  radii: { sm: 4, md: 8 },
  elements: {
    Heading: {
      fontFamily: "Inter, Helvetica, Arial, sans-serif",
      fontWeight: 700,
      letterSpacing: -0.3,
      by: {
        level: {
          1: { fontSize: 34 },
          2: { fontSize: 23 },
          3: { fontSize: 16 },
        },
      },
    },
    Text: { fontSize: 15, lineHeight: 1.55 },
    Button: {
      backgroundColor: "#1e4d3a",
      fontWeight: 700,
      padding: [12, 22],
      borderRadius: 6,
      hover: { backgroundColor: "#143626" },
      variants: {
        secondary: {
          backgroundColor: "#fffdf5",
          color: "#1f2d24",
          border: { width: 1, style: "solid", color: "#1f2d24" },
          hover: { backgroundColor: "#f7f2e7" },
        },
        small: { fontSize: 13, padding: [8, 14] },
      },
    },
    Table: { border: { bottom: "1px solid #d8cdb4" } },
    TableCell: { padding: [10, 8], fontSize: 13 },
  },
  styles: {
    card: {
      backgroundColor: "#fffdf5",
      padding: 28,
      gap: 16,
      borderRadius: 8,
      border: { width: 1, style: "solid", color: "#d8cdb4" },
    },
    quiet: { color: "#55685a", fontSize: 12 },
    eyebrow: {
      color: "#1e4d3a",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 2,
      textTransform: "uppercase",
    },
    stamp: {
      fontFamily: "'Cascadia Code', Consolas, 'Courier New', monospace",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1,
      padding: [5, 10],
      border: { width: 1, style: "dashed", color: "#1e4d3a" },
      borderRadius: 4,
    },
    mono: {
      fontFamily: "'Cascadia Code', Consolas, 'Courier New', monospace",
      fontSize: 13,
    },
    chalkRule: {
      backgroundColor: "#c98a1b",
      height: 3,
      borderRadius: 2,
    },
    boardRule: {
      backgroundColor: "#173528",
      height: 3,
      borderRadius: 2,
    },
  },
  formats: {
    email: { elements: { Button: { borderRadius: 2 } } },
    document: {
      styles: { quiet: { fontSize: 10 } },
      elements: {
        Text: { fontSize: 11, lineHeight: 1.45 },
        Heading: { fontFamily: "Inter, Helvetica, Arial, sans-serif" },
      },
    },
    canvas: {
      elements: {
        Heading: { fontFamily: "Inter, Helvetica, Arial, sans-serif" },
        Text: { fontFamily: "Inter, Helvetica, Arial, sans-serif" },
      },
    },
  },
});

declare module "@hyper-elements/react" {
  interface Register {
    theme: typeof quizTheme;
  }
}
