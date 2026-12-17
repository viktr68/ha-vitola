// Compare by rest (SPEC §9j): a cigar's reviews side by side, by how long the stick had rested.

export default {
  open: "Compare by rest",
  sub: { one: "{count} smoke, shortest rest first", other: "{count} smokes, shortest rest first" },
  whose: "Whose smokes",
  mine: "Yours",
  everyone: "Everyone",
  tooFew: "Nothing to compare yet: this needs two smokes of this cigar.",
  tooFewMine: "Comparing needs two of your smokes of this cigar. Pick Everyone to see the household's.",
  restUnknown: "Rest unknown",
  restUnknownWhy: "not from a purchase",
  sameDay: "smoked the day it came in",
  chartTitle: "Score against rest",
  chartHint: "Tap a dot to see it",
  chartNeeds: "The chart shows once three smokes have a score and a known rest.",
  dot: "{rest} · {score} · {date}",
  score: "Score",
  noScore: "No score",
  smokedBy: "Smoked by",
  openReview: "Open this review",
};
