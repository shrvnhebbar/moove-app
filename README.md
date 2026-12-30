# MOOVE

A fitness and nutrition tracker for Android, built with Expo and React Native.
It combines Cronometer-style food logging (with an Indian food dataset) and
Hevy-style workout logging with a daily dashboard, achievements, and sleep
tracking. Dark theme with a lime accent.

## Features

**Home dashboard**
- Shows today by default; pull down (or tap the chevron) to reveal the date
  strip and look at any other day.
- Calories-intake card, sleep card, and a looping read-only carousel:
  *What's Today?* (today's planned workout), *Current weight*, *Achievement*.
- Trends view for weight and body metrics.

**Nutrition**
- Meals: Uncategorized, Breakfast, Lunch, Dinner, logged per day.
- Food picker with an Indian food dataset plus filters and search.
- About 90 vegetarian South Indian dishes stored as recipes: pick a size and
  how many, see the ingredients, edit them (calories follow), or save your own
  version. Logged dishes can be reopened and edited.
- Custom foods: build one from dataset items, or enter carbs / protein / fat
  by hand for a chosen number of grams. Saved and reusable ("My foods").
- Daily calorie and macro goals are calculated from your profile (see below),
  not hardcoded.

**Workouts**
- Start a workout from a template, log sets, and save it to history.
- Default templates plus your own; hide or edit templates.
- Weekly schedule: assign a template to each day of the week. Today's
  template shows as a quick-start card on the Workout tab.

**Sleep**
- Tap the sleep card to log whole hours (0–10) with a slider.
- The card's border color shows the night's quality: 0–4 red, 5–6 yellow,
  7–8 green, above 8 blue. Shows how far you are from an 8-hour goal.

**Profile**
- Personal info (name, age, sex, weight, height, body fat, goal, activity
  level) with auto-calculated statistics: BMR, TDEE, calorie target and
  macros (Mifflin-St Jeor, protein-first split).
- Achievements: weight-goal progress, workout milestones, volume, personal
  records and streaks, announced with an in-app toast.
- Account: change password, change email, delete data / account.

**Auth**
- Email/password sign up and login (Firebase Auth); the session persists
  across restarts.

## Tech stack

- Expo SDK 51, React Native 0.74, plain JavaScript
- React Navigation (bottom tabs + native stack)
- Firebase JS SDK v10: Authentication and Firestore
- `lucide-react-native` icons, `react-native-svg` for charts and graphics
- `@react-native-community/slider`, `expo-image-picker`

## Project structure

```
App.js                 App entry (providers + navigation)
navigation/            Auth stack, main tabs, root navigator
screens/               Home, Nutrition, Workout, Profile, and their modals
components/            Reusable UI (Carousel, DateStrip, SleepCard, Toast, ...)
hooks/                 Firestore-backed data hooks (useMeals, useSleep, ...)
context/               Auth and toast providers
utils/                 Calculators and helpers (calories, body metrics, dates)
data/                  Indian foods, South Indian recipes and ingredients, exercises, templates
theme/                 Colors and shared styles
firebase/config.js     Firebase project configuration
firestore.rules        Firestore security rules (owner-only access)
storage.rules          Storage rules for profile pictures (not in use yet)
```

## Setup

### 1. Install

```
npm install
```

### 2. Firebase

1. In the [Firebase Console](https://console.firebase.google.com), create a
   project.
2. **Authentication** → Sign-in method → enable **Email/Password**.
3. **Firestore Database** → create a database.
4. Copy the contents of `firestore.rules` into Firestore → Rules and
   **publish**. Re-publish whenever this file changes; new features
   (achievements, custom foods, sleep logs) fail with permission errors
   until their rules are live.
5. Project settings → General → Your apps → add a **Web app** and copy its
   config object into `firebase/config.js`.

### 3. Run

```
npx expo start
```

Press `a` to open an Android emulator. Expo CLI installs the matching
**Expo Go** app on it if needed; all the native modules used here are included
in Expo Go.

## Building an APK

Builds run on [EAS](https://docs.expo.dev/build/introduction/). The `preview`
profile in `eas.json` produces an installable APK:

```
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

When the build finishes, EAS gives a download link for the `.apk`.

## Data model

Everything lives under `users/{uid}`, readable and writable only by that user:

| Path | Contents |
| --- | --- |
| `users/{uid}` | Profile: name, age, sex, weightKg, heightCm, bodyFatPct, goal, activityLevel, weeklySchedule, hiddenDefaultTemplates |
| `nutritionLogs/{yyyy-mm-dd}` | Foods logged per meal for that day |
| `workouts/{id}` | Finished workouts |
| `templates/{id}` | Custom workout templates |
| `metricLogs/{id}` | Weight and body-metric history |
| `customFoods/{id}` | User-created foods |
| `achievements/{id}` | Unlocked achievements |
| `sleepLogs/{yyyy-mm-dd}` | Hours slept that day |

## Status and roadmap

Not finished yet:

- **Steps** on Home are still mock data. Plan: read real steps through
  Android Health Connect, with a "Connect" prompt instead of fake numbers.
- **Profile pictures** are paused until Firebase Storage is enabled and
  `storage.rules` is published.
- The calendar button on Home is a placeholder.
- Calories-burned and the "On track / Over goal" label are not based on real
  data or your goal yet.
