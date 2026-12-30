import { Action, ActionPanel, Color, Icon, List, openExtensionPreferences } from "@raycast/api";
import type { BusyError } from "../api/errors";
import { PreferencesAction, RefreshAction } from "../components/actions";
import { useDevice } from "../components/use-device";
import { hasPassword } from "../preferences";
import { APPS_FIRMWARE_VERSION, MIN_API_VERSION, testConnection, type ConnectionReport } from "../services/device";

type Check = { title: string; subtitle: string; state: "passed" | "warning" | "failed" | "waiting" };

const STATE_ICONS = {
  passed: { source: Icon.CheckCircle, tintColor: Color.Green },
  warning: { source: Icon.Warning, tintColor: Color.Orange },
  failed: { source: Icon.XMarkCircle, tintColor: Color.Red },
  waiting: { source: Icon.Circle, tintColor: Color.SecondaryText },
};

export default function DeviceSettings() {
  const { data, error, isLoading, revalidate } = useDevice(testConnection);
  const checks = getChecks(data, error, isLoading);
  const isPasswordSet = hasPassword();

  return (
    <List isLoading={isLoading} searchBarPlaceholder="Search settings">
      <List.Section title="Connection Test">
        {checks.map((check) => (
          <List.Item
            key={check.title}
            icon={STATE_ICONS[check.state]}
            title={check.title}
            subtitle={check.subtitle}
            actions={
              <ActionPanel>
                <RefreshAction title="Test Connection" onRefresh={revalidate} />
                <PreferencesAction />
                <Action.CopyToClipboard title="Copy Test Report" content={toReport(checks)} />
              </ActionPanel>
            }
          />
        ))}
      </List.Section>
      <List.Section title="Configuration">
        <List.Item
          icon={Icon.Network}
          title="Change Device Address"
          subtitle="Hostname or IP address"
          actions={<EditActions title="Change Address" />}
        />
        <List.Item
          icon={Icon.Key}
          title={isPasswordSet ? "Replace or Clear Password" : "Add Password"}
          subtitle={isPasswordSet ? "Saved in Raycast" : "Necessary for Wi-Fi, not for USB"}
          actions={<EditActions title={isPasswordSet ? "Edit Password" : "Add Password"} />}
        />
        <List.Item
          icon={Icon.Book}
          title="Set Up HTTP Access"
          subtitle="Turn on Wi-Fi access on the BUSY Bar"
          actions={
            <ActionPanel>
              <Action.OpenInBrowser title="Open Setup Guide" url="https://docs.busy.app/bar/dev/http-api" />
            </ActionPanel>
          }
        />
      </List.Section>
    </List>
  );
}

function EditActions({ title }: { title: string }) {
  return (
    <ActionPanel>
      <Action title={title} icon={Icon.Pencil} onAction={openExtensionPreferences} />
    </ActionPanel>
  );
}

function getChecks(report: ConnectionReport | undefined, error: BusyError | undefined, isLoading: boolean): Check[] {
  if (error && !isLoading) return [{ title: error.title, subtitle: error.message, state: "failed" }];
  if (!report) return [{ title: "Testing Connection", subtitle: "", state: "waiting" }];

  const { reachable, access } = report;
  if (!reachable.ok) {
    return [
      { title: reachable.error.title, subtitle: reachable.error.message, state: "failed" },
      { title: "Password", subtitle: "Not tested", state: "waiting" },
      { title: "Firmware", subtitle: "Not tested", state: "waiting" },
    ];
  }
  const { apiVersion, supported, appsSupported } = reachable.value;
  const firmware = access?.ok ? `Firmware ${access.value.firmware.version}, API ${apiVersion}` : `API ${apiVersion}`;
  return [
    { title: "Device Found", subtitle: "The BUSY Bar answers", state: "passed" },
    access?.ok
      ? { title: "Access Allowed", subtitle: "The BUSY Bar accepts requests", state: "passed" }
      : { title: access?.error.title ?? "Password", subtitle: access?.error.message ?? "", state: "failed" },
    !supported
      ? {
          title: "Firmware Too Old",
          subtitle: `${firmware}. Update to API ${MIN_API_VERSION} or later.`,
          state: "failed",
        }
      : !appsSupported
        ? {
            title: "Firmware Partly Supported",
            subtitle: `${firmware}. The running app is shown from firmware ${APPS_FIRMWARE_VERSION}.`,
            state: "warning",
          }
        : { title: "Firmware Supported", subtitle: firmware, state: "passed" },
  ];
}

/** Contains no address and no password, so it is safe to share. */
function toReport(checks: Check[]): string {
  return [
    "BUSY Control connection test",
    ...checks.map((check) => `${check.state}: ${check.title}. ${check.subtitle}`),
  ].join("\n");
}
