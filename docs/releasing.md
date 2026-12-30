# Release

## Release Notes for 1.0.0

BUSY Control lets you control a BUSY Bar from Raycast. This first version has six commands: BUSY Dashboard, Launch BUSY App, Manage BUSY Apps, Control Display, Send to BUSY, and Device Settings. Full support needs BUSY Bar firmware 1.6.2 or later.

## Steps

1. Put at least three 2000 by 1250 PNG screenshots in `metadata/`. Use **Window Capture** in Raycast with a neutral background. Do not show an address or personal content.
2. Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
3. Run the device tests on a BUSY Bar.
4. Make the GitHub repository public. In **Settings > Security**, turn on private vulnerability reporting, because `SECURITY.md` depends on it. Turn on secret scanning and push protection.
5. Tag the release as `v1.0.0`.
6. Run `npm run publish`. This opens a public pull request to the Raycast extensions repository.

## Device Test Coverage

The device tests passed on a BUSY Bar with HTTP API 29.1.0. They cover the dashboard, app launch, restart, and quit, brightness, volume, text, images, stock media, and the timer. They do not cover custom sound files, custom animation files, display mode changes, saved timer profiles, or a lost connection.

## Review Note

The Raycast guidelines say to use preferences and not a separate configuration command. **Device Settings** is a connection and compatibility test that opens the native preferences. Tell the reviewer this if they ask.
