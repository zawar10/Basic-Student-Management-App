# Student Management App (SMA)

A React Native mobile app built with **Expo** for managing students across four stack-navigated screens. The project demonstrates core React Native concepts including `FlatList`, `Axios`, forms, `route.params`, nested `ScrollView`s, and navigation patterns.

## Features

| Screen | File | Highlights |
|--------|------|------------|
| **Home** | `screens/HomeScreen.js` | Fetches students via Axios, `FlatList` with pull-to-refresh, navigate to detail/add/scroll screens |
| **Add Student** | `screens/AddStudentScreen.js` | Form with `TextInput`, `Switch`, validation, passes new student back to Home |
| **Student Detail** | `screens/StudentDetailScreen.js` | Full profile card from `route.params`, dynamic header title, `StatusBar` |
| **Scroll Demo** | `screens/ScrollInfoScreen.js` | Vertical + nested horizontal `ScrollView`, skill badges and project cards |

## Tech Stack

- [Expo](https://expo.dev) (~54)
- [React Native](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org) — Native Stack Navigator
- [Expo Router](https://docs.expo.dev/router/introduction/) — app entry & root layout
- [Axios](https://axios-http.com) — HTTP client for student list API

## Project Structure

```
SMA/
├── app/
│   ├── _layout.tsx          # Expo Router root layout
│   └── index.tsx            # Stack navigator (4 screens)
├── screens/
│   ├── HomeScreen.js
│   ├── AddStudentScreen.js
│   ├── StudentDetailScreen.js
│   └── ScrollInfoScreen.js
├── App.js                   # Re-exports app entry (assignment compatibility)
├── app.json
└── package.json
```

Screen UI logic lives in `screens/`. Navigation is registered in `app/index.tsx` using `createNativeStackNavigator`.

## Navigation Flow

```
HomeScreen
  ├── Tap student card ──► StudentDetailScreen
  │                            └── "View Scroll Demo" ──► ScrollInfoScreen
  ├── "+ Add Student" ──► AddStudentScreen ──► (submit) ──► HomeScreen (new student prepended)
  └── "Scroll Demo" ──► ScrollInfoScreen
                              └── "Back to Home" ──► popToTop() → HomeScreen
```

## API

Students are loaded from JSONPlaceholder:

```
GET https://jsonplaceholder.typicode.com/users
```

Locally added students are kept in the list when you pull to refresh (they use unique IDs not returned by the API).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [Expo Go](https://expo.dev/go) on a physical device, or Android Studio / Xcode for emulators

### Install & Run

```bash
npm install
npx expo start
```

Then:

- Press **`a`** — Android emulator  
- Press **`i`** — iOS simulator  
- Scan the **QR code** — Expo Go on your phone  

Clear cache if you see stale bundles:

```bash
npx expo start -c
```

### Other Scripts

| Command | Description |
|---------|-------------|
| `npm run android` | Start Expo and open Android |
| `npm run ios` | Start Expo and open iOS |
| `npm run web` | Run in web browser |
| `npm run lint` | Run ESLint |

## Usage Guide

### Home Screen
- View the student list (name, email, phone on each card).
- **Pull down** to refresh from the API.
- Tap a card to open student details.
- Use **+ Add Student** or **Scroll Demo** in the header.

### Add Student Screen
- Fill in **Name**, **Email**, **Phone**, and **City** (all required).
- Toggle **Active Student** with the switch.
- Tap **Add Student** — on success you return to Home and the new entry appears at the top.

### Student Detail Screen
- Shows full profile: name, username, email, phone, website, city, company.
- Header title updates to the student’s name.
- **View Scroll Demo** opens the scroll screen with that student’s context.
- **Back to List** returns to Home.

### Scroll Info Screen
- Greeting card shows `studentName` and `companyName` (from route params when opened from detail).
- Scroll vertically through **About**, **Skills** (horizontal badges), and **Projects** (horizontal cards).
- **Back to Home** jumps directly to the home screen.

## Styling Convention

All styles use `StyleSheet.create()` at the bottom of each screen file. **No inline styles** (`style={{ ... }}`) are used in JSX, per assignment requirements.

## Assignment Checklist

- [x] Expo project with stack navigation (4 screens)
- [x] `screens/` folder with all screen components
- [x] Axios fetch + `FlatList` on Home
- [x] Form, `Switch`, validation, data pass-back on Add Student
- [x] `route.params`, dynamic header, `StatusBar`, `Pressable` on Detail
- [x] Nested `ScrollView`, `popToTop`, `nestedScrollEnabled` on Scroll Demo
- [ ] Screenshots of all 4 screens on device/emulator (for submission)

## Learn More

- [Expo documentation](https://docs.expo.dev/)
- [React Navigation — Stack Navigator](https://reactnavigation.org/docs/native-stack-navigator/)
- [React Native FlatList](https://reactnative.dev/docs/flatlist)
