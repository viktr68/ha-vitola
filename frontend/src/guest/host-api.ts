// The host's side of the guest page (SPEC §13.6): the websocket commands of websocket_guest.py and the link.
// Shared, like that file; only DOMAIN is the product's.

import type { Hass } from "../api";

export const DOMAIN = "vitola";

export interface GuestStatus<O> {
  running: boolean;
  /** The product's own choices for the page that runs. */
  options: O | null;
  /** Its link works from the internet. */
  remote: boolean;
  started_at: string | null;
  ends_at: string | null;
  hours: number[];
  default_hours: number;
  /** An admin has allowed the remote address, and Home Assistant has one. */
  remote_allowed: boolean;
  remote_address: boolean;
}

export interface GuestLinks {
  link: string;
  large: string;
  tv: string;
}

const command = (name: string) => `${DOMAIN}/guest_page/${name}`;

export const guestHostApi = {
  status: <O>(hass: Hass) => hass.callWS<GuestStatus<O>>({ type: command("status") }),
  start: <O extends object>(hass: Hass, options: O, hours: number, remote: boolean) =>
    hass.callWS<GuestStatus<O>>({ type: command("start"), options, hours, remote }),
  end: <O>(hass: Hass) => hass.callWS<GuestStatus<O>>({ type: command("end") }),
  letIn: (hass: Hass, short: string) => hass.callWS<void>({ type: command("let_in"), short }),
  view: <V>(hass: Hass, options: object, language: string) => hass.callWS<V>({ type: command("view"), options, language }),

  /** The link holds the code, so it comes over HTTP: Home Assistant can log what goes over the websocket. Null: nothing runs. */
  async links(hass: Hass): Promise<GuestLinks | null> {
    const response = await hass.fetchWithAuth(`/api/${DOMAIN}/guest_link`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(response.statusText || String(response.status));
    const links = (await response.json()) as GuestLinks;
    // Without an address of its own Home Assistant gives paths; the one the panel is open on goes in front.
    const base = (hass.auth?.data?.hassUrl || window.location.origin).replace(/\/+$/, "");
    const full = (address: string) => (address.startsWith("/") ? base + address : address);
    return { link: full(links.link), large: full(links.large), tv: full(links.tv) };
  },
};
