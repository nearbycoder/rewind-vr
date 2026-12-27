# Native feasibility for Quest 3, Quest 3S and Android XR

**Ship the WebXR game.** The same Blood shop runs in a native process on Apple silicon and compiles to Android ARM64 machine code. A native headset app still needs an Android activity, an OpenXR session and a renderer. This repository has a headless test host. It has no native APK or headset performance results.

## Reproduce the check

Use Node 24, Blood 0.0.24, a C11 compiler (`cc`), Clang and LLD including `wasm-ld`. Put them on `PATH`. The object check also uses `ld.lld` and an ELF-aware `nm`. Apple’s LLVM `nm` works. On an Apple silicon Mac with Homebrew LLD, run these commands from the project root.

```sh
export PATH="$HOME/.blood/bin:/opt/homebrew/opt/lld/bin:$PATH"
node native/check.mjs
node native/check.mjs --android-object --keep
node --test tests/native/*.test.mjs
```

[check.mjs](../native/check.mjs) copies the current Blood game, vendored engine, workspace and lockfile into a fresh private temporary directory. It runs `blood pkg fetch` there, which takes the math package from Blood’s cache after the first time. The first fetch needs network access. The check never uses the web build’s compiler database or its generated Wasm. It needs neither npm packages nor a separate Blood XR checkout.

Each run prints JSON and exits nonzero on a mismatch. By default it removes its temporary directory. With `--keep`, the `artifacts` field gives the path to the outputs, including the standalone `rewind-smoke` command and its adjacent game library. The temporary sources and compiler database are still removed. Run the command again from any directory to repeat the C side without Node. Remove the retained directory when done.

## What the test proves

1. [replay.mjs](../native/replay.mjs) boots a fresh Wasm build with the [browser’s Store](../web/engine/store.js), the real catalog and Career seed 42. It scans the requested title, charges once, rejects a duplicate charge, advances to the next customer, rejects a corrupted save without changing state and restores the receipt.
2. [smoke.c](../native/smoke.c) links the same package compiled as a native shared library. It uses Blood’s generated `rewind.h`, registers the calling thread, boots the world, initializes the catalog and repeats the commands. It checks traps, compares every saved word and imports the Wasm receipt into the native game.
3. Both runs feed 90 synthetic stereo frames to `bxr_frame` with moving head and controller poses, a trigger press and the counter station selected. The test compares cumulative 32-bit FNV-1a checksums after **each** frame over the output header, active instance, draw and event buffers, environment, returned head and eye matrices and `store_signal`. It compares a separate checksum of the final mesh and material data, checks the advanced shift clock and compares the final save byte for byte.

The test exercises the [Blood XR frame ABI](../vendor/blood-xr/engine/abi/abi.blood) and the [game’s store bridge](../game/bridge.blood). A 90 Hz input interval is synthetic. There is no display, tracking runtime, texture upload, audio playback or GPU timing. The controller signal is observed, while the checkout commands are issued directly.

### Measured on 27 December 2026 UTC

Two concurrent clean runs with game sources at `05887cd` produced identical files on arm64 macOS 27.3 with Node 24.24.0, Blood 0.0.24, Apple Clang 21 and LLD 23.1.5. These are sample results. The reference is rebuilt on every run so edits to the scene can change them.

| Check | Observed |
| --- | --- |
| Career | 384 titles, $2.99 receipt, $94.99 in the till, 4,777 save words |
| Last stereo frame | 1,856 instances, 52 draws, 70,594 triangles, 29 meshes, 44 materials |
| Checksums | `c85ab138` across 90 frames and `7e263406` for geometry and materials |
| Game library | 979,340 bytes for the Mac dylib and 895,162 bytes for Wasm |
| Android object | 3,997,848 bytes, ELF64 AArch64 relocatable, 20 defined `bxr_*` and `store_*` functions |

The C host also passed under AddressSanitizer and UndefinedBehaviorSanitizer. The tests include a deliberately altered frame checksum to verify that the command fails on divergence.

## Android build levels

**Without an NDK**, `--android-object` runs Blood’s `--target android-arm64` code generator. [cc-object.sh](../native/cc-object.sh) passes the compiler’s real object list to `ld.lld -r` in place of the final shared-library link. The check verifies the ELF architecture, file type and the game symbols declared by Blood. The retained `arm64-v8a/rewind.o` has unresolved Android libc and compiler runtime references. It cannot be loaded or installed. The adapter depends on Blood 0.0.24’s linker arguments and fails on unexpected invocations.

**With an installed [Android NDK](https://developer.android.com/ndk/guides/other_build_systems)**, use r27 or newer. Set the path to the versioned NDK root containing `toolchains/llvm`.

```sh
export ANDROID_NDK_HOME="/absolute/path/to/your/ndk/version"
node native/check.mjs --android --keep
node --test tests/native/*.test.mjs
```

Blood emits Android LLVM modules. NDK Clang compiles them, links the shared library with undefined symbols forbidden and compiles the C command. Blood 0.0.19 needed the host’s Clang for the modules, because it left rotate intrinsics undeclared and the NDK r27 compiler refused them. The intended outputs under `arm64-v8a/` are `librewind.so`, `rewind.h` and `rewind-smoke`. It checks AArch64 ELF types, dynamic game exports and at least 16 KiB alignment for each load segment. Blood’s native target uses the API 28 ABI. An app’s manifest SDK levels are a separate choice. Check [16 KiB page support](https://developer.android.com/guide/practices/page-sizes) again for all libraries, RELRO, package alignment and runtime behavior before shipping.

**Verified in GitHub Actions.** The [release workflow](../.github/workflows/publish.yml) links `librewind.so` and `rewind-smoke` with the runner’s NDK on every push. The development Mac has no NDK, so the test skips there unless `ANDROID_NDK_HOME` is set. Running the library on an Android device, in an emulator or in a headset remains unverified.

For an optional smoke run after linking, use Android SDK Platform Tools and one authorized arm64 device in developer mode. Set `OUT` to the reported `artifacts` directory. The build itself never touches a device.

```sh
set -e
OUT="/path/from/artifacts"
adb shell getprop ro.product.cpu.abilist
remote=$(adb shell mktemp -d /data/local/tmp/rewind.XXXXXX)
adb push "$OUT/arm64-v8a/librewind.so" "$OUT/arm64-v8a/rewind-smoke" "$remote/"
adb shell "cd '$remote' && chmod 700 rewind-smoke && LD_LIBRARY_PATH=. ./rewind-smoke"
adb shell "cd '$remote' && rm librewind.so rewind-smoke && cd .. && rmdir '$remote'"
```

Expect the same JSON as the local `matched` object and exit status zero. This checks Android loading and simulation in a shell process. An OpenXR activity is a separate milestone.

## From a shell process to a headset

Start with the [Khronos hello_xr sample](https://github.com/KhronosGroup/OpenXR-SDK-Source/tree/main/src/tests/hello_xr) and one host with two Android manifest variants. Both launchers need `org.khronos.openxr.intent.category.IMMERSIVE_HMD`. Check the current store requirements again at release.

- **Meta Quest 3 and Quest 3S.** Use the [Khronos Android loader supported by Meta](https://developers.meta.com/vr/documentation/native/android/mobile-openxr/) (1.0.34 or newer on Horizon OS v62+). The [release manifest](https://developers.meta.com/vr/resources/publish-mobile-manifest/) adds `com.oculus.intent.category.VR`, required `android.hardware.vr.headtracking` version 1 and `com.oculus.supportedDevices` set to `quest3|quest3s`. Meta currently recommends minimum SDK 32 and lists target SDK 34 for immersive apps. Follow [Meta’s hand input declarations](https://developers.meta.com/vr/documentation/native/android/mobile-hand-tracking/) when enabling hands.
- **Android XR.** Follow [Google’s OpenXR setup](https://developer.android.com/develop/xr/openxr/get-started). Require `android.software.xr.api.openxr`, declare `libopenxr.google.so` with `android:required="false"` and set `android.window.PROPERTY_XR_ACTIVITY_START_MODE` to `XR_ACTIVITY_START_MODE_FULL_SPACE_UNMANAGED`. Request `android.permission.HAND_TRACKING` at runtime for joint poses. Check [extension support](https://developer.android.com/develop/xr/openxr/extensions) at runtime and [Play distribution](https://developer.android.com/develop/xr/package-and-distribute) before packaging.

### Implementation and acceptance order

1. **Session.** Add an Android activity and lifecycle handling, initialize the Android OpenXR loader, select the stereo view configuration, create a graphics binding and swapchains, then clear both eyes. Verify launch, focus loss, sleep, resume and exit on each device.
2. **Draw the actual counter.** Drive `xrWaitFrame`, `xrBeginFrame`, predicted-time view location, swapchain acquire/wait/release and `xrEndFrame`. Honor `shouldRender`. Upload Blood meshes and materials on revision changes, then issue the instanced draw list using the **returned** view matrices. The ABI uses OpenGL depth. Convert it at a Vulkan boundary. [Meta recommends Vulkan](https://developers.meta.com/vr/documentation/native/android/os-vulkan-opengl/). A GLES prototype could reuse more of the WebGL shaders.
3. **Interaction.** Map actions for aim, grip, select, squeeze, sticks and haptics. For `XR_EXT_hand_tracking`, map joints by name to the ABI’s 25 WebXR joints, omitting the OpenXR palm. Clear lost tracking and support permission denial. Port the [web host’s](../web/engine/host.js) controls and signal handling, including panel selection and dispatch of store commands. Complete a real rental and rewind a return using both controllers and hands.
4. **Finish the host.** Bring over the catalog, cover atlases, fonts, dynamic screens, film and arcade logic, audio decoding and spatial playback. Persist versioned `store_read` data in app storage, validate it with `store_restore` and test interrupted saves. Measure frame deadlines, memory, heat and comfort in a busy shop on Quest 3, Quest 3S and an Android XR headset separately.

For installed web distribution on Quest, [Meta’s WebXR PWA](https://developers.meta.com/vr/documentation/web/pwa-webxr/) and [packaging guide](https://developers.meta.com/vr/documentation/web/pwa-packaging/) describe a browser-backed option with HTTPS, signing and verified Digital Asset Links. [Chrome on Android XR supports WebXR](https://developer.android.com/develop/xr/web). Immersive launch from a packaged web activity there remains unverified.
