#!/bin/bash
# Turns the plain Capacitor iOS project (made by `npx cap add ios`) into Daftar's iPhone app.
# Runs on the GitHub Mac runner, after `npx cap add ios` and before the build.
set -euo pipefail
cd "$(dirname "$0")/.."
APP=ios/App/App
PLIST=$APP/Info.plist
PB=/usr/libexec/PlistBuddy

# 1) Daftar's own screen controller and the print plugin, added to the Xcode target
cp ios-native/PrintPlugin.swift ios-native/MainViewController.swift "$APP/"
ruby -e '
require "xcodeproj"
p = Xcodeproj::Project.open("ios/App/App.xcodeproj")
t = p.targets.find { |x| x.name == "App" }
g = p.main_group.find_subpath("App", false) || p.main_group
%w[PrintPlugin.swift MainViewController.swift].each do |f|
  next if g.files.any? { |r| r.path == f }
  t.add_file_references([g.new_reference(f)])
end
p.save
'
# the main screen uses MainViewController instead of the stock one
sed -i '' 's/customClass="CAPBridgeViewController" customModule="Capacitor"/customClass="MainViewController" customModule="App" customModuleProvider="target"/' "$APP/Base.lproj/Main.storyboard"
grep -q 'customClass="MainViewController"' "$APP/Base.lproj/Main.storyboard"

# 2) name under the icon, languages, phone only, upright only
$PB -c "Set :CFBundleDisplayName دفتر" "$PLIST" 2>/dev/null || $PB -c "Add :CFBundleDisplayName string دفتر" "$PLIST"
$PB -c "Delete :CFBundleLocalizations" "$PLIST" 2>/dev/null || true
$PB -c "Add :CFBundleLocalizations array" "$PLIST"
$PB -c "Add :CFBundleLocalizations:0 string ar" "$PLIST"
$PB -c "Add :CFBundleLocalizations:1 string en" "$PLIST"
$PB -c "Delete :UISupportedInterfaceOrientations" "$PLIST" 2>/dev/null || true
$PB -c "Add :UISupportedInterfaceOrientations array" "$PLIST"
$PB -c "Add :UISupportedInterfaceOrientations:0 string UIInterfaceOrientationPortrait" "$PLIST"
$PB -c "Delete :UISupportedInterfaceOrientations~ipad" "$PLIST" 2>/dev/null || true

# 3) why the app asks for each permission (Apple shows these in the permission box)
setkey(){ $PB -c "Delete :$1" "$PLIST" 2>/dev/null || true; $PB -c "Add :$1 string $2" "$PLIST"; }
setkey NSCameraUsageDescription "دفتر بيستخدم الكاميرا لتصوير الفواتير والإيصالات وقراءة الباركود. Daftar uses the camera to photograph invoices and receipts and to scan barcodes."
setkey NSPhotoLibraryUsageDescription "دفتر بيستخدم الصور لترفق فاتورة أو إيصال بالحركة. Daftar uses your photos to attach an invoice or receipt to a record."
setkey NSPhotoLibraryAddUsageDescription "دفتر بيحفظ الفواتير والتقارير على جهازك لما تطلب. Daftar saves invoices and reports to your device when you ask."
setkey NSMicrophoneUsageDescription "دفتر بيستخدم المايك لما تحكي للمساعد الصوتي عشان يسجّل الحركة. Daftar uses the microphone when you talk to the voice assistant to record an entry."
setkey NSLocationWhenInUseUsageDescription "دفتر بيستخدم موقعك بس لما يسجّل الموظف حضوره من الموقع. Daftar uses your location only when a worker checks in on site."
$PB -c "Delete :ITSAppUsesNonExemptEncryption" "$PLIST" 2>/dev/null || true
$PB -c "Add :ITSAppUsesNonExemptEncryption bool false" "$PLIST"

# 4) Daftar's icon and launch screen instead of Capacitor's
cp ios-native/icon-1024.png "$APP/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png"
for f in "$APP"/Assets.xcassets/Splash.imageset/*.png; do cp ios-native/splash-2732.png "$f"; done

echo "Daftar iOS patch done"
