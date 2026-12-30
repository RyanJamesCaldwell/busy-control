import { Action, Icon, Keyboard, openExtensionPreferences, showHUD, showToast, Toast } from "@raycast/api";
import { toBusyError } from "../api/errors";

interface RunOptions {
  /** Text while the request is in progress. */
  progress: string;
  /** Text after success, or null when `work` found nothing to do. */
  success: string;
  work: () => Promise<unknown>;
  /** Closes Raycast and shows the result as a HUD. Use it for actions that end the task. */
  close?: boolean;
}

/** Runs a device operation with consistent feedback. Returns true on success. */
export async function runAction({ progress, success, work, close }: RunOptions): Promise<boolean> {
  const toast = await showToast({ style: Toast.Style.Animated, title: progress });
  try {
    await work();
  } catch (error) {
    await showFailure(error, toast);
    return false;
  }
  if (close) {
    await toast.hide();
    await showHUD(success);
  } else {
    toast.style = Toast.Style.Success;
    toast.title = success;
  }
  return true;
}

export async function showFailure(error: unknown, existing?: Toast): Promise<void> {
  const failure = toBusyError(error);
  const toast = existing ?? (await showToast({ style: Toast.Style.Failure, title: failure.title }));
  toast.style = Toast.Style.Failure;
  toast.title = failure.title;
  toast.message = failure.message;
  if (failure.kind === "auth" || failure.kind === "config") {
    toast.primaryAction = { title: "Open Preferences", onAction: () => openExtensionPreferences() };
  }
}

export function PreferencesAction() {
  return (
    <Action
      title="Open Extension Preferences"
      icon={Icon.Gear}
      shortcut={{ modifiers: ["cmd", "shift"], key: "," }}
      onAction={openExtensionPreferences}
    />
  );
}

export function RefreshAction({ onRefresh, title = "Refresh" }: { onRefresh: () => void; title?: string }) {
  return (
    <Action title={title} icon={Icon.ArrowClockwise} shortcut={Keyboard.Shortcut.Common.Refresh} onAction={onRefresh} />
  );
}
