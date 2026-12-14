#!/bin/bash
set -eu
B=${TOOLS:-$ANDROID_HOME/build-tools/35.0.0}
J=${PLATFORM:-$ANDROID_HOME/platforms/android-35/android.jar}
D=$(mktemp -d)
mkdir -p build "$D/bin"
"$B/aapt2" compile --dir res -o "$D/res.zip"
"$B/aapt2" link -I "$J" --manifest AndroidManifest.xml -A assets -o "$D/app.apk" "$D/res.zip"
if [[ -n "${ECJ:-}" ]]; then
 java -jar "$ECJ" -1.8 -proc:none -bootclasspath "$J:$B/core-lambda-stubs.jar" -d "$D/bin" src/*.java
else
 javac -source 8 -target 8 -bootclasspath "$J:$B/core-lambda-stubs.jar" -d "$D/bin" src/*.java
fi
"$B/d8" --lib "$J" --min-api 26 --output "$D" "$D"/bin/studio/remote/fm3/*.class
(cd "$D"; zip -q app.apk classes.dex)
"$B/zipalign" 4 "$D/app.apk" "$D/aligned.apk"
test -f build/debug.jks || keytool -genkeypair -keystore build/debug.jks -storepass android -alias debug -keyalg RSA -validity 3650 -dname CN=Demo
"$B/apksigner" sign --ks build/debug.jks --ks-pass pass:android --out build/FractalRemote.apk "$D/aligned.apk"
"$B/apksigner" verify --verbose build/FractalRemote.apk
