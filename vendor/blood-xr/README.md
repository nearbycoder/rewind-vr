# Blood XR runtime

Vendored from [nearbycoder/blood-xr at d506d07](https://github.com/nearbycoder/blood-xr/tree/d506d07a329da6260f1853dfb70d683c4990aae4), MIT. This is the subset used to run Be Kind, Rewind. Blood 0.0.19 and the upstream math dependency are pinned by the root workspace. The B612 atlas has a separate OFL notice in assets/font.

The game uses the published Blood frame ABI, instanced geometry, interactions, flat controls, WebXR input and WebGL2 renderer. Store-specific extensions are marked REWIND in the host. The engine has no dependency on a replacement renderer. The game package adds store_* exports for commands and portable save records.
