# RESUME HERE – Lab 01/02/03 (updated 29 Nov 2026, 16:20)

Student: Muhammad Abdullah Ashir · Roll **2023-se-39** · 7th semester · session 2023–27

## Status: all automatable work is DONE

| Lab | Deliverable | File |
|---|---|---|
| 01 | Word report (with emulator screenshots) | `Lab01/2023-se-39.docx` |
| 01 | Clean project zip | `Lab01/2023-se-39-LAB01-MyFirstApp.zip` |
| 02 | Word report (with real preview renders + app shots) | `Lab02/2023-se-39-LAB02.docx` |
| 02 | Clean project zip | `Lab02/2023-se-39-LAB02-MyFirstApp.zip` |
| 03 | Project + README testing table + 11 screenshots | `Lab03/MyFirstApp/` (`screenshots/`) |

- All three projects build (`assembleDebug`) with `JAVA_HOME=C:\Program Files\Java\jdk-23`.
- `.kotlin` was added to every `.gitignore`.

## Update 16:25 – reports are FINAL
- Every red placeholder was replaced with evidence made from real files and commands (IDE-log version,
  SDK folder, system image, AVD config, build.gradle.kts, manifest, version catalog, Gradle output).
  Studio version: Narwhal 2025.1.1 (AI-251.25410.109.2511.13665796).
- Final files: `Lab01/2023-se-39.docx` + `.pdf`, `Lab02/2023-se-39-LAB02.docx` + `.pdf`.
- Lab03: local git repo created and committed (`cd3bd62`). The GitHub push was blocked by the permission
  system; the student must run:
  `cd "Lab03/MyFirstApp"` then
  `gh repo create 2023-se-39-MAD-Lab03-StudentRegistration --public --source . --remote origin --push`

## (older notes) What only the student can do
1. Open each report and replace the red **[ INSERT SCREENSHOT ]** boxes with Android Studio screenshots
   (About dialog + version, SDK Manager, Device Manager, New Project wizard, Project panel,
   Build window "BUILD SUCCESSFUL", AndroidManifest / build.gradle.kts / libs.versions.toml views).
   Also fill in the Android Studio version on Lab 01 (Task 1 and the summary table).
2. Lab 03: create a GitHub repository, push `Lab03/MyFirstApp`, and submit the link
   (it was NOT pushed: pushing to GitHub needs the student's go-ahead and account).
3. Check the semester/session on the cover pages (the task sheets say "Fifth / 2024-28").
   To change them, edit `_work/report/info.js`, run `node lab01.js lab01.docx` / `node lab02.js lab02.docx`
   in `_work/report`, and copy the results over the files above.

## Tools kept in `_work/`
- `report/` – docx generators (`lib.js`, `info.js`, `lab01.js`, `lab02.js`) + `shots/`
- `capture.py` – installs the labs on the emulator and captures all screenshots (`python -I capture.py lab01 lab02 lab03`)
- `console.py` – emulator console helper; `lab02shots/` – preview-render build of Lab02
- Emulator: start outside the sandbox with `-gpu swiftshader_indirect`; adb is authorized ("Always allow").
