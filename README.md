# Fractal Remote

Control a Fractal Audio FM3 from an Android phone or tablet over Bluetooth MIDI or USB MIDI. Switch scenes, toggle effects and follow your rig on a single screen during a gig.

**0.15.0 · Experimental Android build · Android 8 or later**

Developed with the FM3 Mk II Turbo. The app runs offline without an account. This is an independent project with no affiliation with Fractal Audio Systems.

## Install and update

[Download the latest APK](https://github.com/Thirks1982/FractalRemote/releases/latest) while signed into GitHub with repository access. Install 0.15.0 manually to get the updater. Future versions are available under **Set up → Updates**.

- **GitHub** opens the latest release in your signed-in browser or GitHub app.
- **Check now** with a fine-grained GitHub token checks the latest stable release and offers a direct download. Grant only Contents read access to this repository. Leave the field blank to use the browser. The app keeps the token in memory for the request and never stores it on disk.
- Android asks you to approve installation. If prompted to allow installs from this app, return to **Updates → Install saved** after granting permission.

Updates are manual. MIDI controls and local presets work offline. Avoid installing updates during a performance.

### Publishing a compatible build

Increment the Android version code and version name, update the version labels and build with the same private signing key. Publish a stable GitHub release tagged `vX.Y.Z` with an asset named `FractalRemote-X.Y.Z.apk`. The app checks package identity, version and signer. Never publish the keystore. GitHub Actions debug artifacts use temporary keys and cannot upgrade the distributed APK.


## On stage

- **Gig and Stage** give you large preset and scene buttons, tap tempo and a visual pedalboard. Tap a pedal to toggle bypass or hold it to select a channel.
- **Performance mode** uses saved model names to keep scene changes responsive. A cached label can be out of date after an edit on the FM3.
- **Flow** shows signal routing when the app has grid data. You can also arrange pedals manually.
- **Looper and tuner** use the FM3 hardware. Loop position may be estimated. The tuner needs MIDI feedback and uses no phone microphone.

## Connect your FM3

Install the APK on Android with an up-to-date Android System WebView. Try Demo mode first to explore the controls without sending MIDI.

1. Save any edits on the FM3 and turn down the rig volume before testing preset changes.
2. Connect a compatible two-way MIDI interface. For DIN connections, connect the interface OUT to FM3 IN and FM3 OUT to the interface IN.
3. Open **Set up → FM3 output**. Choose **Scan BLE** for a Bluetooth MIDI adapter or **USB / MIDI** for an Android-compatible wired interface.
4. Select the device, match the FM3 MIDI channel and enable MIDI output. Tap **Test FM3 connection**. A **Live** result means the app received both preset and scene replies.

If controls work but the app shows **No reply**, check the return connection. If replies stopped after a large transfer, power-cycle the adapter, reconnect and test again. **Set up → MIDI diagnostics** shows sent requests and received replies separately.

## Prepare a set

Use **Set up → Preset Sync** to prepare favourites or selected presets before playing. Save your work first because preparation can change the active preset or scene.

For detailed model names and routing, **Presets → Import → Open .syx file** accepts FM3-Edit presets and banks. Review the destination slots before tapping **Save to app**. This replaces local data for those slots and leaves the FM3 untouched.

**Read stored preset** is experimental. It excludes unsaved edits and can interrupt Bluetooth MIDI. Use a wired interface for large transfers when available.

## Test Bluetooth model discovery

Some FM3 replies have shown the first model in a list even when another model was active. Version 0.14.1 adds a comparison tool for investigating this without changing the saved model cache.

1. Open **Set up → Discover models & MIDI tests**.
2. Select **Drive 1**, **Amp 1** or **Delay 1** and tap **Compare model reads**.
3. Keep the same channel selected until the test finishes. Compare the saved name, numeric result and display text against the FM3 screen.
4. Tap **Copy result**. For a useful comparison, repeat on a channel with a different model.

The numeric request has been tested with simulated replies. Its meaning on physical FM3 hardware still needs verification. A matching number alone does not establish that it is a model ID.

## Build from source

Use Bash, a JDK with Java 8 source support, zip, Android SDK Platform 35 and Build Tools 35.0.0. Set ANDROID_HOME to your SDK directory and run from the repository root.

```bash
bash build.sh
```

The script generates a local debug key and verifies the signed APK at `build/FractalRemote.apk`. Keep the key private and reuse it for upgrades. Android requires the same signing key to update an installed build.

For a UI preview, open `assets/index.html` in a modern browser. Android MIDI features require the APK. See [development notes and version history](DEVELOPMENT.md) for protocol details and test instructions.

## Reporting issues

Include the app version, Android version, FM3 firmware, MIDI interface and steps to reproduce. Describe what changed on the FM3 and what appeared in the app. Review copied diagnostics for personal preset names before posting.

## Credits

The FM3 preset decoder is adapted from ForgeFX MIDI by Stephen Staker. See the bundled [Apache 2.0 license](vendor/LICENSE) and [notices](vendor/NOTICE) for that component.
