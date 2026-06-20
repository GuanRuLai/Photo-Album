# Digital Photo Card (數位記憶卡)

A beautifully crafted, premium mobile application built with React Native and Expo that transforms your photos into stunning digital memory cards. 

## ✨ Features

*   **Dynamic Masonry Layout**: A responsive, pinterest-style grid to browse all your albums effortlessly.
*   **3D Carousel Viewer**: Swipe through your photos with an immersive, roulette-style 3D transformation effect.
*   **Unlimited Native Imports**: Pick unlimited photos directly from your device's native photo library and seamlessly build your collections.
*   **Favorites & Photo Details**: Add titles, descriptions, and favorite your best memories with an elegant UI.
*   **Offline-First**: All data is securely stored on your device locally using `AsyncStorage`. No internet required!
*   **Cross-Platform UI**: Carefully polished UI that looks and feels like a native app on both iOS and Android, including safe area padding and custom tab navigation.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and npm (or yarn) installed. 
Install the Expo CLI:
```bash
npm install -g expo-cli
```

### Installation
1. Clone the repository:
```bash
git clone git@github.com:GuanRuLai/Photo-Album.git
```
2. Install dependencies:
```bash
npm install
```

### Running the App
To start the development server:
```bash
npx expo start
```
You can then scan the QR code with the **Expo Go** app on your physical device, or press `i` to open in iOS Simulator, or `a` to open in Android Emulator.

## 📦 Building for Production

This project is configured to work with Expo Application Services (EAS).
To build an Android APK locally or via cloud:
```bash
npx eas-cli login
npx eas-cli build -p android --profile preview
```

## 🛠 Tech Stack
*   [React Native](https://reactnative.dev/)
*   [Expo](https://expo.dev/)
*   [React Navigation](https://reactnavigation.org/)
*   [Expo Image Picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
*   [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
