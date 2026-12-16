// Labels and tags (SPEC §9f): QR labels to print and NFC tag links.

export default {
  sizeSmall: "Small 40×25 mm",
  sizeMedium: "Medium 60×35 mm",
  sizeLarge: "Large 90×50 mm",
  styleApp: "Home Assistant app",
  styleWeb: "Web address",
  tagsError: "Couldn't read Home Assistant's tags: {error}",
  printTitle: "Vitola labels",
  copyFailed: "Couldn't copy; select the link and copy it by hand.",
  qrTitle: "QR labels",
  qrText:
    "Stick a label on a humidor, a shelf or a box. Scanning it with a phone opens that place in Vitola; it never changes your stock. A label holds only a link (no password, no token), and opening it still needs your Home Assistant login.",
  codeOpens: "The code opens",
  appText:
    "The Home Assistant app on the phone, at home or away. Works on iPhone and Android wherever the app is set up (with several servers, the app asks which). A phone without the app can't open it.",
  address: "Address",
  webText:
    "Opens in any browser or camera app, but only where that address works: an address inside your home only at home. Use the external URL (or the app) for labels you scan away from home.",
  size: "Size",
  whatToLabel: "What to label",
  none: "None",
  all: "All",
  addHumidorFirst: "Add a humidor first.",
  count: { one: "{count} label", other: "{count} labels" },
  print: "Print",
  previewText:
    "Tap a label to see it large, save it as an image or copy its link. Print uses the browser's print dialog; cut along the dashed lines.",
  theHumidor: "The humidor",
  shelf: "Shelf: {shelf}",
  box: "Box: {name}",
  cigar: "Cigar: {name}",
  deletedWord: "deleted",
  deleted: "(deleted)",
  thisCodeOpens: "This code opens:",
  saveImage: "Save image",
  copied: "Copied",
  copyLink: "Copy link",
  nfcWrite: "The link can also be written onto an NFC tag with any NFC writer app.",
  nfcTitle: "NFC tags",
  noTagIntegration:
    "Home Assistant's Tags integration isn't loaded here, so NFC tags can't be linked. It comes with Home Assistant's default setup.",
  nfcText:
    "Write a tag with the Home Assistant app (Settings → Tags → Add tag → Write), then link it here. When it is scanned, Vitola fires “Tag scanned” on its Activity event (for automations) and, if you leave it on, sends the phone that scanned it a notification that opens the page. A scan alone never opens a page: that's up to the phone, see the README.",
  loadingTags: "Loading tags…",
  noTags: "No tags yet.",
  notLinked: "Not linked",
  notify: "Send the phone that scans it a notification that opens the page",
};
