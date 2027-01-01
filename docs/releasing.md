# Release

## Release Notes for 1.0.0

BUSY Control lets you control a BUSY Bar from Raycast. This first version has six commands: BUSY Dashboard, Launch BUSY App, Manage BUSY Apps, Control Display, Send to BUSY, and Test BUSY Connection. Full support needs BUSY Bar firmware 1.6.2 or later.

## Steps

1. Check the three 2000 by 1250 PNG screenshots in `metadata/`: **BUSY Dashboard**, **Launch BUSY App**, and **Control Display**. Use the **Capture Window** command in Raycast with the same neutral background. Raycast needs the macOS Screen Recording permission for this. Do not show an address or personal content. The screenshots were captured at 1000 by 625 and scaled to twice the size. A capture on a Retina display is sharper.
2. Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
3. Run the device tests on a BUSY Bar.
4. Open all six commands in Raycast with the distribution build installed. Check that the dashboard and connection test work without `ray develop`.
5. Review the submission files and demo for private content. Do not include local evidence, credentials, or development tooling from outside the extension. Check the [Raycast review checklist](https://github.com/raycast/extensions/blob/main/.github/pull_request_template.md).
6. Prepare the Store copy in `extensions/busy-control` in the Raycast fork. Sync `src/`, `assets/`, `metadata/`, the README image, changelog and help. Keep the README user-facing. Leave tests, scripts, test dependencies, the demo file, repository policies and release docs here. Omit the manifest version because Raycast assigns it. Refresh the Store lockfile and run lint and build in that directory.
7. Push to the existing Store PR branch, or open a PR against `raycast/extensions` on `main` for a new submission. Link the demo and complete the checklist. Raycast publishes the extension after merge.

The Store submission does not require a new source release. Keep the published `v1.0.0` tag and demo intact. For a separate patch release, update the source manifest and lockfile to `1.0.1` and use a new `v1.0.1` tag. Check that private vulnerability reporting, secret scanning, and push protection are on before you publish.

## Device Test Coverage

The device tests passed on a BUSY Bar with HTTP API 29.1.0. They cover the dashboard, app launch, restart, and quit, brightness, volume, text, images, stock media, and the timer. They do not cover custom sound files, custom animation files, display mode changes, saved timer profiles, or a lost connection.

These checks were done by hand in Raycast with the same BUSY Bar:

- App launch, restart, and quit, brightness, volume, the timer, and saved timer profiles worked.
- Text, a stock image, and a stock animation showed in the live picture on the Dashboard.
- An app that was launched after an animation replaced the animation on the display.
- The BUSY Bar played the stock Event Starts sound and a custom 5.25-second WAV file. An earlier 1.5-second chime was not heard despite a success message.
- A custom 72 by 16 `.anim` file played on the BUSY Bar and appeared in the Dashboard preview.
- **Test BUSY Connection** found the device, accepted the password, and showed the firmware as supported.
- The BUSY Bar accepted all five display modes. Only the settings mode was also seen in the live picture.
- With an address that does not exist, **BUSY Dashboard** shows "BUSY Bar Is Offline" and **Try Again**. It connects again after the correct address is restored.

In a local test build, closing the status request socket for 16 seconds while the dashboard was open showed **BUSY Bar Is Offline** and **Try Again**. The dashboard reconnected automatically in the same window. This tested an interrupted HTTP connection, not a physical Wi-Fi outage.
