# Architecture - Till Infinity

## Architecture Pattern

**MVVM + Clean Architecture**

The project follows a layered architecture with clear separation of concerns:

```
┌─────────────────────────────────────┐
│         UI Layer (Compose)          │
│  Screens, ViewModels, Navigation    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Domain Layer (Interfaces)      │
│  Repository interfaces, Models      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Data Layer (Implementation)    │
│  Repositories, Database, Network    │
└─────────────────────────────────────┘
```

## Project Structure

```
app/src/main/java/com/tillinfinity/app/
│
├── MainActivity.kt                  # Single Activity entry point
├── TillInfinityApp.kt               # Hilt Application class
│
├── ui/                              # UI Layer
│   ├── theme/
│   │   └── Theme.kt                 # Material 3 theming
│   ├── navigation/
│   │   └── NavGraph.kt              # Compose Navigation setup
│   ├── viewmodel/
│   │   └── AuthViewModel.kt         # State management
│   └── screens/
│       ├── Screens.kt               # Screen wrapper composables
│       ├── discover/
│       │   └── DiscoverScreen.kt    # Swipeable profile cards
│       ├── matches/
│       │   └── MatchesScreen.kt     # Matches list
│       ├── events/
│       │   └── EventsScreen.kt      # Events listing
│       ├── profile/
│       │   └── ProfileScreen.kt     # User profile
│       ├── chat/
│       │   └── ChatScreen.kt        # Messaging
│       ├── settings/
│       │   └── SettingsScreen.kt    # App settings
│       └── other/
│           └── OtherScreens.kt      # Premium, Safety, Community
│
├── domain/                          # Domain Layer (Interfaces)
│   ├── model/
│   │   └── Models.kt                # Domain models
│   └── repository/
│       └── Repositories.kt          # Repository interfaces
│
├── data/                            # Data Layer
│   ├── local/
│   │   ├── TillInfinityDatabase.kt  # Room database
│   │   ├── entity/
│   │   │   └── Entities.kt          # Room entities
│   │   ├── dao/
│   │   │   └── Daos.kt              # Data Access Objects
│   │   └── MockDataSeeder.kt        # Mock data
│   └── repository/
│       └── RepositoryImplementations.kt
│
└── di/                              # Dependency Injection
    └── DataModule.kt                # Hilt modules
```

## Key Technologies

### UI Framework
- **Jetpack Compose:** Modern declarative UI toolkit
- **Material Design 3:** Latest Material Design specification
- **Compose Navigation:** Type-safe navigation between screens

### State Management
- **ViewModel:** Lifecycle-aware state holders
- **StateFlow:** Observable state streams
- **MutableState:** Recomposable state variables

### Dependency Injection
- **Hilt:** Simplifies DI setup across the app
- **@HiltViewModel:** ViewModel injection
- **@Singleton:** Application-wide singletons

### Local Storage
- **Room:** SQLite abstraction layer
  - 10 entities (Users, Profiles, Messages, Events, etc.)
  - 10 DAOs for data access
- **DataStore:** Key-value preferences (async, coroutine-safe)

### Networking & Data
- **Retrofit:** REST API client (setup with mock repositories)
- **OkHttp:** HTTP client with interceptors
- **Mock Repositories:** Development without backend

### Testing
- **JUnit 4:** Unit testing framework
- **Mockito:** Mocking framework
- **AndroidX Test:** Instrumented tests

## Data Models

### Core Entities

**User**
- ID, name, age, city, state
- Avatar, photos
- Bio, interests
- Mission status, temple recommend status

**Match**
- Two user IDs
- Match status, match date
- Last message, unread count

**Message**
- Sender/receiver IDs
- Content, timestamp
- Read status

**Event**
- Title, description, type (mixer/hike/service)
- Date, time, location (city, state, venue)
- Attendee count

**UserProfile**
- Extended user info
- Mission details, interests
- Verification status

### Database Schema

```
TillInfinityDatabase
├── UserEntity (Users)
├── UserProfileEntity (Profiles)
├── UserPhotoEntity (Photos)
├── MatchEntity (Matches)
├── MessageEntity (Messages)
├── EventEntity (Events)
├── RsvpEntity (RSVPs)
├── ReportEntity (Reports)
├── BlockedUserEntity (Blocked Users)
└── LikeEntity (Likes)
```

## Repository Pattern

### Repository Interfaces (domain/repository)

```kotlin
interface UserRepository {
    suspend fun getUser(id: String): User?
    suspend fun getAllUsers(): List<User>
    suspend fun createUser(user: User)
    suspend fun updateUser(user: User)
}
```

### Repository Implementations (data/repository)

```kotlin
class UserRepositoryImpl(
    private val userDao: UserDao
) : UserRepository {
    override suspend fun getUser(id: String) = userDao.getUser(id)
    // ... other methods
}
```

### Hilt Binding (di/DataModule)

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object DataModule {
    @Provides
    @Singleton
    fun provideUserRepository(userDao: UserDao): UserRepository = 
        UserRepositoryImpl(userDao)
}
```

## Screen Navigation Graph

```
Onboarding →┐
            ├→ WelcomeScreen
            ├→ SignUpScreen  
            └→ LoginScreen
                    ↓
            ┌─ Main App Tab Navigation ─┐
            │                           │
            ├→ DiscoverScreen          │
            ├→ MatchesScreen → ChatScreen
            ├→ EventsScreen → EventDetailScreen
            ├→ ProfileScreen → ProfileEditScreen
            └─────────────────────────┘
                    ↓
         Settings, Community, Premium
         (Accessible from Profile)
```

## Dependency Flow

```
ViewModel
    ↓
Repository (Interface)
    ↓
Repository Implementation
    ↓
DAO ← → Database (Room)
    ↓
Entity
```

## Development Workflow

1. **Create UI** in `screens/`
2. **Define domain models** in `domain/model/`
3. **Create repository interface** in `domain/repository/`
4. **Create DAO** in `data/local/dao/`
5. **Create Entity** in `data/local/entity/`
6. **Implement repository** in `data/repository/`
7. **Bind with Hilt** in `di/DataModule.kt`
8. **Create ViewModel** if needed in `ui/viewmodel/`
9. **Connect UI to ViewModel** in screen

## Mock Data

During development, the app uses mock repositories. All data is seeded from `MockDataSeeder.kt`. To use a real backend:

1. Replace mock repositories with Retrofit-based implementations
2. Update `DataModule` bindings to use network data sources
3. Implement proper authentication/token management

## Testing

### Unit Tests (`app/src/test/`)
- Repository logic
- ViewModel state management
- Business logic

### Instrumented Tests (`app/src/androidTest/`)
- Database queries
- UI interactions
- Integration tests

Run tests:
```powershell
# Unit tests
./gradlew test

# Instrumented tests
./gradlew connectedAndroidTest
```

## Build Configuration

### Gradle Files

- **build.gradle.kts (root):** Project-wide settings
- **settings.gradle.kts:** Module configuration
- **app/build.gradle.kts:** App-specific dependencies and configuration
- **gradle/libs.versions.toml:** Centralized dependency versions

### Key Dependencies

See `gradle/libs.versions.toml` for version management:
- Compose (UI)
- Hilt (DI)
- Room (Database)
- Retrofit (Networking)
- Kotlin Coroutines (Async)

## Performance Considerations

- **Lazy composition:** Screens use `LazyColumn`/`LazyRow` for list performance
- **State optimization:** ViewModels hold mutable state to prevent recomposition
- **Database queries:** DAOs use `@Query` for efficient database access
- **Image loading:** Placeholders prevent UI blocking

## Security

- **Local encryption:** Room supports encrypted databases (can be enabled)
- **DataStore:** Encrypted preferences for sensitive data
- **API tokens:** Should be securely stored (future backend integration)
- **Permissions:** Minimal permissions requested in AndroidManifest.xml
