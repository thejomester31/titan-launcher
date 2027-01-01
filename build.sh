#!/bin/bash
# Builds every app in apps/ for Windows + Mac and publishes a GitHub Release for any version that doesn't have one yet.
set -euo pipefail
mkdir -p dist
for dir in apps/gtb apps/gt1 apps/launcher; do
  id=$(node -p "require('./$dir/package.json').titanId")
  ver=$(node -p "require('./$dir/package.json').version")
  name=$(node -p "require('./$dir/package.json').productName")
  base=$(node -p "require('./$dir/package.json').titanZip")
  tag="$id-v$ver"
  if gh release view "$tag" >/dev/null 2>&1; then echo "$tag already released"; continue; fi
  echo "=== building $tag ==="
  files=()
  for pa in win32:x64:Windows darwin:arm64:Mac-AppleSilicon darwin:x64:Mac-Intel; do
    IFS=: read plat arch label <<<"$pa"
    ico=icon.ico; [ "$plat" = darwin ] && ico=icon.icns
    rm -rf build && mkdir build
    (cd "$dir" && npx --yes @electron/packager@18 . "$name" --platform=$plat --arch=$arch --electron-version=33.4.11 --icon=$ico --out=../../build --overwrite --app-copyright="Green Titan" --app-bundle-id="com.greentitan.$id")
    out="build/$name-$plat-$arch"; zip="$PWD/dist/$base-$label.zip"; rm -f "$zip"
    if [ "$plat" = win32 ]; then
      mv "$out" "build/$name"; (cd build && zip -qry -9 "$zip" "$name")
    else
      if command -v codesign >/dev/null; then
        codesign --force --deep --sign - "$out/$name.app"
        ditto -c -k --sequesterRsrc --keepParent "$out/$name.app" "$zip"
      else
        rcodesign sign "$out/$name.app"
        (cd "$out" && zip -qry -9 "$zip" "$name.app")
      fi
    fi
    files+=("$zip")
  done
  gh release create "$tag" "${files[@]}" --title "$name $ver" --notes "$name version $ver for Windows and Mac. Install and update it from the Titan Launcher." --target "$GITHUB_SHA"
done
