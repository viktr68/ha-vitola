// A humidor's door (SPEC §5a): the form's door sensor, the openings in the climate view, the card's mark.

export default {
  title: "Door",
  sensor: "Door sensor",
  leftOpenAfter: "Left open after (minutes)",
  help: "Link a door or contact sensor to see when the humidor was opened, next to its climate history. \"Door left open\" turns on when the door stays open this long.",
  opened: {
    one: "The door was opened once in {span}.",
    other: "The door was opened {count} times in {span}.",
  },
  notOpened: "The door was not opened in {span}.",
  spanSince: "the time since {date}, when the door's history starts",
  perDay: "About {perDay} a day.",
  longest: "Longest open: {duration}.",
  marked: "Each opening is marked on the graphs.",
  seconds: "{n} s",
  minutes: "{n} min",
  hours: "{h} h {m} min",
  noHistory: "No history for the door sensor {entity} in this period yet.",
  graphOpen: "door open",
  cardOpen: "Door open",
};
