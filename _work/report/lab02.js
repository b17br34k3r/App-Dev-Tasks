const L = require('./lib');
const I = require('./info');
const { p, h1, h2, bullet, table, figure } = L;

const fs = require('fs');
const note = (f) => fs.existsSync(require('path').join(__dirname, 'shots', f)) ? ' Rendered from the same composable and preview parameters on the Lab01_Pixel emulator.' : '';

const body = [
  ...L.coverBlock(I, 'Lab Task # 02 – Android Project Structure and Campus Event Card'),
  L.pageBreak(),
  ...L.toc(),
  L.pageBreak(),

  h1('1. Objective'),
  p('Inspect the Android project from Lab 01 and build a reusable campus event announcement with Jetpack Compose layouts, a local image, Material styling and previews.'),
  p('The chosen event is an **Android Development Workshop** held in Computer Lab 3 of the Software Engineering Department.'),

  h1('2. Project and Build Inspection'),
  h2('2.1 File roles'),
  table(['File / folder', 'Role'], [
    ['`settings.gradle.kts`', 'Settings file. Names the root project (`MyFirstApp`), lists the included modules (`:app`) and the repositories used to find plugins and libraries.'],
    ['`build.gradle.kts` (root)', 'Root build file. Declares the Android, Kotlin and Compose plugins with `apply false` so modules can use them with one shared version.'],
    ['`app/build.gradle.kts`', 'Application (module) build file. Sets namespace, applicationId, SDK levels, Compose build feature and the module\'s dependencies.'],
    ['`gradle/libs.versions.toml`', 'Version catalog. Keeps every library/plugin coordinate and version in one place; build files refer to them as `libs.*` aliases.'],
    ['`gradle/wrapper/` (`gradlew`, `gradlew.bat`, `gradle-wrapper.properties`, `gradle-wrapper.jar`)', 'Gradle wrapper. Downloads and runs the exact Gradle version (8.13) so every machine builds the same way.'],
    ['`gradle.properties`', 'Gradle settings such as JVM memory, `android.useAndroidX=true` and non-transitive R classes.'],
    ['`local.properties`', 'Machine-specific SDK path. Not shared or submitted.'],
    ['`app/src/main/AndroidManifest.xml`', 'Manifest. Declares the application (label, icon, theme) and its activities, including the launcher activity.'],
    ['`app/src/main/java/com/example/myfirstapp/`', 'Kotlin source: `MainActivity.kt`, `CampusEvent.kt` (EventSummary, CampusEventCard, previews) and `ui/theme/`.'],
    ['`app/src/main/res/`', 'Resources: `drawable/event_workshop.png`, `values/strings.xml`, `colors.xml`, `themes.xml`, launcher icons.'],
  ], [3300, 5726]),
  ...figure('e02_project_tree.png', 'Project structure: settings file, root and app build files, version catalog, Gradle wrapper, manifest, source and resources (build output not shown).', '', 380),

  h2('2.2 Observed build settings'),
  p('Values copied from the `android { }` block of `app/build.gradle.kts`:'),
  table(['Setting', 'Value', 'Purpose'], [
    ['namespace', '`com.example.myfirstapp`', 'Package used for the generated `R` class and for resolving relative class names such as `.MainActivity` in the manifest.'],
    ['applicationId', '`com.example.myfirstapp`', 'The app\'s unique ID on a device and on Google Play. Two apps with the same ID cannot both be installed.'],
    ['minSdk', '24 (Android 7.0)', 'Lowest Android version the app can be installed on.'],
    ['compileSdk', '36 (Android 16)', 'API level the code is compiled against; decides which Android APIs are visible to the compiler.'],
    ['targetSdk', '36 (Android 16)', 'API level the app was tested for; Android applies that version\'s behaviour rules to the app.'],
  ], [1800, 2600, 4626]),
  ...figure('e02_android_block.png', 'android { } block in app/build.gradle.kts with namespace, compileSdk, applicationId, minSdk and targetSdk highlighted.', '', 440),

  h2('2.3 Dependency and version-catalog trace'),
  p('Traced dependency: **Activity Compose**.'),
  table(['Step', 'Value'], [
    ['Build file line', '`implementation(libs.androidx.activity.compose)`'],
    ['Catalog entry ([libraries])', '`androidx-activity-compose = { group = "androidx.activity", name = "activity-compose", version.ref = "activityCompose" }`'],
    ['Version entry ([versions])', '`activityCompose = "1.10.1"`'],
    ['Resolved coordinate', '`androidx.activity:activity-compose:1.10.1`'],
    ['Purpose', 'Provides `ComponentActivity.setContent { }`, which lets an Activity display Jetpack Compose UI. `MainActivity` uses it.'],
  ], [2600, 6426]),
  p('In the Kotlin DSL, dashes in catalog names become dots, so `androidx-activity-compose` is used as `libs.androidx.activity.compose`.'),
  ...figure('e02_dependency_line.png', 'The dependency declared in app/build.gradle.kts through its catalog alias.', '', 420),
  ...figure('e02_version_catalog.png', 'gradle/libs.versions.toml: the activityCompose version (1.10.1) and the androidx-activity-compose library entry.', '', 450),
  ...figure('e02_dependency_resolved.png', 'Gradle resolves androidx.activity:activity-compose to version 1.10.1.', '', 450),

  h1('3. Manifest and Resources'),
  p('**Launcher activity:** `MainActivity` (`android:name=".MainActivity"`, `android:exported="true"`). Its intent filter contains:'),
  bullet('`<action android:name="android.intent.action.MAIN" />` – marks it as the app\'s main entry point.'),
  bullet('`<category android:name="android.intent.category.LAUNCHER" />` – shows it in the device\'s app launcher.'),
  p('**Label:** `res/values/strings.xml` defines `<string name="app_name">Campus Events</string>`, and the manifest uses `android:label="@string/app_name"`.'),
  h2('Prediction'),
  p('Changing the label does **not** change the greeting or the applicationId. The label is only the name shown under the launcher icon and in system settings. The greeting text comes from the `Greeting` composable in `MainActivity.kt`, and the applicationId is set separately in `app/build.gradle.kts`. So after running, the launcher shows "Campus Events", while the screen still greets with "Hello Android!" and the package remains `com.example.myfirstapp`.'),
  ...figure('e02_manifest.png', 'AndroidManifest.xml: launcher activity .MainActivity with the MAIN/LAUNCHER intent filter and android:label="@string/app_name".', '', 440),
  ...figure('e02_strings.png', 'strings.xml defining app_name as "Campus Events".', '', 380),
  ...figure('lab02_launcher.png', 'App info screen on Lab01_Pixel showing the application label "Campus Events".', 'App info screen showing the "Campus Events" label.', 230),

  h1('4. Reusable Event Information – EventSummary'),
  p('`EventSummary(title: String, venue: String, modifier: Modifier = Modifier)` shows the title (`titleMedium`) above the venue (`bodyMedium`) in a `Column`. The `modifier` parameter lets callers add padding or size from outside without changing the composable.'),
  p('Two no-argument preview wrappers call it with different events: `EventSummaryWorkshopPreview` (Android Development Workshop) and `EventSummaryBookFairPreview` (Annual Book Fair).'),
  ...figure('lab02_summary.png', `Both EventSummary previews – Workshop and Book Fair.${note('lab02_summary.png')}`, 'Android Studio preview pane showing both EventSummary previews.', 320),

  h1('5. Event Layout, Image and Styling – CampusEventCard'),
  p('`CampusEventCard(title, date, venue, modifier)` is built as:'),
  bullet('A `Surface` with `RoundedCornerShape(16.dp)`, `surfaceVariant` colour and matching `onSurfaceVariant` content colour.'),
  bullet('Inside it, a `Row` with `padding(12.dp)`, `verticalAlignment = Alignment.CenterVertically` and `horizontalArrangement = Arrangement.spacedBy(16.dp)`.'),
  bullet('An `Image` loading `R.drawable.event_workshop` with `painterResource`, sized `96.dp` square, `ContentScale.Crop` (fills the square without stretching) and `clip(RoundedCornerShape(12.dp))`.'),
  bullet('A details `Column` with `Modifier.weight(1f)`, so it takes the remaining width and long text wraps instead of pushing past the edge. It holds the title (`titleMedium`), date and venue (`bodyMedium`), spaced 4 dp apart.'),
  h2('contentDescription justification'),
  p('The image uses `contentDescription = null` because it is a decorative illustration. The important information – title, date and venue – is already in the Text composables, which TalkBack reads aloud. A description of the picture would only repeat it. If the image carried information not found in the text, such as a poster with extra details, it would need a short description.'),

  h1('6. Preview Checks'),
  bullet('**Normal width (360 dp):** the image sits beside the three text lines; nothing overlaps.'),
  bullet('**Narrow width (280 dp)** with a long title ("Hands-on Jetpack Compose and Material Design Workshop for Beginners") and long venue: the text wraps onto several lines inside the weighted column, and the 96 dp image keeps its square shape. No overlap.'),
  bullet('**Dark theme:** the dark surface and light text keep good contrast, and the image keeps its rounded corners.'),
  ...figure('lab02_normal.png', `CampusEventCard – normal width (360 dp).${note('lab02_normal.png')}`, 'Preview "Card - normal 360dp".', 320),
  ...figure('lab02_narrow.png', `CampusEventCard – narrow width (280 dp) with long title and venue.${note('lab02_narrow.png')}`, 'Preview "Card - narrow 280dp".', 260),
  ...figure('lab02_dark.png', `CampusEventCard – dark theme.${note('lab02_dark.png')}`, 'Preview "Card - dark theme".', 320),

  h1('7. Modifier-Order Comparison'),
  p('**Prediction:** `background().padding()` paints the colour first and then adds padding inside it, so the coloured box is larger and includes the padding. `padding().background()` adds the padding first, outside the colour, so the colour only covers the text.'),
  p('**Result:** the `ModifierOrderPreview` matches the prediction. The first label has a large coloured box around the text; the second has the same 16 dp gap, but the gap is transparent and the colour fits tightly around the text. Modifiers apply in order from the outside in.'),
  ...figure('lab02_modifier.png', `Modifier order: background-then-padding (top) vs padding-then-background (bottom).${note('lab02_modifier.png')}`, 'Preview "Modifier order comparison".', 320),

  h1('8. Explanations'),
  table(['Topic', 'Explanation'], [
    ['Row', 'Places children side by side horizontally. Used for the image beside the details.'],
    ['Column', 'Stacks children vertically. Used for title, date and venue, and for EventSummary.'],
    ['Box', 'Stacks children on top of each other. Useful for overlays such as a badge on an image or text over a background.'],
    ['Padding vs child spacing', 'Padding adds space around the inside edge of one element. `Arrangement.spacedBy` adds equal gaps between children only, not before the first or after the last.'],
    ['Image scaling vs clipping', '`ContentScale` decides how the picture is resized to fit its box (Crop fills it and trims the overflow without distortion). `clip` decides the visible shape of the box, such as rounded corners.'],
    ['Preview vs device execution', '`@Preview` renders a composable inside Android Studio with sample data; it is fast but does not run the full app. Running on a device or emulator executes the real Activity, system bars, resources and interactions.'],
  ], [2600, 6426]),

  h1('9. Gradle Synchronization and Build'),
  p('Gradle sync completed without errors, and `gradlew.bat assembleDebug` finished with **BUILD SUCCESSFUL**. As an optional extra, the card is also shown in the running app below the greeting. It is placed inside the Scaffold\'s `innerPadding`, so it does not draw under the system bars.'),
  ...figure('e02_build.png', 'Clean debug build of the Lab 02 project finishing with BUILD SUCCESSFUL.', '', 420),
  ...figure('lab02_app.png', 'Optional: CampusEventCard in the running app on Lab01_Pixel.', 'App running on the emulator.', 230),

  h1('10. Submission Checklist'),
  table(['Requirement', 'Section'], [
    ['File-role table', '2.1'],
    ['Build settings and their purposes', '2.2'],
    ['Dependency and version-catalog trace', '2.3'],
    ['Launcher activity, label resource, prediction', '3'],
    ['EventSummary with two previews', '4'],
    ['CampusEventCard layout, image, styling, contentDescription', '5'],
    ['Normal, narrow and dark previews', '6'],
    ['Modifier-order comparison', '7'],
    ['Row/Column/Box and other explanations', '8'],
    ['Successful build', '9'],
  ], [6500, 2526]),
];

L.save(L.buildDoc(body), process.argv[2] || 'lab02.docx');
