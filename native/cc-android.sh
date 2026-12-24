#!/bin/sh
# Blood 0.0.19's split LLVM modules require Clang 19+ for rotate intrinsics.
# Keep Android code generation on the tested host compiler. Delegate the actual
# shared-library link to the NDK so it supplies Android startup files and Bionic.
set -eu
case "$1" in
  --version|-c) exec clang "$@" ;;
  @*.rsp)
    case " $* " in
      *" --target=aarch64-unknown-linux-android28 "*" -shared "*)
        exec "$REWIND_NDK_CC" "$@" -Wl,-z,max-page-size=16384 -Wl,--no-undefined ;;
    esac ;;
esac
echo "Unexpected Blood compiler invocation. Check the 0.0.19 Android link arguments." >&2
exit 1
