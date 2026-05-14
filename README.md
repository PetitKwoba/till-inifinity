# Till Infinity - LDS Dating App

A complete, production-ready LDS (Latter-day Saint) dating app built with **Kotlin**, **Jetpack Compose**, and **Material Design 3**.

## Quick Links

- 🚀 **[Getting Started](GETTING_STARTED.md)** - Build and run the app
- 🏗️ **[Architecture](ARCHITECTURE.md)** - Project structure and technical details
- ✅ **[Testing Guide](TESTING_GUIDE.md)** - Running tests
- 📇 **[File Index](INDEX.md)** - Complete project navigation

## Project Overview

| Property | Value |
|----------|-------|
| **App Name** | Till Infinity |
| **Package** | com.tillinfinity.app |
| **Min SDK** | 21 |
| **Target SDK** | 36 |
| **Architecture** | MVVM + Clean Architecture |
| **Language** | Kotlin |
| **UI Framework** | Jetpack Compose + Material Design 3 |

## What's Included

### ✅ Complete Features

- **Onboarding** - Welcome, SignUp, Login flows
- **Discover** - Swipeable profile discovery cards with like/pass actions
- **Matches** - Matches list with last message preview and unread indicators
- **Events** - Filterable community events (mixers, hikes, service projects)
- **Profile** - User profile with verification badges and settings
- **Chat** - One-on-one messaging with real-time indicators
- **Settings** - Dark mode, notifications, online status preferences
- **Community** - Safety tips and community standards

### ✅ Technical Stack

| Layer | Technology |
|-------|-----------|
| **UI** | Jetpack Compose + Material Design 3 |
| **Navigation** | Jetpack Compose Navigation |
| **State** | ViewModel + StateFlow/MutableState |
| **DI** | Hilt |
| **Database** | Room (SQLite) |
| **Preferences** | DataStore |
| **Networking** | Retrofit/OkHttp (mock setup) |
| **Testing** | JUnit 4, Mockito |

### ✅ Database

10 Room entities with 10 DAOs:
- Users, Profiles, Photos
- Matches, Messages
- Events, RSVPs
- Reports, Blocked Users, Likes

## Getting Started

### Prerequisites

- Android Studio 2024.1+ (or Android SDK tools)
- JDK 21+
- Android SDK 36

### Quickest Start

```powershell
# 1. Open in Android Studio
# 2. Click the green Run button ▶
# 3. Select device/emulator
# 4. Done! 🎉
```

See [GETTING_STARTED.md](GETTING_STARTED.md) for detailed instructions and troubleshooting.

## Project Structure

```
TillInfinity/
├── GETTING_STARTED.md       ← Start here!
├── ARCHITECTURE.md          ← Technical details
├── TESTING_GUIDE.md         ← Running tests
├── INDEX.md                 ← Full file reference
├── README.md                ← You are here
│
├── app/                     # Android app module
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/tillinfinity/app/
│   │   │   │   ├── ui/            # UI Layer (Screens, ViewModels, Themes)
│   │   │   │   ├── domain/        # Domain Layer (Models, Interfaces)
│   │   │   │   ├── data/          # Data Layer (Repositories, Database)
│   │   │   │   └── di/            # Dependency Injection
│   │   │   └── res/               # Resources (layouts, strings, images)
│   │   ├── test/                  # Unit tests
│   │   └── androidTest/           # Instrumented tests
│   └── build.gradle.kts           # App dependencies
│
├── build.gradle.kts         # Root project config
├── settings.gradle.kts      # Module settings
├── gradle/                  # Gradle wrapper config
├── gradlew & gradlew.bat    # Gradle wrapper scripts
└── FIX-DAEMON.bat           # Gradle daemon fix script
```

## Common Tasks

### Build the App

```powershell
# Debug build
./gradlew assembleDebug

# Release build
./gradlew assembleRelease

# Clean build
./gradlew clean assembleDebug
```

### Run Tests

```powershell
# Unit tests
./gradlew test

# All tests
./gradlew testDebug
```

### Install on Device

```powershell
./gradlew installDebug
```

### Gradle Issues

```powershell
# Stop daemon (fixes most daemon issues)
./gradlew --stop

# Clean build without daemon
./gradlew clean assembleDebug --no-daemon
```

## Architecture Highlights

### MVVM + Clean Architecture

```
Compose UI → ViewModel → Repository → DAO → Room Database
```

### Dependency Injection (Hilt)

All major components are dependency-injected:
- ViewModels receive repositories
- Repositories receive DAOs and data sources
- Database, DAOs, and preferences are singletons

### Repository Pattern

Repositories abstract data sources:
- Database operations via DAOs
- Network operations via Retrofit (mock currently)
- Local preferences via DataStore

### Testing

Mockito and JUnit 4 for testable code:
- Mock repositories in unit tests
- In-memory database for DAO tests
- Instrumented tests for UI integration

## Tech Stack Details

- **Compose:** Declarative UI with reactive state management
- **Material 3:** Latest Material Design with customizable theming
- **Coroutines:** Async/await for database and network operations
- **Flow:** Reactive streams for state and data

## Next Steps

1. **New to the project?** → See [GETTING_STARTED.md](GETTING_STARTED.md)
2. **Need technical details?** → See [ARCHITECTURE.md](ARCHITECTURE.md)
3. **Want to run tests?** → See [TESTING_GUIDE.md](TESTING_GUIDE.md)
4. **Looking for a file?** → See [INDEX.md](INDEX.md)

## Troubleshooting

### App Won't Build

1. **Gradle daemon crashed?** Run `FIX-DAEMON.bat` or `./gradlew --stop`
2. **Java errors?** Ensure JDK 21+: `java -version`
3. **Sync issues?** Android Studio → File → Invalidate Caches and Restart

### More Help

See [GETTING_STARTED.md](GETTING_STARTED.md#troubleshooting) for detailed troubleshooting.

---

**Status:** ✅ Production Ready | **Last Updated:** May 2026

