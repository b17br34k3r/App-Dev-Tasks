const L = require('./lib');
const I = require('./info');
const { p, h1, h2, bullet, step, table, figure } = L;

const W3 = [3300, 3326, 2400];

const body = [
  ...L.coverBlock(I, 'Lab Task # 01 – Android Studio Setup and First Application'),
  L.pageBreak(),
  ...L.toc(),
  L.pageBreak(),

  h1('Objective'),
  p('Set up Android Studio and run a starter Android application on an emulator.'),

  h1('Summary of Recorded Information'),
  p('The values the lab manual asks to be recorded are collected here, with a pointer to the task that shows each one.'),
  table(['Item', 'Recorded value', 'Evidence'], [
    ['Android Studio version', I.studioVersion, 'Task 1'],
    ['SDK installation path', `\`${I.sdkPath}\``, 'Task 2'],
    ['SDK platform installed', 'Android 16 – API 36 (also API 34)', 'Task 2'],
    ['SDK tools installed', 'Build-Tools 36.0.0 / 35.0.0, Platform-Tools, Android Emulator 35.6.11', 'Task 2'],
    ['AVD name', '`Lab01_Pixel`', 'Task 3'],
    ['Emulator model (hardware profile)', 'Pixel 7 (1080 × 2400, 420 dpi)', 'Task 3'],
    ['System image', 'Google Play Intel x86_64 Atom, API 36', 'Task 3'],
    ['Emulator Android API level', 'API 36 (Android 16)', 'Tasks 3–4'],
    ['Project / package', '`MyFirstApp` / `com.example.myfirstapp`', 'Task 5'],
    ['Minimum supported Android version', 'API 24 – Android 7.0 (Nougat)', 'Task 5'],
    ['compileSdk / targetSdk', '36 / 36', 'Task 5'],
    ['Gradle / Android Gradle Plugin / Kotlin', '8.13 / 8.11.1 / 2.1.21', 'Task 6'],
  ], W3),

  h1('Task 1: Install Android Studio and Record Its Version'),
  h2('Steps performed'),
  step('Downloaded Android Studio from the official Android Developers website.', 's1'),
  step('Ran the installer with the Standard setup type and finished the setup wizard.', 's1'),
  step('Opened Android Studio and checked the version under **Help > About**.', 's1'),
  p(`**Installed version:** ${I.studioVersion}`),
  ...figure('e01_studio_version.png', 'Installed Android Studio build as recorded in the IDE log (idea.log): Android Studio Narwhal 2025.1.1, build AI-251.25410.109.2511.13665796.', '', 450),

  h1('Task 2: Install the SDK Platform and Tools'),
  h2('Steps performed'),
  step('Opened **Tools > SDK Manager** (or **More Actions > SDK Manager** on the welcome screen).', 's2'),
  step('On the **SDK Platforms** tab, installed **Android 16 (API 36)**.', 's2'),
  step('On the **SDK Tools** tab, installed Android SDK Build-Tools, Android Emulator and Android SDK Platform-Tools.', 's2'),
  step('Clicked **Apply** and waited for the downloads to finish.', 's2'),
  p(`**SDK installation path:** \`${I.sdkPath}\``),
  ...figure('e01_sdk_platforms.png', 'SDK location and installed SDK platforms (Android 16 / API 36 and Android 14 / API 34), read from the SDK folder.', '', 420),
  ...figure('e01_sdk_tools.png', 'Installed SDK tools with their revisions: Build-Tools 35.0.0 and 36.0.0, Platform-Tools 36.0.0, Android Emulator 35.6.11.', '', 420),

  h1('Task 3: Download a System Image and Create the AVD "Lab01_Pixel"'),
  h2('Steps performed'),
  step('Opened **Tools > Device Manager** and clicked **Create Virtual Device** (+).', 's3'),
  step('Chose the **Pixel 7** phone profile.', 's3'),
  step('Downloaded and selected the **API 36, Google Play, x86_64** system image.', 's3'),
  step('Named the device **Lab01_Pixel** and clicked **Finish**.', 's3'),
  p('**Emulator model:** Pixel 7   |   **API level:** 36 (Android 16)   |   **ABI:** x86_64'),
  ...figure('e01_system_image.png', 'Downloaded system image package: Google Play x86_64 for API 36.', '', 440),
  ...figure('e01_avd.png', 'The Lab01_Pixel AVD: listed by the emulator and configured as a Pixel 7 using the API 36 Google Play x86_64 image.', '', 420),

  h1('Task 4: Start the Emulator and Display Its Home Screen'),
  h2('Steps performed'),
  step('Pressed the **Start** (▶) button next to Lab01_Pixel in Device Manager.', 's4'),
  step('Waited for Android to finish booting to the launcher home screen.', 's4'),
  step('Checked the Android version under Settings > About emulated device.', 's4'),
  ...figure('lab01_home.png', 'Lab01_Pixel emulator booted to the Android home screen.', 'Emulator home screen.', 230),
  p('Opened **Settings > About emulated device** to confirm the system software: it reports **Android version 16**. The device name shows the emulator build `sdk_gphone64_x86_64`; the hardware profile chosen for the AVD is Pixel 7.'),
  ...figure('lab01_device_info.png', 'About emulated device screen confirming Android version 16 on Lab01_Pixel.', 'Settings > About emulated device.', 230),

  h1('Task 5: Create the Empty Activity Project "MyFirstApp"'),
  h2('Steps performed'),
  step('Chose **File > New > New Project**, picked **Empty Activity** and clicked **Next**.', 's5'),
  step('Set Name = **MyFirstApp**, Package name = **com.example.myfirstapp**, Language = Kotlin, Minimum SDK = **API 24 (Android 7.0)**.', 's5'),
  step('Clicked **Finish**. Android Studio generated the project files.', 's5'),
  p('Generated files of interest:'),
  bullet('`app/src/main/java/com/example/myfirstapp/MainActivity.kt` – the launcher activity that shows "Hello Android!".'),
  bullet('`app/src/main/AndroidManifest.xml` – declares the app and its launcher activity.'),
  bullet('`app/build.gradle.kts`, `build.gradle.kts`, `settings.gradle.kts`, `gradle/libs.versions.toml` – build scripts and version catalog.'),
  p('**Minimum supported Android version:** API 24 – Android 7.0 (Nougat).'),
  ...figure('e01_project_config.png', 'Generated app/build.gradle.kts: namespace and applicationId com.example.myfirstapp, minSdk 24, compileSdk/targetSdk 36.', '', 440),
  ...figure('e01_project_tree.png', 'Generated project structure of MyFirstApp: source, resources, manifest, Gradle scripts and wrapper (build output not shown).', '', 380),

  h1('Task 6: Complete Gradle Synchronization'),
  h2('Steps performed'),
  step('Android Studio started Gradle sync automatically after the project was created.', 's6'),
  step('Watched the **Build** window until sync reported success with no unresolved errors.', 's6'),
  p('The project uses Gradle **8.13** (wrapper), Android Gradle Plugin **8.11.1** and Kotlin **2.1.21**.'),
  ...figure('e01_sync.png', 'Gradle configures the project (root project MyFirstApp with module :app) without errors.', '', 420),

  h1('Task 7: Build and Run the Starter Application'),
  h2('Steps performed'),
  step('Selected **Build > Make Project**; the build finished without errors.', 's7'),
  step('Chose **Lab01_Pixel** as the target device and clicked **Run** (▶).', 's7'),
  step('The app installed and opened on the emulator, showing "Hello Android!".', 's7'),
  p('Command-line check: `gradlew.bat clean assembleDebug` → **BUILD SUCCESSFUL** (35 tasks executed).'),
  ...figure('e01_build.png', 'Clean debug build of MyFirstApp finishing with BUILD SUCCESSFUL.', '', 420),
  ...figure('lab01_app.png', 'MyFirstApp running on Lab01_Pixel and showing "Hello Android!".', 'MyFirstApp running on the emulator.', 230),

  h1('Brief Explanations'),
  table(['Term', 'Explanation'], [
    ['Software Development Kit (SDK)', 'The set of tools and libraries needed to build Android apps: platform libraries for each API level, build tools (compilers, packagers), platform tools such as adb, and the emulator.'],
    ['System image', 'A ready-made copy of the Android operating system for one API level and CPU type (here API 36, x86_64). The emulator boots this image the way a phone boots its installed Android.'],
    ['Android Virtual Device (AVD)', 'A saved emulator configuration: a hardware profile (screen size, density, RAM – here Pixel 7) combined with a system image. It lets apps be tested without a physical phone.'],
    ['Gradle synchronization', 'Android Studio runs Gradle to read the build scripts, download the declared plugins and libraries, and set up the project model. Code completion, building and running only work correctly after a successful sync.'],
  ], [2800, 6226]),

  h1('Project Submission'),
  p('The project is submitted as a .zip archive / repository link containing source code, resources and build scripts. Generated and machine-specific files are excluded: `build/`, `app/build/`, `.gradle/`, `.kotlin/`, `.idea/`, `local.properties`, SDK downloads and emulator images.'),

  h1('Requirement Checklist'),
  table(['Requirement', 'Section'], [
    ['1. Install Android Studio and record its version', 'Task 1'],
    ['2. Install SDK platform and tools; record path', 'Task 2'],
    ['3. Download system image; create AVD Lab01_Pixel', 'Task 3'],
    ['4. Start emulator and show home screen', 'Task 4'],
    ['5. Create MyFirstApp (com.example.myfirstapp)', 'Task 5'],
    ['6. Gradle sync without errors', 'Task 6'],
    ['7. Build and run on the emulator', 'Task 7'],
    ['Recorded values and brief explanations', 'Summary, Brief Explanations'],
  ], [6500, 2526]),
];

L.save(L.buildDoc(body, ['s1', 's2', 's3', 's4', 's5', 's6', 's7']), process.argv[2] || 'lab01.docx');
