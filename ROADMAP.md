# Fractal Remote roadmap

The FM3 Mk II Turbo is the reference rig. These are proposed milestones, not promised release dates. The stage controls should stay usable without a network connection.

## 0.10 · Pedalboard

The board displays supported FM3 instances and their reported bypass states. Tap a footswitch to request bypass, then watch for confirmation. Tap the channel letter or hold the pedal for the channel picker. Model text uses the device reply where available. Unknown models show their channel. The board never cycles through sounds to discover model names.

In Arrange, star important pedals and move them up or down. Done returns to performance mode. Pinned filters the current preset. The device stores layouts separately for live and demo use. Changing presets resets the filter. Tap tempo remains a local reference.

## 0.11 · Gear library

Offline equipment names, illustrated pedal and Stage views, manual channel labels and Classic mode. Check aliases against the actual rig during the next reliability pass.

## 0.11.x · Live reliability

- Verify preset recall across 127/128, 255/256 and 383/384. Test rapid scene switching, physical footswitch changes, adapter sleep, reconnects and folding the phone.
- Compare tuner readings with the FM3 front panel. Verify effect names and bypass states against the same preset in FM3-Edit. Flag missing or stale data.
- Add a diagnostics view and a stage lock that prevents accidental preset changes.

The release check is a rehearsal with the Fold and tablet tested separately over M-VAVE. A lost connection must be visible, and reconnecting must not recall a sound.

## 0.12 · Controllers and performance

The 0.12.0 test build includes channel confirmation, manual discovery, cached grid order, MIDI diagnostics and looper position, Undo and transport mappings. Rehearse with a disposable loop to check Undo, the FM3 position marker, half speed, and both controller profiles. Remaining work follows.

- Expand MIDI Learn to include block bypass, channel selection and tuner. Provide independent Chocolate and Graviton M1 layouts.
- Add a ten-switch mirror and test press/release behaviour with the actual controller messages.
- Verify hardware tap tempo and looper transport before enabling them. Keep destructive looper actions guarded.

## 0.13 · Editing, phase two

- Start with read-only parameter inspection for Drive and Delay. Check ranges, units, active channels and firmware differences against FM3-Edit.
- Add an Edit tab beside Channels. Start with Simple controls, then expand to Expert parameters and the amplifier.
- Verify each write by reading it back. Keep preset storage explicit and provide a way to revert unsaved edits.

## 0.14 · Setlists and signal flow

- Save ordered songs with preset and scene references, section names, notes and tempo. Add offline export and import.
- Show real routing only after validating grid data and parallel paths against FM3-Edit. The pedalboard order is personal and independent of audio routing.

## 1.0 · Gig release

Run a full set with reconnect, orientation, battery and screen-wake checks. Verify upgrade and backup recovery. Establish a private repository and stable release signing before distribution.
