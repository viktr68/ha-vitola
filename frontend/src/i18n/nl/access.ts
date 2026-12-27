import type en from "../en/access.ts";
import type { Translated } from "../types.ts";

export default {
  note: "Je kunt rondkijken en je eigen smokes noteren. Voor de rest heeft een beheerder je op alleen-lezen gezet.",
  form: "Een beheerder heeft je op alleen-lezen gezet, dus dit kun je hier niet wijzigen. Je eigen smokes kun je nog wel noteren.",
  settingsTitle: "Wie mag wijzigen",
  settingsText:
    "Standaard mag iedereen wijzigen. Een gebruiker met alleen-lezen ziet alles en noteert eigen smokes (de gerookte sigaar gaat gewoon van de voorraad af), maar kan humidors, sigaren, aankopen, de verlanglijst en de instellingen niet wijzigen.",
  readOnly: "Alleen-lezen",
  admin: "Beheerder · mag altijd wijzigen",
  readOnlyAria: "{name} heeft alleen-lezen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
