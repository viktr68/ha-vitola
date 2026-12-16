// Add or edit a place where cigars are smoked.

export default {
  name: "Name *",
  namePlaceholder: "Veranda",
  atHome: "At home",
  sensors: "Sensors",
  sensorsText: "Read for the time of each smoke here.",
  sensorsIndoor: "Indoors only these are used.",
  sensorsOutdoor: "Outdoors these take precedence over the weather entity set in Vitola's settings.",
  location: "Location",
  locationText:
    'Optional. With "Weather away from home" turned on in Vitola\'s settings, outdoor smokes here get the weather from Open-Meteo for these coordinates. In a map app, press and hold the spot to copy them.',
  latitude: "Latitude",
  longitude: "Longitude",
  notes: "Notes",
  usedBy: { one: "{count} reviews were smoked here", other: "{count} reviews were smoked here" },
  add: "Add place",
  needName: "Give it a name.",
  deleteConfirm: "Delete {name}?",
};
