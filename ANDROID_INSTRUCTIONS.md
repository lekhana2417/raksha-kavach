# Guide for Android Studio (Kotlin)

Since you requested **Kotlin** and **Android Studio**, this guide helps you replicate the Raksha-Kavach logic in a native Android app using **Jetpack Compose** and **Room DB**.

## 1. Project Setup
Add these dependencies to your `build.gradle.kts`:

```kotlin
dependencies {
    // Room Database
    implementation("androidx.room:room-runtime:2.6.1")
    kapt("androidx.room:room-compiler:2.6.1")
    implementation("androidx.room:room-ktx:2.6.1")

    // Lottie for Animations
    implementation("com.airbnb.android:lottie-compose:6.3.0")

    // Firebase (Analytic/Auth/Firestore)
    implementation(platform("com.google.firebase:firebase-bom:32.7.2"))
    implementation("com.google.firebase:firebase-firestore-ktx")
    implementation("com.google.firebase:firebase-auth-ktx")
}
```

## 2. Room Database Structure (The "Incident Log")

Create a data class for your near-miss logs:

```kotlin
@Entity(tableName = "incidents")
data class Incident(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val taskType: String,
    val description: String,
    val severity: String,
    val timestamp: Long = System.currentTimeMillis()
)

@Dao
interface IncidentDao {
    @Query("SELECT * FROM incidents ORDER BY timestamp DESC")
    fun getAll(): Flow<List<Incident>>

    @Insert
    suspend fun insert(incident: Incident)
}

@Database(entities = [Incident::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun incidentDao(): IncidentDao
}
```

## 3. UI Colors (Industrial High-Visibility)

In `Color.kt`:
```kotlin
val SafetyYellow = Color(0xFFFFD700)
val HeavyBlack = Color(0xFF1A1A1A)
val DangerRed = Color(0xFFD32F2F)
val SafeGreen = Color(0xFF388E3C)
```

## 4. UI Components (Checklist Example)

```kotlin
@Composable
fun SafetyChecklist(task: Task, onChecked: (String, Boolean) -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("Mandatory Gear for ${task.name}", style = MaterialTheme.typography.h5)
        task.mandatoryGear.forEach { item ->
            Row(verticalAlignment = Alignment.CenterVertically) {
                Checkbox(checked = ..., onCheckedChange = { onChecked(item, it) })
                Text(item)
            }
        }
    }
}
```

## 5. Integrating Gemini in Android
Use the **Google AI SDK for Android** to implement the "Risk Meter" logic.
```kotlin
val generativeModel = GenerativeModel(
    modelName = "gemini-pro",
    apiKey = BuildConfig.apiKey
)

suspend fun getRiskAssessment(task: String, missingGear: List<String>) {
    val prompt = "Estimate risk for task $task when missing $missingGear..."
    val response = generativeModel.generateContent(prompt)
    // Update RiskMeter UI with response.text
}
```

This web app serves as your **Prototype**. You can use the logic and data in `src/data/tasks.ts` directly in your Kotlin project!
