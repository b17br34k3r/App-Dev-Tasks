package com.example.myfirstapp

import android.content.res.Configuration
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.myfirstapp.ui.theme.MyFirstAppTheme

/* ------------------------------------------------------------------ */
/* Part 3 - Reusable event information                                 */
/* ------------------------------------------------------------------ */

/** Shows an event title and venue stacked vertically. */
@Composable
fun EventSummary(
    title: String,
    venue: String,
    modifier: Modifier = Modifier
) {
    Column(modifier = modifier) {
        Text(
            text = title,
            style = MaterialTheme.typography.titleMedium
        )
        Text(
            text = venue,
            style = MaterialTheme.typography.bodyMedium
        )
    }
}

@Preview(name = "EventSummary - Workshop", showBackground = true)
@Composable
fun EventSummaryWorkshopPreview() {
    MyFirstAppTheme(dynamicColor = false) {
        EventSummary(
            title = "Android Development Workshop",
            venue = "Computer Lab 3, Software Engineering Department"
        )
    }
}

@Preview(name = "EventSummary - Book Fair", showBackground = true)
@Composable
fun EventSummaryBookFairPreview() {
    MyFirstAppTheme(dynamicColor = false) {
        EventSummary(
            title = "Annual Book Fair",
            venue = "Central Library Lawn"
        )
    }
}

/* ------------------------------------------------------------------ */
/* Part 4 - Event layout, image and styling                            */
/* ------------------------------------------------------------------ */

/**
 * A campus event announcement: an event image beside the title, date and venue.
 *
 * contentDescription = null: the picture is a decorative illustration. Everything
 * important (title, date, venue) is already read out by TalkBack from the Text
 * composables, so describing the picture would only repeat information.
 */
@Composable
fun CampusEventCard(
    title: String,
    date: String,
    venue: String,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surfaceVariant,
        contentColor = MaterialTheme.colorScheme.onSurfaceVariant
    ) {
        Row(
            modifier = Modifier.padding(12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Image(
                painter = painterResource(id = R.drawable.event_workshop),
                contentDescription = null,
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .size(96.dp)
                    .clip(RoundedCornerShape(12.dp))
            )
            Column(
                // weight(1f) gives the details the remaining width so long text wraps
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                    text = date,
                    style = MaterialTheme.typography.bodyMedium
                )
                Text(
                    text = venue,
                    style = MaterialTheme.typography.bodyMedium
                )
            }
        }
    }
}

/* ------------------------------------------------------------------ */
/* Part 5 - Preview checks                                             */
/* ------------------------------------------------------------------ */

@Preview(name = "Card - normal 360dp", widthDp = 360, showBackground = true)
@Composable
fun CampusEventCardNormalPreview() {
    MyFirstAppTheme(dynamicColor = false) {
        CampusEventCard(
            title = "Android Development Workshop",
            date = "Friday, 14 November 2026 - 10:00 AM",
            venue = "Computer Lab 3, SE Department",
            modifier = Modifier.padding(8.dp)
        )
    }
}

@Preview(name = "Card - narrow 280dp", widthDp = 280, showBackground = true)
@Composable
fun CampusEventCardNarrowPreview() {
    MyFirstAppTheme(dynamicColor = false) {
        CampusEventCard(
            title = "Hands-on Jetpack Compose and Material Design Workshop for Beginners",
            date = "Friday, 14 November 2026 - 10:00 AM",
            venue = "Main Seminar Hall, Faculty of Engineering, King Abdullah Campus, Chattar Kalas",
            modifier = Modifier.padding(8.dp)
        )
    }
}

@Preview(
    name = "Card - dark theme",
    widthDp = 360,
    showBackground = true,
    backgroundColor = 0xFF121212,
    uiMode = Configuration.UI_MODE_NIGHT_YES or Configuration.UI_MODE_TYPE_NORMAL
)
@Composable
fun CampusEventCardDarkPreview() {
    MyFirstAppTheme(darkTheme = true, dynamicColor = false) {
        CampusEventCard(
            title = "Android Development Workshop",
            date = "Friday, 14 November 2026 - 10:00 AM",
            venue = "Computer Lab 3, SE Department",
            modifier = Modifier.padding(8.dp)
        )
    }
}

/**
 * background-before-padding: the colour fills the padded area too (padding is inside the colour).
 * padding-before-background: the padding is applied first, so it stays outside the colour.
 */
@Preview(name = "Modifier order comparison", widthDp = 360, showBackground = true)
@Composable
fun ModifierOrderPreview() {
    MyFirstAppTheme(dynamicColor = false) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Text(
                text = "background, then padding",
                modifier = Modifier
                    .background(MaterialTheme.colorScheme.primaryContainer)
                    .padding(16.dp)
            )
            Text(
                text = "padding, then background",
                modifier = Modifier
                    .padding(16.dp)
                    .background(MaterialTheme.colorScheme.primaryContainer)
            )
        }
    }
}
