# Lab Task 02 – Android Project Structure and Campus Event Card

**Student:** Muhammad Abdullah Ashir  
**Roll No:** 2023-se-39alk  
**Course:** Mobile Application Development Lab – Department of Software Engineering, UAJK  
**Instructor:** Engr. Fahad Nisar

## About
Continues the Lab 01 `MyFirstApp` project. The app label is now **Campus Events** (string resource
`app_name`), and the screen shows a reusable campus event card built with Jetpack Compose.

## What is implemented
| Requirement | Where |
|---|---|
| `EventSummary(title, venue, modifier)` – Column + Text | `CampusEvent.kt` |
| Two no-argument `EventSummary` previews | `EventSummaryWorkshopPreview`, `EventSummaryBookFairPreview` |
| `CampusEventCard(title, date, venue, modifier)` | `CampusEvent.kt` |
| Image beside details Column, Row alignment, padding, `spacedBy` | `CampusEventCard` |
| Details Column takes remaining width (`Modifier.weight(1f)`) | `CampusEventCard` |
| Local drawable, 96 dp square, `ContentScale.Crop`, rounded clip | `res/drawable/event_workshop.png` |
| Rounded `Surface`, MaterialTheme typography and matching colours | `CampusEventCard` |
| Previews: normal (360 dp), narrow (280 dp, long text), dark theme | `CampusEventCard*Preview` |
| Modifier-order comparison | `ModifierOrderPreview` |
| Optional: card shown in the running app, keeping `innerPadding` | `MainActivity.kt` |

## Build
```bash
gradlew.bat assembleDebug
gradlew.bat installDebug
```
