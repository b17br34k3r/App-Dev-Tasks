<div align="center">

<img src="docs/uajk_logo.png" alt="University of Azad Jammu and Kashmir logo" width="110"/>

### The University of Azad Jammu and Kashmir
Department of Software Engineering · Mobile Application Development Lab

# Lab Task 01 — Android Studio Setup and First Application

![Kotlin](https://img.shields.io/badge/Kotlin-2.1.21-7F52FF?logo=kotlin&logoColor=white)
![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white)
![minSdk](https://img.shields.io/badge/minSdk-24-3DDC84?logo=android&logoColor=white)
![targetSdk](https://img.shields.io/badge/targetSdk-36-3DDC84?logo=android&logoColor=white)
![Build](https://img.shields.io/badge/build-passing-brightgreen)

[![GitHub](https://img.shields.io/badge/GitHub-App--Dev--Tasks-181717?logo=github)](https://github.com/b17br34k3r/App-Dev-Tasks)

</div>

| | |
|---|---|
| **Student** | Muhammad Abdullah Ashir |
| **Roll No** | 2023-se-39 |
| **Instructor** | Engr. Fahad Nisar |
| **Semester / Session** | 7th / 2023 – 27 |
| **Repository** | https://github.com/b17br34k3r/App-Dev-Tasks |

---

## <img src="https://api.iconify.design/mdi/target.svg?color=%231F3864" width="22" align="top"/> Objective
Set up Android Studio and run a starter Android application on an emulator.

## <img src="https://api.iconify.design/mdi/clipboard-text-outline.svg?color=%231F3864" width="22" align="top"/> Recorded information

| Item | Value |
|---|---|
| Android Studio | Narwhal 2025.1.1 (build AI-251.25410.109.2511.13665796) |
| SDK path | `C:\Users\hp\AppData\Local\Android\Sdk` |
| SDK platform | Android 16 – API 36 (also API 34) |
| SDK tools | Build-Tools 36.0.0 / 35.0.0, Platform-Tools 36.0.0, Emulator 35.6.11 |
| AVD | `Lab01_Pixel` – Pixel 7 (1080 × 2400, 420 dpi) |
| System image | Google Play x86_64, API 36 |
| Project / package | `MyFirstApp` / `com.example.myfirstapp` |
| minSdk | 24 – Android 7.0 (Nougat) |
| compileSdk / targetSdk | 36 / 36 |
| Gradle / AGP / Kotlin | 8.13 / 8.11.1 / 2.1.21 |

## <img src="https://api.iconify.design/mdi/cellphone.svg?color=%231F3864" width="22" align="top"/> Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/lab01_home.png" width="230"/><br/><sub>Emulator home screen</sub></td>
    <td align="center"><img src="docs/lab01_device_info.png" width="230"/><br/><sub>About emulated device – Android 16</sub></td>
    <td align="center"><img src="docs/lab01_app.png" width="230"/><br/><sub>MyFirstApp running – “Hello Android!”</sub></td>
  </tr>
</table>

## <img src="https://api.iconify.design/mdi/book-open-variant.svg?color=%231F3864" width="22" align="top"/> Key concepts

- **SDK:** the tools and libraries for building Android apps: platform libraries per API level, build tools, `adb`, and the emulator.
- **System image:** a ready-made copy of Android for one API level and CPU type. The emulator boots it the way a phone boots its installed Android.
- **AVD:** a saved emulator configuration, made of a hardware profile (here Pixel 7) plus a system image.
- **Gradle sync:** Android Studio reads the build scripts, downloads plugins and libraries, and sets up the project model.

## <img src="https://api.iconify.design/mdi/play-circle-outline.svg?color=%231F3864" width="22" align="top"/> Build and run
```bash
gradlew.bat assembleDebug            # build
emulator -avd Lab01_Pixel            # start the emulator
gradlew.bat installDebug             # install on the running emulator
```

## <img src="https://api.iconify.design/mdi/folder-outline.svg?color=%231F3864" width="22" align="top"/> Project structure
```
MyFirstApp/
├── settings.gradle.kts          # project name, modules, repositories
├── build.gradle.kts             # root build file (plugins, apply false)
├── gradle/libs.versions.toml    # version catalog
├── gradle/wrapper/              # Gradle wrapper (Gradle 8.13)
└── app/
    ├── build.gradle.kts         # SDK levels, Compose, dependencies
    └── src/main/
        ├── AndroidManifest.xml
        ├── java/com/example/myfirstapp/MainActivity.kt
        └── res/
```
