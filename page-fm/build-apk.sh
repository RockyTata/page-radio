#!/bin/bash
# 一页电台安卓包：借用一页日历的壳，但放开联网、允许 http 电台、切到后台不停播。
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
out="${1:-$root/page-fm.apk}"
cd "$root"
export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home}"
export PATH="$JAVA_HOME/bin:$PATH"
sdk="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
bt="$sdk/build-tools/35.0.0"
jar="$sdk/platforms/android-35/android.jar"
keys="$HOME/.android/yiye"
shell="$root/../android"
tmp="$(mktemp -d "${TMPDIR:-/tmp}/yiye-fm.XXXXXX")"
mkdir -p "$tmp"/{classes,dex,assets/lib,res/values,res/drawable,res/mipmap-anydpi-v26}
cp index.html fm.js radio.css *.woff2 *.webp "$tmp/assets/"
cp lib/hls.min.js "$tmp/assets/lib/"
sed -e 's/package="vip.rocky233.yiye"/package="vip.rocky233.yiye.fm"/' \
    -e 's/android:versionCode="[^"]*"/android:versionCode="1"/' \
    -e 's/android:versionName="[^"]*"/android:versionName="0.1"/' \
    -e 's#android:label="一页日历"#android:label="@string/app_name"#' \
    -e 's/android:usesCleartextTraffic="false"/android:usesCleartextTraffic="true"/' \
    -e 's#<uses-permission android:name="android.permission.VIBRATE"/>#<uses-permission android:name="android.permission.VIBRATE"/><uses-permission android:name="android.permission.INTERNET"/>#' \
    -e 's/android:name=".MainActivity"/android:name="vip.rocky233.yiye.MainActivity"/' \
    "$shell/AndroidManifest.xml" > "$tmp/AndroidManifest.xml"
grep -q INTERNET "$tmp/AndroidManifest.xml"
# 电台要联网：只拦自己的 assets，别的请求放行；页面是 https，电台有 http 的，所以允许混合内容
# onPause 里不调 web.onPause()，不然一锁屏就断声
sed -e 's/0xfffbf7ef/0xff382018/g' \
    -e 's/s.setBlockNetworkLoads(true);/s.setBlockNetworkLoads(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);/' \
    -e 's/return new WebResourceResponse("text\/plain","utf-8",404,"Missing",null,new ByteArrayInputStream(new byte\[0\]));/if(!uri.toString().startsWith(HOME))return null;return new WebResourceResponse("text\/plain","utf-8",404,"Missing",null,new ByteArrayInputStream(new byte[0]));/' \
    -e 's/web.onPause();super.onPause();/super.onPause();/' \
    "$shell/src/MainActivity.java" > "$tmp/MainActivity.java"
grep -q 'MIXED_CONTENT_ALWAYS_ALLOW' "$tmp/MainActivity.java"
grep -q 'return null;return new' "$tmp/MainActivity.java"
sed -e 's/#fbf7ef/#382018/g' -e '/windowLight/s/>true</>false</g' "$shell/res/values/theme.xml" > "$tmp/res/values/theme.xml"
printf '<resources><string name="app_name">一页电台</string></resources>\n' > "$tmp/res/values/label.xml"
cp radio-emblem.xml "$tmp/res/drawable/emblem.xml"
cat > "$tmp/res/mipmap-anydpi-v26/launcher.xml" <<'ICON'
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/paper"/>
    <foreground android:drawable="@drawable/emblem"/>
</adaptive-icon>
ICON
"$bt/aapt2" compile --dir "$tmp/res" -o "$tmp/res.zip"
"$bt/aapt2" link --manifest "$tmp/AndroidManifest.xml" -I "$jar" -A "$tmp/assets" -0 webp -0 woff2 -o "$tmp/app.apk" "$tmp/res.zip"
javac -encoding UTF-8 --release 11 -classpath "$jar" -d "$tmp/classes" "$tmp/MainActivity.java"
"$bt/d8" --min-api 26 --release --lib "$jar" --output "$tmp/dex" "$tmp/classes"/vip/rocky233/yiye/*.class
(cd "$tmp/dex"; zip -q "$tmp/app.apk" classes.dex)
"$bt/zipalign" -p 4 "$tmp/app.apk" "$tmp/aligned.apk"
"$bt/apksigner" sign --ks "$keys/release.p12" --ks-pass "file:$keys/pass" --ks-key-alias yiye --out "$out" "$tmp/aligned.apk"
"$bt/apksigner" verify "$out" && "$bt/aapt2" dump badging "$out" | head -3
echo "一页电台安装包 $out"
