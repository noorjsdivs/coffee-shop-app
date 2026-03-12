# ☕ Coffee Shop Mobile App

A beautiful, premium Coffee Shop mobile application built with React Native (Expo) and styled perfectly using NativeWind (Tailwind CSS). The application is fully integrated with Firebase for Authentication and uses Zustand for global state management (Shopping Cart and Wishlist).

## 🚀 Key Features

- **Modern & Premium UI:** Pixel-perfect implementation of provided Figma designs, featuring gorgeous gradients, rounded layout elements, and smooth interactions.
- **Expo Router:** Intuitive file-based navigation powering dynamic tabs, deep linking, and nested authentication stacks.
- **Firebase Authentication:** Fully functional secure email & password login/registration tied directly into the Google Firebase backend.
- **Global State Control:** 
  - **Zustand** powers the realtime shopping Cart and Wishlist logic.
  - **AsyncStorage** persists the cart so items remain even after closing the app.
- **Fluid Animations:** Reanimated handles subtle UI transitions, like the slow cinematic background scale on the Welcome Splash Screen.
- **Interactive Toasts:** Elegant popup alerts dynamically triggered upon adding any items to the Wishlist or Shopping Cart.

---

## 🛠 Tech Stack

- **Framework**: [React Native (Expo SDK 52)](https://expo.dev)
- **Styling**: [NativeWind (Tailwind CSS v3)](https://www.nativewind.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Backend / Auth**: [Firebase](https://firebase.google.com/)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)

---

## ⚙️ Local Setup Instructions

Follow these instructions to run the application on your local machine.

### 1. Prerequisites

Make sure you have the following installed:
- Node.js (LTS version recommended)
- npm or yarn or bun
- iOS Simulator (via Xcode) or Android Emulator (via Android Studio) or the **Expo Go** app on your physical device.

### 2. Installation

1. Clone or unzip the project folder.
2. Navigate to the project directory:
   ```bash
   cd CoffeeShopApp
   ```
3. Install the node dependencies:
   ```bash
   npm install
   ```

### 3. Firebase Configuration

You will need to link the application to a Firebase project for authentication to work:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Authentication** (specifically Email/Password provider).
3. Register a Web App inside your Firebase project to get the raw config API keys.
4. Locate `firebaseConfig.ts` in the root of the project.
5. Replace the placeholder values with your exact configuration:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "YOUR_APP_ID",
};
```

### 4. Running the App

Start the Expo Metro Bundler:

```bash
npm run start
```

This will launch the Metro interface in your terminal. From there, press:
- `i` to open in the iOS Simulator.
- `a` to open in the Android Emulator.
- Or, scan the QR code using the **Expo Go** app on your physical smartphone.

---

## 🎨 Design Assets & Credits

- The UI design was sourced via Figma. All icons rely on `@expo/vector-icons` (`Ionicons`).
- Custom fonts (`Sora`) are preloaded asynchronously via `expo-font` before the Splash Screen renders.
