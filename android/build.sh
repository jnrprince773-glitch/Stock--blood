set -e
cd "$(dirname "$0")"; J=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf obj gen; mkdir -p obj gen
javac --release 8 -cp $J -d obj src/Main.java
dalvik-exchange --dex --output=classes.dex obj
aapt package -f -M AndroidManifest.xml -S res -A ../assets -I $J --min-sdk-version 24 --target-sdk-version 34 -F unsigned.apk
aapt add unsigned.apk classes.dex
zipalign -f 4 unsigned.apk aligned.apk
[ -f stocksense.keystore ] || keytool -genkeypair -keystore stocksense.keystore -storepass "$KSPASS" -keypass "$KSPASS" -alias ss -keyalg RSA -keysize 2048 -validity 10000 -dname CN=StockSense
apksigner sign --ks stocksense.keystore --ks-pass env:KSPASS --out StockSense-3.0.apk aligned.apk
apksigner verify StockSense-3.0.apk
