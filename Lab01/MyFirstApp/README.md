# Lab Task 01 – Android Setup and First Application (MyFirstApp)

**Student:** Muhammad Abdullah Ashir  
**Roll No:** 2023-se-39  
**Course:** Mobile Application Development Lab – Department of Software Engineering, UAJK  
**Instructor:** Engr. Fahad Nisar

## About
Starter Jetpack Compose "Empty Activity" project that shows `Hello Android!`.

| Item | Value |
|---|---|
| Project name | MyFirstApp |
| Package / namespace / applicationId | `com.example.myfirstapp` |
| minSdk | 24 (Android 7.0 Nougat) |
| compileSdk / targetSdk | 36 (Android 16) |
| Android Gradle Plugin | 8.11.1 |
| Gradle | 8.13 (wrapper) |
| Kotlin | 2.1.21 |
| Emulator (AVD) | `Lab01_Pixel` – Pixel 7 profile, Android 16 (API 36), Google Play, x86_64 |
| SDK path | `C:\Users\hp\AppData\Local\Android\Sdk` |

## Build and run (command line)
```bash
# Windows
gradlew.bat assembleDebug          # sync + build
emulator -avd Lab01_Pixel           # start the emulator
gradlew.bat installDebug            # install on the running emulator
adb shell am start -n com.example.myfirstapp/.MainActivity
```
The project also opens directly in Android Studio (File → Open → this folder).

## Project structure
```
MyFirstApp/
├── settings.gradle.kts          # project name + included modules + repositories
├── build.gradle.kts             # root build file (plugins, apply false)
├── gradle/libs.versions.toml    # version catalog
├── gradle/wrapper/              # Gradle wrapper (pins Gradle 8.13)
└── app/
    ├── build.gradle.kts         # module build: SDK levels, Compose, dependencies
    └── src/main/
        ├── AndroidManifest.xml
        ├── java/com/example/myfirstapp/MainActivity.kt
        └── res/                 # strings, themes, launcher icon
```
