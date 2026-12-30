// Every Italian area, and the keys that are the same word in both languages.

import common, { same as commonSame } from "./common.ts";
import enums, { same as enumSame } from "./enum.ts";
import flavor, { same as flavorSame } from "./flavor.ts";
import humidors, { same as humidorsSame } from "./humidors.ts";
import humidorForm, { same as humidorFormSame } from "./humidorForm.ts";
import climate, { same as climateSame } from "./climate.ts";
import calibration, { same as calibrationSame } from "./calibration.ts";
import door, { same as doorSame } from "./door.ts";
import pause, { same as pauseSame } from "./pause.ts";
import recovery, { same as recoverySame } from "./recovery.ts";
import box, { same as boxSame } from "./box.ts";
import card, { same as cardSame } from "./card.ts";
import cigar, { same as cigarSame } from "./cigar.ts";
import cigarForm, { same as cigarFormSame } from "./cigarForm.ts";
import purchase, { same as purchaseSame } from "./purchase.ts";
import bandScan, { same as bandScanSame } from "./bandScan.ts";
import photos, { same as photosSame } from "./photos.ts";
import aging, { same as agingSame } from "./aging.ts";
import wishlist, { same as wishlistSame } from "./wishlist.ts";
import links, { same as linksSame } from "./links.ts";
import review, { same as reviewSame } from "./review.ts";
import reviewForm, { same as reviewFormSame } from "./reviewForm.ts";
import journal, { same as journalSame } from "./journal.ts";
import smoke, { same as smokeSame } from "./smoke.ts";
import gathering, { same as gatheringSame } from "./gathering.ts";
import blind, { same as blindSame } from "./blind.ts";
import pick, { same as pickSame } from "./pick.ts";
import count, { same as countSame } from "./count.ts";
import settings, { same as settingsSame } from "./settings.ts";
import importer, { same as importerSame } from "./importer.ts";
import csvImport, { same as csvImportSame } from "./csvImport.ts";
import labels, { same as labelsSame } from "./labels.ts";
import place, { same as placeSame } from "./place.ts";
import stats, { same as statsSame } from "./stats.ts";
import pace, { same as paceSame } from "./pace.ts";
import restore, { same as restoreSame } from "./restore.ts";
import print, { same as printSame } from "./print.ts";
import share, { same as shareSame } from "./share.ts";
import year, { same as yearSame } from "./year.ts";
import panel, { same as panelSame } from "./panel.ts";
import supplies, { same as suppliesSame } from "./supplies.ts";
import nav, { same as navSame } from "./nav.ts";
import where, { same as whereSame } from "./where.ts";
import palate, { same as palateSame } from "./palate.ts";
import like, { same as likeSame } from "./like.ts";
import pairing, { same as pairingSame } from "./pairing.ts";
import compare, { same as compareSame } from "./compare.ts";
import scale, { same as scaleSame } from "./scale.ts";
import smokeCalendar, { same as smokeCalendarSame } from "./smokeCalendar.ts";
import access, { same as accessSame } from "./access.ts";
import guest, { same as guestSame } from "./guest.ts";
import guestMenu, { same as guestMenuSame } from "./guestMenu.ts";
import guestHost, { same as guestHostSame } from "./guestHost.ts";

export const it = {
  common,
  enum: enums,
  flavor,
  humidors,
  humidorForm,
  climate,
  calibration,
  door,
  pause,
  recovery,
  box,
  card,
  cigar,
  cigarForm,
  purchase,
  bandScan,
  photos,
  aging,
  wishlist,
  links,
  review,
  reviewForm,
  journal,
  smoke,
  gathering,
  blind,
  pick,
  count,
  settings,
  importer,
  csvImport,
  labels,
  place,
  stats,
  pace,
  restore,
  print,
  share,
  year,
  panel,
  nav,
  where,
  palate,
  like,
  pairing,
  compare,
  scale,
  smokeCalendar,
  supplies,
  access,
  guest,
  guestMenu,
  guestHost,
};

export const same: Record<string, string[]> = {
  common: commonSame,
  enum: enumSame,
  flavor: flavorSame,
  humidors: humidorsSame,
  humidorForm: humidorFormSame,
  climate: climateSame,
  calibration: calibrationSame,
  door: doorSame,
  pause: pauseSame,
  recovery: recoverySame,
  box: boxSame,
  card: cardSame,
  cigar: cigarSame,
  cigarForm: cigarFormSame,
  purchase: purchaseSame,
  bandScan: bandScanSame,
  photos: photosSame,
  aging: agingSame,
  wishlist: wishlistSame,
  links: linksSame,
  review: reviewSame,
  reviewForm: reviewFormSame,
  journal: journalSame,
  smoke: smokeSame,
  gathering: gatheringSame,
  blind: blindSame,
  pick: pickSame,
  count: countSame,
  settings: settingsSame,
  importer: importerSame,
  csvImport: csvImportSame,
  labels: labelsSame,
  place: placeSame,
  stats: statsSame,
  pace: paceSame,
  restore: restoreSame,
  print: printSame,
  share: shareSame,
  year: yearSame,
  panel: panelSame,
  nav: navSame,
  where: whereSame,
  palate: palateSame,
  like: likeSame,
  pairing: pairingSame,
  compare: compareSame,
  scale: scaleSame,
  smokeCalendar: smokeCalendarSame,
  supplies: suppliesSame,
  access: accessSame,
  guest: guestSame,
  guestMenu: guestMenuSame,
  guestHost: guestHostSame,
};
