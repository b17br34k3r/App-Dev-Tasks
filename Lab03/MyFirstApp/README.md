<div align="center">

<img src="docs/uajk_logo.png" alt="University of Azad Jammu and Kashmir logo" width="110"/>

### The University of Azad Jammu and Kashmir
Department of Software Engineering · Mobile Application Development Lab

# Lab Task 03 — Student Registration Form
*Input, State and Events with Jetpack Compose*

![Kotlin](https://img.shields.io/badge/Kotlin-2.1.21-7F52FF?logo=kotlin&logoColor=white)
![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?logo=jetpackcompose&logoColor=white)
![minSdk](https://img.shields.io/badge/minSdk-24-3DDC84?logo=android&logoColor=white)
![targetSdk](https://img.shields.io/badge/targetSdk-36-3DDC84?logo=android&logoColor=white)
![Tests](https://img.shields.io/badge/manual%20tests-10%2F10%20passed-brightgreen)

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

## <img src="https://api.iconify.design/mdi/cellphone.svg?color=%231F3864" width="22" align="top"/> Preview

<table>
  <tr>
    <td align="center"><img src="screenshots/01_empty_form.png" width="200"/><br/><sub>Initial form</sub></td>
    <td align="center"><img src="screenshots/02_empty_submit_errors.png" width="200"/><br/><sub>Validation messages</sub></td>
    <td align="center"><img src="screenshots/09_valid_submission_success.png" width="200"/><br/><sub>Successful registration</sub></td>
    <td align="center"><img src="screenshots/11_after_reset.png" width="200"/><br/><sub>After Reset</sub></td>
  </tr>
</table>

## <img src="https://api.iconify.design/mdi/star-four-points-outline.svg?color=%231F3864" width="22" align="top"/> Features

**Form inputs**
- Full name, roll number and email `OutlinedTextField`s. They start empty, and the email field uses `KeyboardType.Email`.
- Programme dropdown (`ExposedDropdownMenuBox`) with Software Engineering Technology, Computer Science and Information Technology. It starts as *Select programme*.
- Study-mode radio group: *On campus* / *Online*. Neither is selected at first, and only one can be chosen.
- Independent interest checkboxes: Mobile Development, Web Development, Software Testing.
- *Receive course updates* switch, initially off.
- Weekly study-hours slider: whole hours 0–20 (`steps = 19`), initially 0, with the value shown.

**State and events**
- Every control is backed by its own `rememberSaveable { mutableStateOf(...) }` variable. There is no data class and no persistent storage.
- Radio, checkbox and switch rows use `selectable` / `toggleable`, so their labels are tappable.
- The layout scrolls (`verticalScroll`) and uses `imePadding()` + `consumeWindowInsets`, so it stays usable with the keyboard open.

**Validation, Register and Reset**
- Full name, roll number and email are required after `trim()`. Programme and study mode are also required.
- **Register** with missing values shows a message beside each affected control. With valid values it shows **“Registration form completed successfully”** and keeps the entered values visible.
- Any change hides the success message, and validation messages update live as inputs are corrected.
- **Reset** restores every control to its initial value and hides all messages.

## <img src="https://api.iconify.design/mdi/flask-outline.svg?color=%231F3864" width="22" align="top"/> Testing on the emulator
Run on `Lab01_Pixel` (Pixel 7, Android 16 / API 36). The full-size screenshots are in [`screenshots/`](screenshots).

| # | Check | Result | Screenshot |
|---|---|---|---|
| 1 | Initial state | Empty fields, *Select programme*, no study mode, interests unchecked, switch off, hours 0 | [01](screenshots/01_empty_form.png) |
| 2 | Empty submission | A message appears beside each required control | [02](screenshots/02_empty_submit_errors.png) |
| 3 | Whitespace-only full name | Still rejected (“Full name is required”) | [03](screenshots/03_whitespace_name_error.png) |
| 4 | Typing / partly completed form | Fields update; resolved errors disappear | [04](screenshots/04_text_fields_filled.png) |
| 5 | Dropdown | Shows the three programmes | [05](screenshots/05_programme_dropdown_open.png) |
| 6 | Study mode, interests, switch | *Online* replaces *On campus*; interests are independent; switch on | [06](screenshots/06_selections.png) |
| 7 | Slider endpoints | 20 at the right end, 0 at the left end | [07](screenshots/07_slider_max_20.png) · [08](screenshots/08_slider_min_0.png) |
| 8 | Valid submission | Success message; values stay visible | [09](screenshots/09_valid_submission_success.png) |
| 9 | Edit after success | Success message hides immediately | [10](screenshots/10_edit_after_success_hides_message.png) |
| 10 | Reset | Everything back to the initial state; all messages hidden | [11](screenshots/11_after_reset.png) |

## <img src="https://api.iconify.design/mdi/play-circle-outline.svg?color=%231F3864" width="22" align="top"/> Build and run
```bash
gradlew.bat assembleDebug
gradlew.bat installDebug
adb shell am start -n com.example.myfirstapp/.MainActivity
```

## <img src="https://api.iconify.design/mdi/folder-outline.svg?color=%231F3864" width="22" align="top"/> Key files
```
app/src/main/java/com/example/myfirstapp/
├── MainActivity.kt        # hosts the form inside a Scaffold
├── RegistrationForm.kt    # the registration screen: state, validation, Register/Reset
└── CampusEvent.kt         # Lab 02 event card (kept from the previous lab)
```
