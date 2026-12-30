// Pausing a humidor's humidity alert (pause.ts, pause-sheet.ts, SPEC §13.2). The reasons on their own are
// enum.pauseReason.*; in* are the same inside a sentence.

export default {
  pause: "Pause alerts",
  intro: "The humidity alert stays off until then, and that time is left out of the humidor's figures.",
  why: "Why",
  howLong: "How long",
  hours: "Hours",
  days: "Days",
  until: "Until",
  go: "Pause",
  change: "Change",
  resume: "Resume now",
  line: "Alerts paused until {until} · {reason}",
  leftOutDays: {
    one: "{count} day paused ({reasons}) is left out.",
    other: "{count} days paused ({reasons}) are left out.",
  },
  leftOutHours: {
    one: "{count} hour paused ({reasons}) is left out.",
    other: "{count} hours paused ({reasons}) are left out.",
  },
  leftOutShort: "paused time left out",
  allPaused: "Alerts were paused the whole time, so there is nothing to judge.",
  steadyDays: {
    one: "Inside your target for the last day without a break.",
    other: "Inside your target for the last {count} days without a break.",
  },
  steadyHours: {
    one: "Inside your target for the last hour without a break.",
    other: "Inside your target for the last {count} hours without a break.",
  },
  inSeasoning: "seasoning",
  inCalibrating: "calibrating",
  inCleaning: "cleaning",
  inOther: "other reason",
  graph: "paused: {reason}",
  duringTest: "Pause alerts while the sensor is in the test",
  startTest: "Start the test",
  testHelp:
    "Alerts stay off for 2 days at most. Once you save the calibration, the pause ends 2 hours later, when the sensor has settled in the humidor.",
};
