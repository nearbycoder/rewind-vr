# Blood XR runtime

Vendored from [nearbycoder/blood-xr at d506d07](https://github.com/nearbycoder/blood-xr/tree/d506d07a329da6260f1853dfb70d683c4990aae4), MIT. This is the subset used to run Be Kind, Rewind. Blood 0.0.19 and the upstream math dependency are pinned by the root workspace. The B612 atlas has a separate OFL notice in assets/font.

The game uses the published Blood frame ABI, instanced geometry, interactions, flat controls, WebXR input and WebGL2 renderer. Store-specific extensions are marked REWIND in the host. The engine has no dependency on a replacement renderer. The game package adds store_* exports for commands and portable save records.

The shared Blood XR arm-swing fix is applied on top of this snapshot in [swing.blood](engine/interact/swing.blood) (Git blob `cdf3883083052fc33e31e9c06ff96bb6fb601fc9`) and [swing_tests.blood](engine/interact/swing_tests.blood) (`f7b6ce7549bfbd32196547195e80c05eaf300b5f`). The shop keeps arm-swing running off. Run `blood test vendor/blood-xr/engine/interact` and repeat with `--seeds 128` to check the recognizer.

The local controller tracking fix in [tracker.blood](engine/input/tracker.blood) accepts either a grip or an aim pose. If both go missing, the stick goes neutral, an existing hold gets the usual 350 ms of grace and new presses wait for release. The raw WebXR frame stays unchanged. Run `blood test vendor/blood-xr/engine/input` for the [tracker tests](engine/input/tracker_tests.blood). The shop also exercises pose loss through an emulated Quest in `npm run test:e2e`.

The REWIND extension in [core.js](host/core.js) exposes `refreshViews()` so the host can rebind the engine’s shared buffers when a store export grows WebAssembly memory between frames.
