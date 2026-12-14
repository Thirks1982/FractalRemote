# Fractal Remote development notes through 0.14.0

Independent Android remote prototype for the FM3 Mk II Turbo. Android 8+ with an updated Android System WebView. No internet or account required.

## Try it offline

Open the APK in My Files on Android and follow the installation prompts, or open assets/index.html in a modern browser. This is a test build. Each clean build generates its own debug signing key. Installing a build with a different key requires uninstalling the previous build and loses local settings.

Start in Gig, tap a scene, then try Pedals and Editor. Changes are local to that preset and scene. Simple and Expert share the same values. There are 24 illustrative names and 488 numbered slots. No audio engine, hardware patch editing, name sync or SysEx. Tap tempo is visual only. Favourites, simulated settings and MIDI assignments stay on the device.

## First hardware test

1. Start with the rig volume down. Connect both DIN plugs according to the M-VAVE manual and power the adapter. Use Set up → FM3 output → Scan BLE. Grant nearby device access and scan again. On older Android versions BLE discovery may require location permission and location services. The scan includes standard BLE MIDI advertisements and likely MIDI device names. If unavailable, try the M-VAVE receiver via USB OTG under USB / MIDI if Android recognises it.
2. Select the Chocolate or Graviton profile under Foot controller and connect its MIDI input separately. One controller at a time, first port only. Configure it to send unique Program Changes or momentary CC messages with a nonzero press and zero release. Tap Learn beside each action and press the corresponding switch. Try Gig while still in demo. Avoid routing the same switch directly to the FM3 as well.
3. Match the FM3 receive channel and Scene Select CC in Setup → MIDI/Remote. CC 34 is just a starting value. Check for conflicting assignments. Enable MIDI output only after confirming the destination. Try scene 2. For presets the app sends CC 0 bank 0–3 then PC 0–127, assuming standard mapping and numbering from 000. Changing presets can discard unsaved FM3 changes.
4. The highlighted tile is an optimistic selection. Presets assume scene 1 on recall. Hardware changes and connection loss may not be reflected. Return to demo or disconnect all when finished. Test before live use.

## Development

Linux, zip, JDK 17, ANDROID_HOME with SDK platform 35 and build-tools 35.0.0. Run ./build.sh to produce build/FractalRemote.apk. Optionally set ECJ to the Eclipse compiler jar. CI builds a debug APK on push. No key is committed.

Run python test.py with Playwright and /usr/bin/chromium installed. Tests exercise the bundled interface with simulated MIDI, without an Android runtime. Android BLE, USB, background behaviour and hardware timing require device testing.

## 0.2 performance tools

Press Stage in the header to enter the performance layout. Grid returns to the original screen. Tap BPM is a local visual tempo. In demo mode the Pedals, Stage and Flow views share the same per-scene bypass settings. Flow illustrates a single sample path. Amp opens the simulated editor. FM3 signal routing is not read.

In MIDI setup expand Stage effect CC assignments. Use the matching bypass CC from each FM3 block you wish to switch. Check for conflicts with other functions. Once MIDI output is enabled, no assignment means disabled and ? means unknown. With no status the first press requests engaged (127), then bypassed (0). The display remembers outgoing requests until scene or preset selection. Changes on hardware are invisible to this app.

## 0.3 FM3 tuner

In Setup → MIDI/Remote → General, turn on Send Realtime SysEx. Connect both directions on the adapter. Select it in FM3 output and look for Return port open. The controller input is independent. Enable MIDI output and choose Stage → Tuner. Try opening the tuner on the FM3 first and check the app against the FM3. Tuner on and off send FM3 SysEx commands and can affect muting depending on hardware settings. Leaving via Back requests Off only if the app requested On. If communication drops, use the FM3 controls. No microphone is used. Demo shows simulated tuning.

The display needs tuner reports to arrive over the selected device's first return port. No recent reading means no supported report within 1.2 seconds. The meter shows the fine-tuning byte with 63/64 at centre. No Hz or cents conversion is assumed. Actual firmware and wireless transport compatibility remain untested.

References: [FM3 manual, pp. 105 and 108](https://www.fractalaudio.com/downloads/manuals/FM3/FM3-Owners-Manual.pdf), [AxeFxControl protocol reference implementation](https://github.com/tysonlt/AxeFxControl) and [forgefx-midi](https://github.com/sKuhLight/forgefx-midi).

Run the packet regression with a JDK using
`javac -d build src/Tuner.java TunerTest.java && java -cp build studio.remote.fm3.TunerTest`.

## 0.4 Channels and Looper

In Stage hold an effect for half a second or tap the amp. A short effect tap toggles bypass when mapped. Without a bypass mapping it opens channels if a return port is available. Demo channel choices persist by preset and scene. Demo algorithms are illustrative. Select a channel to recall what is already assigned there. No model writes, preset saves or parameter editing are performed.

Live requires MIDI output and the return port on the same FM3 connection. This targets instance 1 of each Stage block. A dash is unknown. Stage requests a status dump (0x13) on entry and after local changes. Hold refreshes the channel count and active letter. Selecting sends 0x0B followed by a read request. Only reported channels are enabled. Compare the result with the FM3 before using it live. Channel selection may change the sound immediately.

Model names are experimental. The type-name read (0x01 subcommand 0x1F) is based on the [ForgeFX MIDI protocol reference](https://github.com/sKuhLight/forgefx-midi), tested upstream on FM9. FM3 firmware, parameter IDs and 5-pin DIN support need hardware verification. Inactive channels have no guaranteed readout. Open the picker again after switching to learn the name. Names are cached in memory for the current preset. Use Refresh from FM3 after changes on other controllers. There is no automatic scan through channels. External preset changes are not tracked.

Stage → Looper polls 0x0F for status every 600 ms while visible. The six indicators are read-only for hardware. No loop audio or position is transferred. Demo pads simulate changes. A missing or stale reply clears the display. See [AxeFxControl](https://github.com/tysonlt/AxeFxControl) for status flags.

Test packets with `javac -d build src/Remote.java RemoteTest.java && java -cp build studio.remote.fm3.RemoteTest`. UI tests include simulated MIDI, long presses and touch input. No physical device tests yet.

## 0.5 Bluetooth connection recovery

Android BLE error 2 (SCAN_FAILED_APPLICATION_REGISTRATION_FAILED) means scanner registration failed before discovery. The code alone does not identify the underlying cause. Allow Nearby devices, close competing BLE apps and wait at least 31 seconds after a failure. Avoid rapidly repeating scans. Turn Bluetooth off and back on or restart the phone if necessary.

Use Set up → FM3 output → Known devices · No scan to try a paired, currently connected GATT or previously seen device. This list can include non-MIDI equipment. Only select your adapter. Some BLE MIDI devices never pair in Settings. For those use Scan BLE with the adapter in BLE MIDI mode and disconnected from other hosts. Android 8–11 may require Location enabled. If using the wireless USB receiver instead, connect it with USB OTG, then use USB / MIDI if Android lists the port. Enable MIDI output only after selecting the destination. Use Foot controller separately.

The app permits four scan starts per 31 seconds and pauses scans for 31 seconds after Android error 2 or 6. These are app retry limits, not a guarantee that the Android scanner is available. A scan ends on dismissal, app stop, failure or timeout. Known devices bypasses scanner registration. USB / MIDI enumerates Android MIDI service ports independently of Bluetooth discovery.

Scan policy regression: javac -d build src/ScanPolicy.java ScanPolicyTest.java && java -cp build studio.remote.fm3.ScanPolicyTest

## 0.6 Connection test and selection readback

Select the adapter under FM3 output and enable MIDI output. The app requests the current preset and scene on enable, on Test FM3 connection and after selection. The test does not load a preset. Live indicates that both replies arrived on the last check, Partial indicates one reply and Mismatch means the requested selection and returned selection differ. No reply does not establish whether one-way MIDI works. Watch the FM3 MIDI IN LED. The Android sent line confirms a local port write only. Names appear as received for visited presets and scenes. Version 0.7 adds indexed name sync. There is no continuous polling for external selections.

CC mode sends the Scene Select assignment with values 0–7. Match the MIDI channel and CC on both devices. FM3 SysEx mode sends function 0x0C without a CC mapping and requires a return port in this build. Preset switching uses bank CC 0 and PC in both modes. For default numbering on the FM3 enable Program Change, use PC offset 0 and disable custom PC Mapping if you do not need it. Save edits before loading another preset.

## 0.7 Preset names and direct scene selection

After selecting the FM3 adapter enable MIDI output. Scene command defaults to Auto, which uses Fractal function 0x0C when a return port is open and CC otherwise. The CC override uses the saved channel and Scene Select number. No automatic resend of write commands. The app checks the active scene number directly, retries a mismatched report once, and requests the current scene name if the scene number query times out. A mismatch shows the requested and reported numbers. Set up → Test FM3 connection also refreshes the active selection after external changes.

Once the FM3 returns its active preset and scene, the app queries the eight scene names for that preset. Presets → Sync presets reads 000–511 by indexed 0x0D name requests. No bank or program changes are needed. This is a name index, not a backup of tones, blocks or settings. Stay on the Presets screen for the scan. Stop sync, leaving the tab, changing scenes or selecting a preset cancels it and retains received names. Timeouts get one retry per slot. Three consecutive missing slots stop the run. Run Sync presets again to refresh. Cached names are local to the app, shared across adapters and visible in MIDI mode. Resync if switching rigs.

Regression tests use simulated replies. Check actual switching on your FM3 and confirm the selected scene after trying Auto. Hardware timing, mappings and adapter support need verification.

## 0.8 Preset recall

Set up → Preset command is independent of Scene command. Auto uses direct FM3 recall when the FM3 return port is open. Otherwise it sends CC 0 and Program Change. Select Program Change explicitly to keep a custom PC mapping. Save edits before changing presets. Loading a different preset can discard unsaved work.

The direct path uses the FM3 0x01 / 0x27 message described in [ForgeFX MIDI](https://github.com/sKuhLight/forgefx-midi/blob/HEAD/src/gen3/axe-fx-iii/setParam.ts). It recalls a numbered slot independently of the standard MIDI receive channel. This path still needs testing on your FM3 firmware and adapter. The app requests the current preset after 550 ms and checks again if it gets an old slot or misses the response. It never repeats the recall automatically. The MIDI screen identifies the command used and last reported selection.

With Program Change mode, match the receive channel and enable Program Change under Setup → MIDI/Remote → General. For one-to-one selection use MIDI PC Offset 0 and PC Mapping Off. Preserve any intentional mappings used by other controllers.

RemoteTest checks all 512 recall addresses and compares preset 475 to the published FM3 capture. The UI suite simulates a late reply, persistent mismatch, and manual PC fallback.

## 0.9 Hardware monitoring

In MIDI mode Stage and Pedals request the FM3 status dump. Only supported effect families actually present in the response appear, including numbered instances. Amp 1 has a separate scene panel. See the Stage ordering rules below. Inputs, outputs, shunts, system blocks and unrecognised IDs are omitted. Tap a pedal to request bypass with 0x0A or a previously configured first-instance CC override. The app waits for the reported state before changing colour. Press and hold to select a channel. Unavailable model names remain unknown.

Gig, Stage and Pedals check the active slot/name and scene approximately every 2.5 seconds while idle. Stage and Pedals also request block states at roughly 0.85 second intervals. Polling pauses during other reads and interaction. The live heading uses the current preset response, separate from the cached browser names. The amplifier graphic shows the scene, amp channel and bypass state, with no guessed model. No sync of all 512 names is required to refresh the current preset.

Tuner on sends the existing tuner command and opens the FM3 tuner page. In the absence of realtime MIDI reports, the app requests the FM3 detected frequency about seven times per second. FM3 frequency mode uses equal temperament with A4 at 440 Hz and cannot infer custom reference or string offsets. Realtime SysEx takes priority. Enable Setup → MIDI/Remote → General → Send Realtime SysEx. On and Off are mutually exclusive selections. Incoming realtime notes can also light On. Silence alone does not prove that the tuner is switched off. Leaving a session started by the app requests Off and returns the FM3 display to layout. FM3 mute settings apply. No microphone is used.

Protocol references include [ForgeFX telemetry](https://github.com/sKuhLight/forgefx-midi/blob/HEAD/src/gen3/axe-fx-iii/telemetry.ts) and its FM3 telemetry fixtures. The packet regression compares the tuner poll and a captured response. Simulations cover external preset changes, missing pedals, multiple instances, bypass feedback and tuner controls. Still requires physical confirmation over the wireless adapter.

## 0.10 Pedalboard

See [the roadmap](ROADMAP.md) for controls, limitations and proposed milestones.

## 0.11 Gear library

Pedals → Gear opens the offline search and Realistic / Classic switch. Long-press a pedal or tap the channel letter to see recognised models. Open Gear library and select a channel to label an unidentified model. Choosing a label changes only local display metadata. Clear removes it. Automatic matches have priority. Labels follow the preset slot, block instance and channel, separately for demo and live. Review labels after replacing presets at the same slot.

The app requests active model names on Pedals and Stage for supported selectors only. It never selects an inactive channel to inspect it. The status dump alone cannot identify an algorithm. An unrecognised name stays visible. Cab illustrations are manual speaker-layout labels and cannot identify a loaded IR. Artwork is original and illustrative, including the knob positions. Stage uses compact illustrations and the channel picker shows more detail.

Reference for effects, especially Drive and Compressor, is the [Fractal Audio Blocks Guide](https://www.fractalaudio.com/downloads/manuals/fas-guides/Fractal-Audio-Blocks-Guide.pdf). The curated library includes algorithm descriptions and suggested gear equivalents. Amp inspirations and firmware-specific aliases need independent verification. This build does not add parameter writes.

## 0.11.1 Equipment artwork

Select Pedals → Gear → Realistic. Tap a library thumbnail to inspect the front panel. Close returns to the same search. Artwork is bundled, works offline and sends no MIDI. Classic retains the compact pedal layout.

These are original illustrations using brand and model names for identification. Lettering, colour, hardware details and knob positions are illustrative. This independent project has no manufacturer affiliation. An amp reference is a suggested inspiration. A modified model may combine features of several products. Generic algorithms do not imply a hardware brand. The FM3 alias remains visible on Pedals and in the channel picker. No changes to FM3 commands or model detection in this release.

## 0.11.2 Custom artwork

Go to Pedals → Gear and select Realistic. Search for the gear model and tap its picture. Expand Generate image prompt to edit and copy a model-specific prompt. Paste it into an external generator and save the result. Prompt creation is offline and the app never uploads the image.

Use Add image or Replace image. Preview the selected PNG, JPEG or WebP before saving. The Android system document picker grants access only to your selection. The app accepts up to 12 MiB, 32 million pixels and 8192 pixels per side. A transparent PNG works best. Backgrounds in the source remain visible.

The app stores an optimised image and a thumbnail in local IndexedDB. The longest sides are limited to 1536 and 384 pixels. Images follow the gear library entry, including any Fractal aliases, across presets and both demo and live modes. Classic hides board artwork. Restore original deletes the local custom copy after confirmation. Your source file is unaffected. Keep the masters for other devices or reinstallation. Clearing app data removes local customisations.

## 0.11.3 Stage amp panel

In Realistic mode the active amplifier fills the scene panel. The crop adapts to the panel and uses the larger local image for custom artwork. Tap the panel to select a channel. The gear library retains the uncropped preview. Classic mode and unknown amps use the valve background.

## 0.11.4 Equipment finish

Open Pedals → Gear, tap an image and expand Generate image prompt. Choose New, Subtly aged, Vintage or Relic. New is the initial default. The selected finish carries across models and sessions on this device. The wear description adapts to the equipment. The selector changes prompt text only. Existing images stay intact. Reset text regenerates the prompt using the selected finish.

## 0.11.5 Live Amp 1 identification

Stage and Pedals use a read-only block request (function 0x1F, block 58) for the current Amp 1 channel. The older name query could display the first model in the list. The app now waits for a 0x74 header, consecutive 0x75 sections and a 0x76 end with matching value count. The FM3 amp type is value 6, indexed from zero. Model zero remains valid when a complete response reports it. A missing reply leaves the model unknown. Check with Stage → amp → Refresh from FM3. Automatic reads do not switch channels. Version 0.12 adds a separate manual scan.

The 331-entry name table and protocol reference come from [ForgeFX MIDI](https://github.com/sKuhLight/forgefx-midi), specifically src/gen3/fm3/rosters.generated.ts and the gen-3 block reader. The modified name table, licence and notices are embedded in assets/index.html. The bulk request is experimental on FM3 over DIN. Firmware and adapter compatibility still need a hardware comparison.

If needed, open the amp in Stage, tap Gear library, search Morgan and tap Label all channels. This overrides the displayed model across Amp 1 channels for this live preset slot only. Use FM3 clears that override. Review labels after replacing presets. These actions do not change the sound or write to the FM3.

## 0.11.6 Stage stability, routing and Looper beta

The Android window keeps the screen awake while visible. On late status replies the last board stays visible as Last known. Scene changes keep the layout and wait for fresh states before allowing bypass or channel commands. Changing presets clears the previous board. A delayed read cannot prove a cable or Bluetooth connection is healthy.

Stage and Pedals request the FM3 12-column by 4-row routing grid with function 01, subcommand 2E. Stage sorts effects left to right by column, then top to bottom. A saved arrangement overrides grid order on both Stage and Pedals. Choose Arrange → Use FM3 order to clear a custom order. Amp 1 retains its separate panel. Flow shows the amp in position with the other blocks. ∥ marks blocks in the same grid column that share a common upstream path, including paths through shunts. The display omits pass-through cells and does not draw every cable. Independent inputs may not show the marker.

Flow ? means the app did not verify the routing reply. Flow → Refresh flow retries. If no valid grid is available the app suggests a typical effects chain unless you saved a custom order. Recheck after changing routing in FM3-Edit. The decoder follows the FM3 layout in [ForgeFX MIDI](https://github.com/sKuhLight/forgefx-midi), src/gen3/axe-fx-iii/gridLayout.ts. Hardware and BLE transfer still need verification.

Looper opens in monitor mode. On a preset containing Looper 1 with recent block and looper replies, Enable controls allows Record, Play / Stop, Once, Reverse and Half speed. Check playback and stop with an expendable loop at rehearsal first. Record can replace audio. Overdub is an indicator, and record behaviour follows the FM3 settings. Version 0.12 adds Undo. Erase remains unavailable. Loss of status locks controls. Closing the screen does not stop playback or recording. Use the FM3 switches if feedback stops. Button and status fields follow ForgeFX MIDI and AxeFxControl.

## 0.11.7 Stage and scene changes

The MIDI tab is now Set up. Hide Cab on Stage changes only the display. Cab remains available in Pedals and Flow. Use Pedals → Arrange to save an order per preset. Suggested order is an estimate when the FM3 grid is unavailable.

Scene selection sends immediately. The first block refresh starts after 65 ms. Returning to a visited scene previews its cached blocks while waiting for confirmation. The cache clears on preset changes. Opening a preset never cycles through scenes to populate the cache.

Wah now requests bypass confirmation. If direct control fails, check the Wah modifier's Auto-Engage setting. For CC control, match Set up → Stage effect CC assignments → Wah 1 to the FM3 Wah 1 bypass CC and use Value mode. Test on hardware before performing.

## 0.12.0 Channel discovery and Stage looper

Install over the supplied v0.11.7 build. The APK is a signed test build. Verify MIDI behaviour at rehearsal.

### Channels and models

Open Stage and tap the amp or hold a pedal. A channel request waits for a direct reply or a fresh block report. One retry is sent after 800 ms if unconfirmed. Open Set up → MIDI diagnostics for a local log of the last 200 requests and replies. TX lists logical function, block and value in hex. RX shows the function and up to 32 payload bytes. The log is in memory only.

Automatic discovery reads active channels only. Live names can appear without a picture. Cached labels are saved by preset slot, title, block instance and channel. Recheck after editing a preset externally or using a second FM3 with the same preset names. A manual label is a display preference. Cab IR names and other unsupported lookups remain unavailable.

**Scan all channels changes the sound.** Mute the rig, save edits and keep the app open. Wait for the current preset to sync before starting. Each supported block has its own scan. Avoid switching scenes or presets while scanning. Stop scan requests the starting channel again. If the link drops, a preset changes or confirmation fails, verify the channel on the hardware. A cancelled or interrupted scan cannot guarantee restoration. No preset save is sent.

### Stage

Use Set up → Wah uses Auto-Engage to mark the Wah. AUTO is a manual reminder alongside the reported state. Expression control on the unit can override bypass. Pedals → Arrange accepts drag by name or arrow buttons. Use FM3 order clears the manual order. A previously verified grid is reused when slot, title and block list match. Flow → Refresh flow asks for the current routing. Suggested order is only an approximation when no grid is available.

### Looper

A preset with Looper 1 and MIDI feedback is required. Open Looper → Enable controls. Record and Overdub share a pad. Check the FM3 Record 2nd Press setting. Undo requests button 2 via function 0x0F. Its effect depends on the FM3 loop configuration and there is no dedicated success flag. No separate Clear or Redo command is sent.

Set up → controller profile → Learn offers Record / Dub, Play / Stop, Undo, Once, Reverse and Half speed. Enable controls on Looper and return to Stage to use the assignments there. Leaving these screens or losing fresh feedback can lock controls. Locking controls does not stop playback.

The Stage Looper button shows state and progress. The thin line under the amp shows the same position. A normalized playhead is requested via function 0x01, subcommand 0x19, effect 166, parameter 14. Firmware and MIDI adapters may differ. If unavailable, the app estimates position only after observing recording start and end. Estimates use ~ or Est. and account for direction and speed. Duration in seconds is approximate. External transport changes, polling latency, trim, quantization and missed feedback can affect timing. Demo uses a simulated clock.

Protocol references include ForgeFX MIDI gen3/axe-fx-iii/telemetry.ts, setParam.ts, gridLayout.ts and gen3/fm3/params.ts. Tests use simulated hardware messages. Physical FM3, BLE and footswitch checks are still needed.

## 0.13.0 Preset Sync

Open Presets → Preset Sync. The saved selection defaults to favourites. User slots start at 384, adjustable in Set up. Choose user, factory, current, range, selected numbers or all. The circular arrow on one row starts a single-preset setup. Quick all is a separate shortcut for all 512 names.

* Quick reads indexed names only. The browser shows cached names offline.
* Standard recalls each selected preset, reads scene names, the current block state and routing.
* Deep also visits all eight scenes and attempts model reads for supported active channels. A missing grid is marked Partial. Deep means the scene states and grid were collected. Model availability varies by firmware and block type.
* Skip already synced checks the local depth and name. It cannot detect external edits under the same name. Turn it off to refresh after editing. Sync missing favourites requests Deep for starred slots without a complete Deep record.

Save edits, mute your rig and leave the app open for Standard and Deep. Avoid using other controllers during preparation. Pause saves the remaining queue. Resume starts at the first unfinished preset. Cancel discards the remaining queue. The app attempts to restore the starting preset and scene after changing sounds. Check the hardware after interruption or disconnection. Unsaved edits cannot be restored.

Stage previews saved pedal states on scene selection. Pedal taps show the requested state while confirmation is pending. A different response or timeout can correct the display. Set up → Performance mode suppresses automatic model, routing and scene-name discovery. Live block reads and transport feedback continue. Use Flow or a channel panel for explicit reads. Preparation serializes requests and retries missing replies. Performance commands bypass that preparation queue during normal playing.

## 0.13.1 MIDI diagnostics

Set up → MIDI diagnostics shows outgoing requests in blue and decoded responses in green. Copy full log copies all retained entries including those hidden by filters. Log entries can contain preset names. Block and amp timeout warnings use a 2.5 second window and approximate matching. Sent means the app issued a request, without confirmation of delivery.

## 0.13.2 Performance and model discovery

Performance mode defaults on when no preference was saved. An explicit previous choice is retained. In this mode, opening Stage, the channel panel or Flow does not request a routing grid or bulk amp dump. Standard and Deep Sync skip grid reads. Deep still attempts short model reads and stores scene states. Its completion indicator does not certify model or routing coverage.

Connect both MIDI directions and choose Set up → Discover models & MIDI tests. Discover models reads supported active channels serially without changing sounds. Keep the current preset and scene selected while reading. After a usable reply, the app rechecks the channel and preset and saves the name locally. After a timeout, run again to continue with the next block. Change scenes manually and repeat for other channels. Model name forces a short read of the selected block even when cached. A short Amp 1 reply of 59 Bassguy Bright is ambiguous on this rig and is skipped, including when that is the actual model.

Current preset, Current scene, Block status, Channel and Bypass state are read-only checks. Routing and Amp dump are optional large-transfer tests that can interrupt wireless MIDI. The latter reads Amp 1 regardless of the selector. Try a wired MIDI interface with a return port if the adapter loses responses. Keep the same preset number and title to reuse saved names. Manual gear labels can override display names. Diagnostics remain available under Set up.

## 0.13.3 Delay model correction

Delay reads now target FM3 parameter 6 (model) instead of 7 (routing). The first launch clears old automatic Delay entries and automatic Rat Distortion labels. Manual labels remain. Short reads returning 59 Bassguy Bright, Rat Distortion or Digital Mono are marked unverified because each is the first entry in its list. Genuine matches can be labelled manually.

## FM3 import in 0.14.0

Under Presets → Import, open a saved FM3 .syx preset or bank. Check the destination slot for a single preset. Save to app replaces local scene, routing and model data for the listed slots and keeps manual labels. Reimport after saving changes on the FM3. Neither import method writes to the FM3.

The experimental MIDI option requests the stored preset. Unsaved edits are excluded. A large transfer can interrupt wireless MIDI. Prefer a file for wireless rigs. The MIDI response path has been tested by replay, pending a physical FM3 test.

The bundled read-only decoder is adapted from ForgeFX MIDI. With its checkout at /tmp/forgefx-midi, run `node vendor/bundle.mjs /tmp/forgefx-midi` using Node 24 to regenerate and `python test_import.py` with Playwright and Chromium to test sample files and replay.
