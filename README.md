# My App

A mobile application built with React Native and Expo.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (macOS only) or Android Emulator

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your configuration:
   ```bash
   cp .env.example .env
   ```

3. **Update app configuration in `.env`:**
   - `API_BASE_URL`: Your backend API endpoint
   - `APP_NAME`: Your application name
   - `APP_SLUG`: URL-friendly app identifier
   - `APP_IOS_BUNDLE_ID`: iOS bundle identifier (e.g., com.company.appname)
   - `APP_ANDROID_PACKAGE_NAME`: Android package name (e.g., com.company.appname)

## Running the App

### Development

Start the development server:
```bash
npm start
```

Then choose your platform:
- **iOS Simulator:** Press `i`
- **Android Emulator:** Press `a`
- **Web:** Press `w`
- **Expo Go:** Scan the QR code with Expo Go app

### Build for Production

#### iOS
```bash
eas build --platform ios
```

#### Android
```bash
eas build --platform android
```

## Project Structure

```
app/                    # App screens and routing
src/
  ├── actions/         # API calls and data fetching
  ├── assets/          # Images, icons, and other static files
  ├── components/      # Reusable React components
  ├── constants/       # App constants and configuration
  ├── context/         # React context for state management
  ├── hooks/           # Custom React hooks
  ├── stores/          # Zustand stores for state management
  ├── types/           # TypeScript type definitions
  └── utils/           # Utility functions
```

## Configuration

### Environment Variables

Required environment variables (see `.env.example`):
- `API_BASE_URL`: Your backend API server URL
- `GOOGLE_TRANSLATE_API_KEY`: Google Translate API key (if using translation features)
- `APP_NAME`, `APP_SLUG`: Application name and identifier
- `APP_IOS_BUNDLE_ID`, `APP_ANDROID_PACKAGE_NAME`: Platform-specific identifiers

### EAS Configuration

Update `eas.json` with your EAS project settings for building and submitting to app stores.

## Development

- **Linting:** `npm run lint`
- **File-based routing:** Routes are automatically generated from the `app/` directory structure
- **Hot reload:** Changes are reflected immediately during development

## Learn More

- [Expo documentation](https://docs.expo.dev/)
- [React Native documentation](https://reactnative.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction/)

## License

MIT
