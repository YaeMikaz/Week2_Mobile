# Week 2 - React Native Exercises

A React Native application built with **Expo** and **TypeScript**, containing 6 exercise screens navigated from a central Home screen using React Navigation.

---

## Tech Stack

| Tool | Version |
|---|---|
| React Native | via Expo |
| Expo | Latest |
| TypeScript | ✅ |
| React Navigation | Stack Navigator |

---

## Getting Started

### Prerequisites
- Node.js installed
- Expo CLI or Android emulator/device

### Install dependencies
```sh
npm install
```

### Run on Android emulator
```sh
npm run android
```

### Run on iOS simulator
```sh
npm run ios
```

### Run on Web
```sh
npm run web
```

---

## Project Structure

```
MyProject/
├── App.tsx                          # Root component + Navigation setup
├── index.ts                         # Entry point
├── app.json                         # Expo configuration
├── package.json
├── tsconfig.json
├── assets/                          # Images, icons, fonts
└── screens/
    ├── ex1_TemperatureConverter.tsx # Exercise 1
    ├── ex2_YearConverter.tsx        # Exercise 2
    ├── ex3_PersonalInfo.tsx         # Exercise 3
    ├── ex4_Calculator.tsx           # Exercise 4
    ├── ex5_FlatListScreen.tsx       # Exercise 5
    └── ex6_ContactsScreen.tsx       # Exercise 6
```

---

## Screens

### Ex1 — Temperature Converter (`ex1_TemperatureConverter.tsx`)
Convert temperature between Celsius and Fahrenheit.

**Features:**
- Two `TextInput` fields — one for Celsius, one for Fahrenheit
- **Convert To Celsius** button — converts Fahrenheit input to Celsius
- **Convert To Fahrenheit** button — converts Celsius input to Fahrenheit
- **Clear** button — resets both fields
- Input validation for empty and non-numeric values

---

### Ex2 — Year Converter (`ex2_YearConverter.tsx`)
Convert a Gregorian calendar year to its Vietnamese Lunar calendar equivalent (Can/Chi cycle).

**Features:**
- `TextInput` accepts numeric year only (must be ≥ 1900)
- **Chuyển đổi** button performs the conversion
- Result displayed in yellow text
- Validation error shown for invalid input
- Styled with green header and footer matching the reference UI

**Example:**
| Gregorian | Lunar |
|---|---|
| 2013 | Quý Tỵ |
| 2024 | Giáp Thìn |

---

### Ex3 — Personal Info (`ex3_PersonalInfo.tsx`)
A personal information form with validation and Alert dialog output.

**Features:**
- **Họ tên** — Required, minimum 3 characters
- **CMND** — Numeric only, exactly 9 digits
- **Bằng cấp** — Radio buttons (Trung cấp / Cao đẳng / **Đại học** as default)
- **Sở thích** — Checkboxes (at least one required)
- **Thông tin bổ sung** — Optional multiline text
- **Gửi thông tin** button — validates all fields and displays an `Alert` with a summary of all entered information

---

### Ex4 — Calculator (`ex4_Calculator.tsx`)
A simple single-operation calculator with a dark theme matching the reference UI.

**Features:**
- Black display area showing the current expression (right-aligned)
- Keypad layout:
  ```
  7  8  9  ÷
  4  5  6  ×
  1  2  3  -
  .  0  =  +
  ```
- **DELETE** button removes the last character
- Supports decimal input (`.`)
- Pressing `=` evaluates the expression
- After a result, pressing a number starts a new expression; pressing an operator continues from the result
- Handles division by zero gracefully

---

### Ex5 — FlatList (`ex5_FlatListScreen.tsx`)
A scrollable list with item selection and a status header.

**Features:**
- Displays a list of names using `FlatList`
- Tapping an item highlights it in **light blue**
- Header bar (blue) shows the selected item's `position` and `value`:
  ```
  position :2 ; value =Bin
  ```
- Default header message: `"Select an item"`

---

### Ex6 — Contacts (`ex6_ContactsScreen.tsx`)
A searchable contacts list with avatars.

**Features:**
- **Rounded search bar** at the top
- Contact list with circular avatar images and full names, separated by thin dividers
- **Real-time search filtering** — filters contacts by name as you type (case-insensitive)
- Shows `"No contacts found"` when no results match
- Avatar images loaded from [randomuser.me](https://randomuser.me)

---

## Navigation

All screens are registered in a **Stack Navigator** in `App.tsx`. The Home screen provides buttons to navigate to each exercise:

| Button | Screen |
|---|---|
| Ex1 - Temperature Converter | `TemperatureConverter` |
| Ex2 - Year Converter | `YearConverter` |
| Ex3 - Personal Info | `PersonalInfo` |
| Ex4 - Calculator | `Calculator` |
| Ex5 - FlatList | `FlatListScreen` |
| Ex6 - Contacts | `ContactsScreen` |
