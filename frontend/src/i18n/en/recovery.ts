// Recovery: how fast a humidor's humidity is back after its door closed (recovery.ts, SPEC §13.1).
// why* follow "not measured:", after a count in the summary and alone when an opening is tapped.

export default {
  title: "Recovery",
  figure: "Back to normal about {duration} after the door closes ({visits} visits; {typical}).",
  never: "Usually not back to normal within 6 hours after the door closes ({visits} visits; {typical}).",
  typicalDip: "typical dip {change}",
  typicalRise: "typical rise {change}",
  slower: "That looks slower than a month ago ({before} then). It can mean tired packs or beads, or a seal that leaks.",
  faster: "That looks faster than a month ago ({before} then).",
  longer: "Not back within 6 hours: {count} of {visits} visits.",
  notEnough: "Not enough door openings yet to say ({measured} of {needed}).",
  noMark: {
    one: "{count} of {visits} visits left no mark.",
    other: "{count} of {visits} visits left no mark.",
  },
  notMeasured: "Not measured: {list}.",
  lastDays: {
    one: "Only the last day counts here.",
    other: "Only the last {count} days count here.",
  },
  visit: "Openings less than 5 minutes apart are one visit.",
  moves: "How long the door was open, a box of new cigars going in and the room's own humidity all move this number.",
  open: "Open {duration}",
  fell: "fell {change}",
  rose: "rose {change}",
  back: "back after {duration}",
  tapNotBack: "not back within 6 hours",
  tapNoMark: "left no mark on the humidity",
  tapNotMeasured: "not measured: {why}",
  tooSoon: "too soon to tell",
  whyInterrupted: "another visit before the humidity was back",
  whyLeftOpen: "open more than 15 min",
  whyPaused: "alerts were paused",
  whyHumidification: "humidification changed that day",
  whyCalibrated: "hygrometer calibrated that day",
  whyNoReading: "no humidity readings",
};
