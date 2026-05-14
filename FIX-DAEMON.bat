@echo off
REM Till Infinity - Fix Kotlin Daemon Issue

echo ================================================
echo Till Infinity - Gradle Daemon Fix
echo ================================================
echo.

echo Fixing Kotlin compile daemon issue...
echo.

echo [1/4] Stopping Gradle daemon...
call gradlew --stop 2>nul
timeout /t 2 >nul
echo Done!

echo [2/4] Clearing Gradle cache...
if exist ".gradle" (
    echo Removing .gradle folder...
    rd /s /q .gradle 2>nul
)
if exist "app\.gradle" (
    echo Removing app\.gradle folder...
    rd /s /q app\.gradle 2>nul
)
echo Done!

echo [3/4] Clearing build directories...
if exist "build" rd /s /q build 2>nul
if exist "app\build" rd /s /q app\build 2>nul
echo Done!

echo [4/4] Building with --no-daemon flag...
echo (This may take longer but avoids daemon issues)
echo.

call gradlew assembleDebug --no-daemon

if %errorlevel% equ 0 (
    echo.
    echo ================================================
    echo SUCCESS! Build completed.
    echo ================================================
    echo.
    echo APK: app\build\outputs\apk\debug\app-debug.apk
    echo.
    echo Install now? (Y/N)
    set /p inst=
    if /i "%inst%"=="Y" (
        adb install -r app\build\outputs\apk\debug\app-debug.apk
    )
) else (
    echo.
    echo ================================================
    echo Build failed. Trying Android Studio...
    echo ================================================
    echo.
    echo Try these steps in Android Studio:
    echo 1. File -^> Invalidate Caches
    echo 2. Click "Invalidate and Restart"
    echo 3. Wait for Android Studio to restart
    echo 4. Click Run (Shift+F10)
)

echo.
pause

