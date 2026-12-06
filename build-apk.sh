#!/usr/bin/env bash
# Genera el APK en tu ordenador. Necesitas: Node 20+, JDK 21 y el Android SDK (viene con Android Studio).
set -e
cd "$(dirname "$0")"
npm install
npx cap sync android
cd android
chmod +x gradlew
./gradlew assembleDebug
echo
echo "APK listo: $(pwd)/app/build/outputs/apk/debug/app-debug.apk"
