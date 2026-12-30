import { useCachedPromise, usePromise } from "@raycast/utils";
import type { BusyApi } from "../api/busy-api";
import { toBusyError } from "../api/errors";
import { getApi } from "../preferences";

/** Each command shows errors in its own view, so the default failure toast is off. */
const onError = () => undefined;

/** Loads live state. Nothing is stored, so old state is never shown as current. */
export function useDevice<T>(load: (api: BusyApi) => Promise<T>) {
  const { data, error, isLoading, revalidate, mutate } = usePromise(async () => load(getApi()), [], { onError });
  return { data, error: error && toBusyError(error), isLoading, revalidate, mutate };
}

/** Loads state and keeps the last good result for use when the device is offline. */
export function useCachedDevice<T>(load: (api: BusyApi) => Promise<T>) {
  const { data, error, isLoading, revalidate } = useCachedPromise(async () => load(getApi()), [], {
    onError,
    keepPreviousData: true,
  });
  return { data, error: error && toBusyError(error), isLoading, revalidate };
}
