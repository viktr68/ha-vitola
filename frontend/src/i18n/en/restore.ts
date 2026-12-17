// Settings → Export: restore from a Vitola zip (SPEC §8a).

export default {
  title: "Restore from a Vitola zip",
  restored: "Restored {when}.",
  restoredFrom: "Restored {when} from an export made {exported}.",
  restoredBy: "Restored {when} by Vitola {version}.",
  restoredFromBy: "Restored {when} from an export made {exported} by Vitola {version}.",
  notEmpty:
    "Restore only goes into an empty Vitola, so nothing here is overwritten. This one has {reasons}. On a new Home Assistant it is empty until you add something; to start over, delete those first.",
  pickText:
    "Bring back a zip made by Export: moving to a new Home Assistant, or starting over. You see what's in it before anything is saved, and then everything goes in at once, or nothing.",
  pickZip: "Pick the zip",
  migrated: "Made by an older Vitola (schema {schema}); it is brought up to date on the way in.",
  smokesClosed: {
    one: "{count} smoke still going when the zip was made will be saved as a review, closed the way Vitola closes one left running.",
    other: "{count} smokes still going when the zip was made will be saved as reviews, closed the way Vitola closes one left running.",
  },
  photosDropped: {
    one: "{count} photo isn't in the zip (an export without photos?), so it is left out.",
    other: "{count} photos aren't in the zip (an export without photos?), so they are left out.",
  },
  thumbnailsMade: {
    one: "{count} missing thumbnail will be made again.",
    other: "{count} missing thumbnails will be made again.",
  },
  filesIgnored: {
    one: "{count} file in the zip belong to nothing and are skipped.",
    other: "{count} files in the zip belong to nothing and are skipped.",
  },
  photosAttached: {
    one: "{count} receipt or box photo that an older Vitola left loose will be kept with its purchase.",
    other: "{count} receipt or box photos that an older Vitola left loose will be kept with their purchases.",
  },
  linkCleared: "{link} is cleared.",
  settingsLinkGone: "{link}: the link is kept and shows as gone until you link the tag again.",
  exported: "Exported {when}.",
  exportedBy: "Exported {when} by Vitola {version}.",
  anExport: "An export.",
  anExportBy: "An export by Vitola {version}.",
  sticksInStock: { one: "{count} sticks in stock", other: "{count} sticks in stock" },
  yourSettings: "your settings",
  notFoundTitle: "Not found here, check them",
  notFoundText:
    "These sensors and entities are kept as they were, but this Home Assistant has none by that name. Pick the right ones afterwards.",
  peopleTitle: "People from the other Home Assistant",
  peopleText:
    "Reviews and records made by users who aren't on this Home Assistant show as by an unknown person. Tick the ones that were you to make them yours.",
  personWasMe: { one: "Person {n} with {count} record was me", other: "Person {n} with {count} records was me" },
  thePersonWasMe: { one: "The person with {count} record was me", other: "The person with {count} records was me" },
  noUndo: "Nothing is saved until you press Restore. There's no undo: to go back, start over with an empty Vitola.",
  restoring: "Restoring…",
  restore: "Restore",
  sending: "Sending the zip… {pct}%",
  checking: "Checking every record and photo…",
  refused: "This zip can't be restored. Nothing was saved.",
  pickAnother: "Pick another zip",
  done: "Restored. Everything from the zip is in Vitola now.",
};
