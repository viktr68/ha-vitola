// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

export default {
  title: "Guest page",
  intro:
    "Tonight's cigars on a TV and on your guests' own phones. They scan the code and see the menu, with help to choose: no app, account or login. They never see counts, prices, places, notes or people.",
  humidors: "Humidors",
  hours: "Ends by itself after",
  hoursN: "{hours} hours",
  minSticks: "Leave out cigars with fewer than this many sticks",
  showScore: "Our score",
  showScoreText: "Your average and any published rating, next to each cigar.",
  offMenu: "Not on the guest menu",
  offMenuHint: "To keep a cigar off the menu, edit it and tick “Not on the guest menu”.",
  address: "Where the link works",
  atHome: "Only at home",
  anywhere: "From anywhere",
  wifi:
    "Guests must be on a Wi-Fi that reaches Home Assistant. Many guest networks are set up not to, so try the link on yours first.",
  anywhereText:
    "The page can be reached from the internet, without a login, by anyone who has the link, until it ends.",
  start: "Start the guest page",
  startAgain: "Start again with a new code",
  confirmAgain: "Start again? The link your guests have now stops working.",
  running: "The guest page is on",
  endsAt: "Ends {time}",
  scan: "Guests scan the code, or open the link.",
  openLarge: "Open the large view",
  end: "End the guest page",
  confirmEnd: "End the guest page? The link stops working at once.",
  tvTitle: "Show it on a TV",
  tvText: "Open this address in the TV's web browser. It shows a code; type it here.",
  tvCode: "Code on the TV",
  letIn: "Show the menu",
  letInDone: "Done. The TV shows the menu in a few seconds.",
  remoteCheck: "Allow the guest page on the remote address",
  remoteText:
    "Off, the link only works at home. On, whoever starts a guest page can choose to let its link work from the internet: anyone who has the link then sees the menu without a login, until the page ends. Only an admin can change this.",
  proxyText:
    "If you reach Home Assistant through your own proxy or tunnel, make sure it passes on the visitor's address. Otherwise everyone looks as if they were at home, and the link works from the internet even when this is off.",
  noRemote: "Home Assistant has no remote address set, so there is nothing to use yet.",
};
