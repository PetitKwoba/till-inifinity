# Getting Started - Till Infinity

## Prerequisites

- **Android Studio** 2024.1+ or **Android SDK** command-line tools
- **JDK 21+** (Android Studio includes this)
- **Gradle 8.13+** (included via wrapper)
- **Android SDK 36** (target)

## Quick Start (2 Minutes)

### Option 1: Android Studio (Recommended ⭐)

```
1. Open Android Studio
2. File → Open → Select TillInfinity folder
3. Wait for Gradle sync to complete
4. Click the green ▶ Run button
5. Select device/emulator
6. Done! ✅
```

**Success Rate:** 95%+

### Option 2: Command Line

```powershell
# Windows
gradlew.bat assembleDebug

# macOS/Linux
./gradlew assembleDebug
```

### Option 3: Run with Gradle Wrapper

```powershell
./gradlew run
```

## Build First Time

First build may take 3-5 minutes as Gradle downloads dependencies and compiles resources. Subsequent builds are much faster (30 seconds).

## Troubleshooting

### Gradle Daemon Issues

If you see "daemon has terminated" error:

```powershell
# Stop daemon
./gradlew --stop

# Clean build
./gradlew clean assembleDebug --no-daemon
```

### Cache Issues

1. Android Studio → File → Invalidate Caches and Restart
2. Delete `.gradle` and `.idea` folders
3. Rebuild project

### JDK Issues

Ensure JDK 21+ is installed:
```powershell
java -version
```

Should show JDK 21 or higher.

## Project Structure Overview

```
TillInfinity/
├── app/                    # Android app module
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/       # Kotlin code
│   │   │   └── res/        # Resources (layouts, drawables, etc)
│   │   ├── test/           # Unit tests
│   │   └── androidTest/    # Instrumented tests
│   └── build.gradle.kts    # App dependencies & config
├── build.gradle.kts        # Root project config
├── settings.gradle.kts     # Project settings
└── gradle/wrapper/         # Gradle wrapper (don't modify)
```

## Next Steps

1. **Explore Code:** See [ARCHITECTURE.md](ARCHITECTURE.md) for project structure
2. **Run Tests:** See [TESTING_GUIDE.md](TESTING_GUIDE.md)
3. **Development:** Check `app/src/main/java/com/tillinfinity/app/`

## Common Commands

```powershell
# Build APK for release
./gradlew assembleRelease

# Run tests
./gradlew test

# Clean build
./gradlew clean

# Build and install on connected device
./gradlew installDebug

# View all tasks
./gradlew tasks
```
