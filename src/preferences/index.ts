import { getPreferenceValues } from "@raycast/api";
import { BusyApi } from "../api/busy-api";
import { BusyClient } from "../api/client";
import { toClientConfig } from "./config";

/** Builds the API from the current Raycast preferences. Throws a BusyError when they are not valid. */
export function getApi(): BusyApi {
  return new BusyApi(new BusyClient(toClientConfig(getPreferenceValues<Preferences>())));
}

export function hasPassword(): boolean {
  return Boolean(getPreferenceValues<Preferences>().password);
}
