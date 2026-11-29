package com.example.myfirstapp

// Screenshot-only build: shows one of the @Preview composables from CampusEvent.kt,
// chosen with `adb shell am start ... --es screen <name>`.
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentSize
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val screen = intent.getStringExtra("screen") ?: "normal"
        setContent {
            val dark = screen == "dark"
            Box(
                Modifier.fillMaxSize().background(Color(0xFF808080)),
                contentAlignment = Alignment.Center
            ) {
                // Same width and background as the @Preview annotations.
                val width = when (screen) { "narrow" -> 280.dp; "summary" -> 360.dp; else -> 360.dp }
                Box(
                    Modifier
                        .width(width)
                        .wrapContentSize()
                        .background(if (dark) Color(0xFF121212) else Color.White)
                ) {
                    when (screen) {
                        "summary" -> Column(
                            Modifier.width(width).padding(8.dp),
                            verticalArrangement = Arrangement.spacedBy(24.dp)
                        ) {
                            Box(Modifier.background(Color.White)) { EventSummaryWorkshopPreview() }
                            Box(Modifier.background(Color.White)) { EventSummaryBookFairPreview() }
                        }
                        "narrow" -> CampusEventCardNarrowPreview()
                        "dark" -> CampusEventCardDarkPreview()
                        "modifier" -> ModifierOrderPreview()
                        else -> CampusEventCardNormalPreview()
                    }
                }
            }
        }
    }
}
