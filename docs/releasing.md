# Release

## Release Notes for 1.0.0

BUSY Control lets you control a BUSY Bar from Raycast. This first version has six commands: BUSY Dashboard, Launch BUSY App, Manage BUSY Apps, Control Display, Send to BUSY, and Device Settings. Full support needs BUSY Bar firmware 1.6.2 or later.

## Steps

1. Make sure that `metadata/` has at least three 2000 by 1250 PNG screenshots. It has three now: **BUSY Dashboard**, **Launch BUSY App**, and **Control Display**. Use the **Capture Window** command in Raycast with the same neutral background. Raycast needs the macOS Screen Recording permission for this. Do not show an address or personal content. A display that is not Retina gives 1000 by 625 images. The images here were captured at that size and scaled to twice the size. A capture on a Retina display is sharper.
2. Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
3. Run the device tests on a BUSY Bar.
4. Make the GitHub repository public. In **Settings > Security**, turn on private vulnerability reporting, because `SECURITY.md` depends on it. Turn on secret scanning and push protection.
5. Tag the release as `v1.0.0`.
6. Run `npm run publish`. This opens a public pull request to the Raycast extensions repository.

## Device Test Coverage

The device tests passed on a BUSY Bar with HTTP API 29.1.0. They cover the dashboard, app launch, restart, and quit, brightness, volume, text, images, stock media, and the timer. They do not cover custom sound files, custom animation files, display mode changes, saved timer profiles, or a lost connection.

These checks were done by hand in Raycast with the same BUSY Bar:

- App launch, restart, and quit, brightness, volume, the timer, and saved timer profiles worked.
- Text and a stock image showed in the live picture on the Dashboard.
- The BUSY Bar accepted all five display modes. Only the settings mode was also seen in the live picture.

Not yet checked by hand in Raycast: animations, sounds, **Device Settings**, and a lost connection.

## Review Note

The Raycast guidelines say to use preferences and not a separate configuration command. **Device Settings** is a connection and compatibility test that opens the native preferences. Tell the reviewer this if they ask.
