// Scan band in the new-cigar fields, and its part of Settings.

export default {
  yourEntity: "your AI Task entity",
  uploadFailed: "Couldn't upload the photo: {error}",
  readFailed: "Couldn't read the band: {error}",
  noAnswer: "no answer in time.",
  notice:
    "Scan band sends this band photo to {entity}, the AI service set up in Home Assistant. It may be a cloud service. Vitola itself sends it nowhere else, and fills in suggestions you can change before saving.",
  takeOrPick: "Take or pick a photo",
  notNow: "Not now",
  uploading: "Uploading the photo…",
  reading: "Reading the band…",
  scanBand: "Scan band",
  scanHint: "Fills in what the band shows",
  errorKept: "The form is as it was; the photo is kept as the band photo.",
  alreadyIn: "Already in your collection:",
  closeMatch: "(close match)",
  useThisCigar: "Use this cigar",
  orKeep: "Or keep filling in a new cigar below.",
  fromScanHint: "Fields marked “from scan” are suggestions. Check them before saving.",
  // Settings
  title: "Band scan",
  showToggle: "Show Scan band when adding a new cigar",
  entity: "AI Task entity",
  haDefault: "Home Assistant's default",
  missing: "{entity} (missing)",
  needsEntity:
    "Needs an AI Task entity that accepts images, set up in Home Assistant from an AI integration (Settings → Devices & services).",
  entityMissing: "The picked AI Task entity is gone or unavailable. Pick another one.",
  pickEntity: "Pick which AI Task entity reads bands, or set a preferred one in Settings → System → AI.",
  privacy:
    "Only when you press Scan band: the band photo goes to the AI service you set up in Home Assistant, which may be a cloud service, and it suggests the brand, line, vitola name, wrapper and country printed on it. Vitola itself ships no AI and sends the photo nowhere else. Nothing is saved until you save the cigar.",
};
