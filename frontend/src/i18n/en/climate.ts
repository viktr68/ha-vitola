// A humidor's climate history (climate-view.ts, climate-graph.ts) and its words (climate-api.ts).

export default {
  period24h: "24 h",
  period7d: "7 days",
  period30d: "30 days",
  period1y: "1 year",
  last24h: "the last 24 hours",
  last7d: "the last 7 days",
  last30d: "the last 30 days",
  last1y: "the last year",
  spanSince: "the time since {date}, when its history starts",
  inRange: "In range {percent}% of {span} (target {min}–{max}%).",
  figures: "Average {average}, lowest {min}, highest {max}.",
  figuresOver: "Over {span}: average {average}, lowest {min}, highest {max}.",
  figuresSince: "Since {date}, when its history starts: average {average}, lowest {min}, highest {max}.",
  swingAt: "Largest swing within a day: {value}, at {time}.",
  swingOn: "Largest swing within a day: {value}, on {date}.",
  cardInRange: "7 days: {percent}% in range · {range}",
  cardRange: "7 days: {range}",
  noHistory: "No history for {entity} in this period.",
  noHistoryYet: "No history for {entity} in this period yet.",
  noStatistics:
    "{entity} keeps no long-term statistics (it has no state class), so only recent history can be shown: pick 24 hours or 7 days.",
  deleted: "This humidor was deleted.",
  noSensor: "Link a humidity or temperature sensor to this humidor to see its history.",
  noRecorder:
    "Home Assistant's recorder is not running, so there is no history to show. The live readings on the humidor's card still work.",
  humidificationChanged: "Humidification last changed {date}.",
  humidificationChangedMarked: "Humidification last changed {date} (the dashed line).",
  statisticsHourly:
    "Hourly averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",
  statisticsDaily:
    "Daily averages from Home Assistant's long-term statistics; the shaded area is the lowest to highest reading. Time in range counts hours whose average was in range.",
  runningLowShort: "Humidification looks like it is running low.",
  runningLow:
    "Humidification looks like it is running low: the daily average has fallen about {rate} a week over {days} days, to {latest} (the target starts at {min}).",
  runningLowMaybe:
    "A door opened often, a heat wave or a humidor still seasoning can look the same. Changing the packs or beads (and setting \"Last changed\" on the humidor) clears it.",
  humidity: "Humidity",
  temperature: "Temperature",
  graphLabelTarget: "Target {min}–{max}% shaded. Tap for a reading.",
  graphLabel: "Tap for a reading.",
  markerHumidification: "Humidification",
};
