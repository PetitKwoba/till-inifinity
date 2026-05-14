@echo off
echo ========================================
echo Till Infinity - Build Script
echo ========================================
echo.

echo Cleaning up locked Gradle files...
if exist "%USERPROFILE%\.gradle\wrapper\dists\gradle-8.0-bin" (
    echo Removing old Gradle 8.0 distribution...
    rd /s /q "%USERPROFILE%\.gradle\wrapper\dists\gradle-8.0-bin" 2>nul
    echo Done!
)
echo.

echo Step 1: Stopping Gradle Daemon...
call gradlew --stop 2>nul
echo.

echo Step 2: Cleaning build directories...
if exist .gradle rd /s /q .gradle 2>nul
if exist build rd /s /q build 2>nul
if exist app\build rd /s /q app\build 2>nul
call gradlew clean
if %errorlevel% neq 0 (
    echo Error: Clean failed
    echo.
    echo Try running: fix-and-build.ps1
    echo Or open the project in Android Studio
    pause
    exit /b 1
)
echo.

echo Step 3: Building debug APK with Gradle 8.13...
echo (This may take a few minutes on first run)
echo.
call gradlew assembleDebug --no-daemon
if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo BUILD FAILED!
    echo ========================================
    echo.
    echo RECOMMENDED: Open in Android Studio
    echo 1. Launch Android Studio
    echo 2. File -^> Open -^> Select this folder
    echo 3. Click "Sync Now" when prompted
    echo 4. Wait for Gradle sync to complete
    echo 5. Click Run button or press Shift+F10
    echo.
    echo OR try running: fix-and-build.ps1
    echo.
    pause
    exit /b 1
)
echo.

echo ========================================
echo BUILD SUCCESSFUL!
echo ========================================
echo.
echo APK Location: app\build\outputs\apk\debug\app-debug.apk
echo.

echo Do you want to install the APK now? (Y/N)
set /p install=
if /i "%install%"=="Y" (
    echo.
    echo Installing APK...
    adb install -r app\build\outputs\apk\debug\app-debug.apk
    if %errorlevel% neq 0 (
        echo.
        echo Installation failed. Make sure:
        echo 1. Device/emulator is connected
        echo 2. USB debugging is enabled
        echo 3. Run 'adb devices' to verify connection
    ) else (
        echo.
        echo ========================================
        echo APP INSTALLED SUCCESSFULLY!
        echo ========================================
        echo.
        echo You can now launch "Till Infinity" on your device
    )
)

echo.
pause

