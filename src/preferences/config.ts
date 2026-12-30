import type { ClientConfig } from "../api/client";
import { BusyError } from "../api/errors";

export interface RawPreferences {
  host?: string;
  password?: string;
  timeout?: string;
}

const DEFAULT_TIMEOUT_SECONDS = 5;

/** Turns the user's address into an origin. Accepts a host, host:port, or an http:// URL. */
export function parseAddress(input: string | undefined): string {
  const value = input?.trim();
  if (!value) {
    throw new BusyError("config", "Enter the address of your BUSY Bar in the extension preferences.");
  }
  if (/^https:/i.test(value)) {
    throw new BusyError("config", "The local BUSY Bar API uses http://, not https://.");
  }
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `http://${value}`);
  } catch {
    throw new BusyError("config", "The device address is not valid. Use a hostname or an IP address.");
  }
  if (url.protocol !== "http:") {
    throw new BusyError("config", "The device address must be a hostname, an IP address, or an http:// URL.");
  }
  if (url.username || url.password) {
    throw new BusyError("config", "Put the password in the Password preference, not in the address.");
  }
  if (!/^\/(api\/?)?$/.test(url.pathname) || url.search || url.hash) {
    throw new BusyError("config", "Enter only the device address, without a path.");
  }
  return url.origin;
}

export function parsePassword(input: string | undefined): string | undefined {
  if (!input) return undefined;
  if (!/^[A-Za-z0-9]{4,32}$/.test(input)) {
    throw new BusyError("config", "A BUSY Bar password has 4 to 32 letters and numbers. Check it in the preferences.");
  }
  return input;
}

export function toClientConfig(raw: RawPreferences): ClientConfig {
  const seconds = Number(raw.timeout ?? DEFAULT_TIMEOUT_SECONDS);
  return {
    baseUrl: parseAddress(raw.host),
    password: parsePassword(raw.password),
    timeoutMs: (Number.isFinite(seconds) && seconds > 0 ? seconds : DEFAULT_TIMEOUT_SECONDS) * 1000,
  };
}
