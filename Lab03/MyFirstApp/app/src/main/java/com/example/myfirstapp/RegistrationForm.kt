package com.example.myfirstapp

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Checkbox
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ExposedDropdownMenuBox
import androidx.compose.material3.ExposedDropdownMenuDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.MenuAnchorType
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.myfirstapp.ui.theme.MyFirstAppTheme
import kotlin.math.roundToInt

private const val SELECT_PROGRAMME = "Select programme"
private val PROGRAMMES = listOf(
    "Software Engineering Technology",
    "Computer Science",
    "Information Technology"
)
private val STUDY_MODES = listOf("On campus", "Online")

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun StudentRegistrationForm(modifier: Modifier = Modifier) {
    // ---- Form values: one observable state variable per control ----
    var fullName by rememberSaveable { mutableStateOf("") }
    var rollNumber by rememberSaveable { mutableStateOf("") }
    var email by rememberSaveable { mutableStateOf("") }
    var programme by rememberSaveable { mutableStateOf("") }        // "" = not selected
    var programmeMenuExpanded by rememberSaveable { mutableStateOf(false) }
    var studyMode by rememberSaveable { mutableStateOf("") }        // "" = neither selected
    var mobileDev by rememberSaveable { mutableStateOf(false) }
    var webDev by rememberSaveable { mutableStateOf(false) }
    var softwareTesting by rememberSaveable { mutableStateOf(false) }
    var courseUpdates by rememberSaveable { mutableStateOf(false) }
    var studyHours by rememberSaveable { mutableFloatStateOf(0f) }

    // ---- UI state for validation / success ----
    var registerAttempted by rememberSaveable { mutableStateOf(false) }
    var showSuccess by rememberSaveable { mutableStateOf(false) }

    // Errors are recalculated from the current values, so visible messages
    // update immediately as the user corrects an input.
    val fullNameError = registerAttempted && fullName.trim().isEmpty()
    val rollNumberError = registerAttempted && rollNumber.trim().isEmpty()
    val emailError = registerAttempted && email.trim().isEmpty()
    val programmeError = registerAttempted && programme.isEmpty()
    val studyModeError = registerAttempted && studyMode.isEmpty()

    // Any change to a form value hides the success message.
    fun onFormChanged() {
        showSuccess = false
    }

    fun register() {
        registerAttempted = true
        showSuccess = fullName.isNotBlank() && rollNumber.isNotBlank() &&
                email.isNotBlank() && programme.isNotEmpty() && studyMode.isNotEmpty()
    }

    fun reset() {
        fullName = ""
        rollNumber = ""
        email = ""
        programme = ""
        programmeMenuExpanded = false
        studyMode = ""
        mobileDev = false
        webDev = false
        softwareTesting = false
        courseUpdates = false
        studyHours = 0f
        registerAttempted = false
        showSuccess = false
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .imePadding()                         // stays usable when the keyboard is open
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = "Student Registration",
            style = MaterialTheme.typography.headlineMedium,
            fontWeight = FontWeight.Bold
        )

        // ---------------- 1. Text inputs ----------------
        OutlinedTextField(
            value = fullName,
            onValueChange = { fullName = it; onFormChanged() },
            label = { Text("Full name") },
            singleLine = true,
            isError = fullNameError,
            supportingText = { if (fullNameError) Text("Full name is required") },
            keyboardOptions = KeyboardOptions(
                capitalization = KeyboardCapitalization.Words,
                imeAction = ImeAction.Next
            ),
            modifier = Modifier.fillMaxWidth()
        )
        OutlinedTextField(
            value = rollNumber,
            onValueChange = { rollNumber = it; onFormChanged() },
            label = { Text("Roll number") },
            singleLine = true,
            isError = rollNumberError,
            supportingText = { if (rollNumberError) Text("Roll number is required") },
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next),
            modifier = Modifier.fillMaxWidth()
        )
        OutlinedTextField(
            value = email,
            onValueChange = { email = it; onFormChanged() },
            label = { Text("Email") },
            singleLine = true,
            isError = emailError,
            supportingText = { if (emailError) Text("Email is required") },
            keyboardOptions = KeyboardOptions(
                keyboardType = KeyboardType.Email,
                imeAction = ImeAction.Done
            ),
            modifier = Modifier.fillMaxWidth()
        )

        // ---------------- Programme dropdown ----------------
        ExposedDropdownMenuBox(
            expanded = programmeMenuExpanded,
            onExpandedChange = { programmeMenuExpanded = it }
        ) {
            OutlinedTextField(
                value = programme.ifEmpty { SELECT_PROGRAMME },
                onValueChange = {},
                readOnly = true,
                label = { Text("Programme") },
                isError = programmeError,
                supportingText = { if (programmeError) Text("Please select a programme") },
                trailingIcon = { ExposedDropdownMenuDefaults.TrailingIcon(expanded = programmeMenuExpanded) },
                modifier = Modifier
                    .menuAnchor(MenuAnchorType.PrimaryNotEditable)
                    .fillMaxWidth()
            )
            ExposedDropdownMenu(
                expanded = programmeMenuExpanded,
                onDismissRequest = { programmeMenuExpanded = false }
            ) {
                PROGRAMMES.forEach { option ->
                    DropdownMenuItem(
                        text = { Text(option) },
                        onClick = {
                            programme = option
                            programmeMenuExpanded = false
                            onFormChanged()
                        },
                        contentPadding = ExposedDropdownMenuDefaults.ItemContentPadding
                    )
                }
            }
        }

        // ---------------- Study mode radio group ----------------
        SectionLabel("Study mode")
        Column(Modifier.selectableGroup()) {
            STUDY_MODES.forEach { mode ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .selectable(              // whole row (label too) is tappable
                            selected = studyMode == mode,
                            onClick = { studyMode = mode; onFormChanged() },
                            role = Role.RadioButton
                        )
                        .padding(vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    RadioButton(selected = studyMode == mode, onClick = null)
                    Text(text = mode, modifier = Modifier.padding(start = 12.dp))
                }
            }
            if (studyModeError) {
                ErrorText("Please choose a study mode")
            }
        }

        // ---------------- Interests checkboxes ----------------
        SectionLabel("Interests (optional)")
        LabeledCheckbox("Mobile Development", mobileDev) { mobileDev = it; onFormChanged() }
        LabeledCheckbox("Web Development", webDev) { webDev = it; onFormChanged() }
        LabeledCheckbox("Software Testing", softwareTesting) { softwareTesting = it; onFormChanged() }

        // ---------------- Course updates switch ----------------
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .toggleable(
                    value = courseUpdates,
                    onValueChange = { courseUpdates = it; onFormChanged() },
                    role = Role.Switch
                )
                .padding(vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Receive course updates", modifier = Modifier.weight(1f))
            Switch(checked = courseUpdates, onCheckedChange = null)
        }

        // ---------------- Weekly study hours slider ----------------
        SectionLabel("Weekly study hours: ${studyHours.roundToInt()}")
        Slider(
            value = studyHours,
            onValueChange = { studyHours = it.roundToInt().toFloat(); onFormChanged() },
            valueRange = 0f..20f,
            steps = 19                              // 21 whole-hour positions: 0, 1, ..., 20
        )

        // ---------------- Buttons ----------------
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Button(onClick = { register() }, modifier = Modifier.weight(1f)) {
                Text("Register")
            }
            OutlinedButton(onClick = { reset() }, modifier = Modifier.weight(1f)) {
                Text("Reset")
            }
        }

        if (showSuccess) {
            Surface(
                color = MaterialTheme.colorScheme.primaryContainer,
                contentColor = MaterialTheme.colorScheme.onPrimaryContainer,
                shape = MaterialTheme.shapes.medium,
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = "Registration form completed successfully",
                    modifier = Modifier.padding(16.dp),
                    style = MaterialTheme.typography.bodyLarge
                )
            }
        }
    }
}

@Composable
private fun SectionLabel(text: String) {
    Text(text = text, style = MaterialTheme.typography.titleMedium)
}

@Composable
private fun ErrorText(text: String) {
    Text(
        text = text,
        color = MaterialTheme.colorScheme.error,
        style = MaterialTheme.typography.bodySmall,
        modifier = Modifier.padding(start = 16.dp)
    )
}

@Composable
private fun LabeledCheckbox(label: String, checked: Boolean, onCheckedChange: (Boolean) -> Unit) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .toggleable(                           // label is tappable too
                value = checked,
                onValueChange = onCheckedChange,
                role = Role.Checkbox
            )
            .padding(vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Checkbox(checked = checked, onCheckedChange = null)
        Text(text = label, modifier = Modifier.padding(start = 12.dp))
    }
}

@Preview(showBackground = true, heightDp = 1400)
@Composable
fun StudentRegistrationFormPreview() {
    MyFirstAppTheme(dynamicColor = false) {
        StudentRegistrationForm()
    }
}
