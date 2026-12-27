# Blood XR runtime

Vendored from [nearbycoder/blood-xr at d506d07](https://github.com/nearbycoder/blood-xr/tree/d506d07a329da6260f1853dfb70d683c4990aae4), MIT. This is the subset used to run Be Kind, Rewind. Blood 0.0.24 and the upstream math dependency are pinned by the root workspace. The B612 atlas has a separate OFL notice in assets/font.

The game uses the published Blood frame ABI, instanced geometry, interactions, flat controls, WebXR input and WebGL2 renderer. Store-specific extensions are marked REWIND in the host. The engine has no dependency on a replacement renderer. The game package adds store_* exports for commands and portable save records.

The engine’s move to Blood 0.0.24 ([e7ff65e](https://github.com/nearbycoder/blood-xr/commit/e7ff65e113f9fdc4af2475fa6c96d99f93e27d00)) is applied in [world.blood](engine/world/world.blood). `World.write_stream` lends whole buffers with `[..]`, because the compiler now counts what `Vec.slice_mut` returned as borrowed until the function ends.

The shared Blood XR arm-swing fixes are applied on top of this snapshot in [swing.blood](engine/interact/swing.blood) (Git blob `42bb11e88ebcd052c836d11d996be8f8849fd8c8`) and [swing_tests.blood](engine/interact/swing_tests.blood) (`6c75816aabbf1865f6d0b29aa2ef62e648cfbb31`). The recognizer checks that both hands return along the previous stroke, including its lift. The shop keeps arm-swing running off. Run `blood test vendor/blood-xr/engine/interact` and repeat with `--seeds 128` to check the recognizer.

The local controller tracking fix in [tracker.blood](engine/input/tracker.blood) accepts either a grip or an aim pose. If both go missing, the stick goes neutral, an existing hold gets the usual 350 ms of grace and new presses wait for release. The raw WebXR frame stays unchanged. Run `blood test vendor/blood-xr/engine/input` for the [tracker tests](engine/input/tracker_tests.blood). The shop also exercises pose loss through an emulated Quest in `npm run test:e2e`.

The REWIND extension in [core.js](host/core.js) exposes `refreshViews()` so the host can rebind the engine’s shared buffers when a store export grows WebAssembly memory between frames.
