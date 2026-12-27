#!/bin/sh
# BLOOD_CC for --android-object only. Blood 0.0.24 passes the Android cdylib's
# input objects to the linker in a response file. Combine those objects without
# resolving Bionic or compiler runtime references. The output is an ELF .o.
set -eu
case "$1" in
  --version|-v|-c) exec clang "$@" ;;
  @*.rsp)
    case " $* " in
      *" --target=aarch64-unknown-linux-android28 "*" -shared "*)
        if [ "$2" = -o ]; then exec ld.lld -r "$1" -o "$3"; fi ;;
    esac ;;
esac
echo "Unexpected Blood compiler invocation. Check the 0.0.24 Android link arguments." >&2
exit 1
