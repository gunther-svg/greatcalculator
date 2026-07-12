# GreatCalculator 🧮🤖

GreatCalculator is a modern, dual-purpose React Native mobile application that features a standard calculator alongside an advanced AI-powered math problem solver. Built with Expo and utilizing the power of the Gemini API, it lets you solve complex mathematical problems simply by taking a picture of them.

## Features ✨

- **Standard Calculator**: A sleek, fully functional calculator for your everyday math needs.
- **AI Math Solver**: Switch to AI mode, take a photo of any handwritten or printed math problem, and get a step-by-step solution instantly.
- **Beautiful UI/UX**: Designed with a clean, dark-mode-first aesthetic with smooth interactions and premium visual quality.
- **Cross-Platform**: Works seamlessly on both iOS and Android platforms thanks to React Native & Expo.

## Technology Stack 🛠️

- **Framework**: React Native
- **Toolchain**: [Expo](https://expo.dev/) (SDK version aligned with docs at https://docs.expo.dev/versions/v57.0.0/)
- **AI Integration**: Google Gemini API
- **Language**: TypeScript

## Prerequisites 📋

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app installed on your physical device (iOS/Android), or an iOS Simulator / Android Emulator running on your computer.

## Installation 🚀

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repo-url>
   cd greatcalculator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   You will need to set up your API keys for the Gemini API to function properly.
   - Create a `.env` file in the root directory.
   - Add your Gemini API Key:
     ```env
     EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here
     ```

## Running the App 🏃‍♂️

1. Start the Expo development server:
   ```bash
   npx expo start
   ```
2. **On a physical device**: Open the Expo Go app and scan the QR code displayed in your terminal or browser.
3. **On an emulator**: Press `a` in the terminal to open the Android emulator, or `i` to open the iOS simulator.

## Usage 📱

- **Calculator Mode**: Upon launching, the app defaults to the standard calculator mode. Use it like any normal calculator.
- **AI Solver Mode**: 
  1. Tap the "AI Solver" tab at the top.
  2. Tap the "Take Photo" button at the bottom.
  3. Grant camera permissions if prompted.
  4. Snap a clear photo of your math problem.
  5. Wait a few seconds for the Gemini API to analyze the image and present you with the solution!

## Contributing 🤝

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## License 📄

This project is licensed under the terms of the LICENSE file included in the repository.
