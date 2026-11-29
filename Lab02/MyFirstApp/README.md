<div align="center">

<img src="docs/uajk_logo.png" alt="University of Azad Jammu and Kashmir logo" width="110"/>

### The University of Azad Jammu and Kashmir
Department of Software Engineering · Mobile Application Development Lab

# Lab Task 02 — Android Project Structure and Campus Event Card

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
Inspect the Android project from Lab 01, then build a reusable campus event announcement with Jetpack Compose layouts, a local image, Material styling and previews. The chosen event is an **Android Development Workshop**.

## <img src="https://api.iconify.design/mdi/cellphone.svg?color=%231F3864" width="22" align="top"/> Running app and previews

<table>
  <tr>
    <td align="center"><img src="docs/lab02_app.png" width="220"/><br/><sub>Card in the running app</sub></td>
    <td align="center"><img src="docs/lab02_launcher.png" width="220"/><br/><sub>App label “Campus Events”</sub></td>
  </tr>
</table>

| Preview | Render |
|---|---|
| `EventSummary` – two previews | <img src="docs/lab02_summary.png" width="380"/> |
| `CampusEventCard` – normal (360 dp) | <img src="docs/lab02_normal.png" width="380"/> |
| `CampusEventCard` – narrow (280 dp, long text) | <img src="docs/lab02_narrow.png" width="300"/> |
| `CampusEventCard` – dark theme | <img src="docs/lab02_dark.png" width="380"/> |
| Modifier order: background→padding vs padding→background | <img src="docs/lab02_modifier.png" width="300"/> |

## <img src="https://api.iconify.design/mdi/check-circle-outline.svg?color=%231F3864" width="22" align="top"/> What is implemented

| Requirement | Where |
|---|---|
| `EventSummary(title, venue, modifier)`: a Column of two Text composables | `CampusEvent.kt` |
| Two no-argument `EventSummary` previews | `EventSummaryWorkshopPreview`, `EventSummaryBookFairPreview` |
| `CampusEventCard(title, date, venue, modifier)` | `CampusEvent.kt` |
| Image beside the details; Row alignment, padding, `spacedBy` | `CampusEventCard` |
| Details take the remaining width (`Modifier.weight(1f)`) | `CampusEventCard` |
| 96 dp square image, `ContentScale.Crop`, rounded clip | `res/drawable/event_workshop.png` |
| Rounded `Surface`, MaterialTheme typography and matching colours | `CampusEventCard` |
| Normal, narrow and dark previews; modifier-order comparison | `CampusEventCard*Preview`, `ModifierOrderPreview` |
| App label “Campus Events” from a string resource | `res/values/strings.xml` |
| Optional: card shown in the running app, inside the Scaffold’s `innerPadding` | `MainActivity.kt` |

## <img src="https://api.iconify.design/mdi/cog-outline.svg?color=%231F3864" width="22" align="top"/> Build settings

| Setting | Value | Purpose |
|---|---|---|
| `namespace` | `com.example.myfirstapp` | Package for the generated `R` class and for relative names in the manifest |
| `applicationId` | `com.example.myfirstapp` | The app’s unique ID on a device and on Google Play |
| `minSdk` | 24 | Lowest Android version the app can be installed on |
| `compileSdk` | 36 | API level the code is compiled against |
| `targetSdk` | 36 | API level whose behaviour rules Android applies to the app |

**Dependency trace:** `implementation(libs.androidx.activity.compose)` → `[libraries] androidx-activity-compose` → `[versions] activityCompose = "1.10.1"` → resolves to `androidx.activity:activity-compose:1.10.1`, which provides `setContent { }`.

## <img src="https://api.iconify.design/mdi/play-circle-outline.svg?color=%231F3864" width="22" align="top"/> Build
```bash
gradlew.bat assembleDebug
gradlew.bat installDebug
```
