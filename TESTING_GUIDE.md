# TillInfinity Testing Guide

## Overview
This guide covers all testing options for the TillInfinity Android app after fixing the JavaPoet issue.

---

## 🚀 Quick Testing Options

### Option 1: Build the APK (Recommended for First Test)
```powershell
# Clean and build the debug APK
.\gradlew clean assembleDebug --no-daemon
```
**APK Location:** `app\build\outputs\apk\debug\app-debug.apk`

**Install on Device/Emulator:**
```powershell
# If ADB is configured
adb install app\build\outputs\apk\debug\app-debug.apk
```

---

### Option 2: Run on Emulator/Device from Android Studio
1. **Open Android Studio**
2. **Connect device** or **start emulator**
3. Click the **Run** button (green play icon) or press `Shift+F10`
4. Select your target device
5. Wait for app to install and launch

---

### Option 3: Build and Run via Gradle
```powershell
# Install and run on connected device
.\gradlew installDebug --no-daemon

# Run the app
adb shell am start -n com.tillinfinity.app/.MainActivity
```

---

## 🧪 Running Tests

### Unit Tests (Local JVM Tests)
```powershell
# Run all unit tests
.\gradlew test --no-daemon

# Run specific test class
.\gradlew test --tests "com.tillinfinity.app.ExampleUnitTest" --no-daemon

# Run with detailed output
.\gradlew test --no-daemon --info

# Generate test report
.\gradlew test --no-daemon
# Report location: app\build\reports\tests\testDebugUnitTest\index.html
```

### Instrumented Tests (Android Tests)
```powershell
# Run all instrumented tests (requires connected device/emulator)
.\gradlew connectedDebugAndroidTest --no-daemon

# Run specific instrumented test
.\gradlew connectedDebugAndroidTest --tests "com.tillinfinity.app.ExampleInstrumentedTest" --no-daemon

# Generate test report
# Report location: app\build\reports\androidTests\connected\debug\index.html
```

---

## 🔍 Verification Steps

### 1. Verify Build Success
```powershell
# Compile without building APK (fastest)
.\gradlew :app:compileDebugKotlin --no-daemon
```
**Expected:** `BUILD SUCCESSFUL` ✅

### 2. Check for Lint Issues
```powershell
# Run lint analysis
.\gradlew lint --no-daemon
# Report location: app\build\reports\lint-results.html
```

### 3. Verify Dependencies
```powershell
# Check dependency tree
.\gradlew :app:dependencies --no-daemon
```

---

## 📱 Manual Testing Checklist

Once the app is running on a device/emulator:

### Navigation Testing
- [ ] App launches without crashes
- [ ] Welcome/Splash screen appears
- [ ] Bottom navigation works (if implemented)
- [ ] Screen transitions are smooth

### Feature Testing
- [ ] User registration flow
- [ ] Login functionality
- [ ] Profile creation/editing
- [ ] Browse profiles/events
- [ ] Matching functionality
- [ ] Messaging system
- [ ] Event RSVP
- [ ] Verification process

### Data Persistence Testing
- [ ] Create data and close app
- [ ] Reopen app - data should persist
- [ ] Test offline functionality

### UI/UX Testing
- [ ] All buttons are clickable
- [ ] Forms validate input correctly
- [ ] Error messages display properly
- [ ] Loading states show correctly
- [ ] Dark/Light theme (if implemented)

---

## 🐛 Debugging During Testing

### View Logs
```powershell
# View all logs
adb logcat

# Filter by app
adb logcat | findstr "TillInfinity"

# Clear logs first, then view
adb logcat -c
adb logcat | findstr "com.tillinfinity.app"
```

### Check for Crashes
```powershell
# View crash logs
adb logcat -b crash

# View with timestamp
adb logcat -v time | findstr "AndroidRuntime"
```

---

## 📊 Test Coverage

### Generate Coverage Report
```powershell
# For debug build with coverage
.\gradlew createDebugCoverageReport --no-daemon
# Report location: app\build\reports\coverage\debug\index.html
```

---

## ⚡ Performance Testing

### Build Time Analysis
```powershell
# Build with scan
.\gradlew assembleDebug --scan --no-daemon
# Opens build scan in browser
```

### APK Size Check
```powershell
# Build release APK (optimized)
.\gradlew assembleRelease --no-daemon
# Check size at: app\build\outputs\apk\release\app-release-unsigned.apk
```

### Analyze APK
```powershell
# Generate APK analyzer report
.\gradlew :app:assembleDebug --no-daemon
# Then in Android Studio: Build > Analyze APK > Select app-debug.apk
```

---

## 🔧 Common Testing Issues & Solutions

### Issue: "No connected devices"
**Solution:**
```powershell
# List devices
adb devices

# If empty, enable USB debugging on device or start emulator
```

### Issue: Build fails with "Process terminated"
**Solution:**
```powershell
# Stop all Gradle daemons
.\gradlew --stop

# Clear cache and retry
.\gradlew clean --no-daemon
.\gradlew assembleDebug --no-daemon
```

### Issue: Tests fail with "ClassNotFoundException"
**Solution:**
```powershell
# Rebuild test sources
.\gradlew clean test --no-daemon --rerun-tasks
```

### Issue: Emulator is slow
**Solution:**
- Enable hardware acceleration (HAXM/WHPX)
- Increase emulator RAM
- Use ARM64 image with native execution

---

## 📝 Test Reports Location

After running tests, find reports at:
- **Unit Tests:** `app\build\reports\tests\testDebugUnitTest\index.html`
- **Instrumented Tests:** `app\build\reports\androidTests\connected\debug\index.html`
- **Lint Report:** `app\build\reports\lint-results.html`
- **Coverage Report:** `app\build\reports\coverage\debug\index.html`

---

## 🎯 Recommended Testing Workflow

### Before Committing Code:
1. ✅ Run unit tests: `.\gradlew test --no-daemon`
2. ✅ Run lint: `.\gradlew lint --no-daemon`
3. ✅ Build successfully: `.\gradlew assembleDebug --no-daemon`

### Before Release:
1. ✅ Run all tests (unit + instrumented)
2. ✅ Manual testing on multiple devices
3. ✅ Check APK size
4. ✅ Test on minimum SDK version (API 21)
5. ✅ Test on latest SDK version (API 36)

---

## 🚀 Quick Start Testing (First Time)

If this is your first time testing after the JavaPoet fix:

```powershell
# 1. Clean build
.\gradlew clean --no-daemon

# 2. Build debug APK
.\gradlew assembleDebug --no-daemon

# 3. Run unit tests
.\gradlew test --no-daemon

# 4. Install on device/emulator (if connected)
adb install app\build\outputs\apk\debug\app-debug.apk

# 5. Launch the app
adb shell am start -n com.tillinfinity.app/.MainActivity
```

---

## 📞 Need Help?

- **Build Issues:** Check `BUILD-AND-RUN.md`
- **JavaPoet Issue:** Check `JAVAPOET_FIX_SUMMARY.md`
- **Gradle Issues:** Run `.\gradlew --status` to check daemon status

---

**Last Updated:** February 7, 2026
**Status:** Ready for Testing ✅

