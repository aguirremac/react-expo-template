import { ConfigContext, ExpoConfig } from "@expo/config";
import { config as loadEnv } from "dotenv";

// Load .env only in development
if (process.env.NODE_ENV !== "production") {
  loadEnv({ path: ".env" });
}

export default ({ config }: ConfigContext): ExpoConfig => {
  // Required app info with safe defaults
  const APP = process.env.APP || "myapp";
  const APP_NAME = process.env.APP_NAME || "My App";
  const APP_SLUG = process.env.APP_SLUG || "my-app";
  const APP_VERSION = process.env.APP_VERSION || "1.0.0";

  // iOS config with safe defaults
  const IOS_BUNDLE_ID = process.env.APP_IOS_BUNDLE_ID || "com.example.myapp";
  const IOS_BUILD_NUMBER = process.env.APP_IOS_BUILD_NUMBER || "1";
  const APP_IOS_ICON =
    process.env.IOS_APP_ICON || "./src/assets/images/icon.png";

  // Android config with safe defaults
  const ANDROID_PACKAGE = process.env.APP_ANDROID_PACKAGE_NAME || "com.example.myapp";
  const ANDROID_VERSION_CODE = parseInt(
    process.env.APP_ANDROID_VERSION_CODE || "1",
  );
  const APP_ANDROID_ICON =
    process.env.ANDROID_APP_ICON || "./src/assets/images/icon.png";

  // Other app configs
  const APP_SCHEME = process.env.APP_SCHEME || "myapp";
  const APP_ICON =
    process.env.APP_ICON || "./src/assets/images/icon.png";
  const SPLASH_IMAGE =
    process.env.SPLASH_IMAGE || "./src/assets/images/icon.png";
  // const SPLASH_IMAGE_DARK =
  //   process.env.SPLASH_IMAGE_DARK_MODE ||
  //   "./src/assets/splashscreens/splashscreen.png";

  const CURRENT_MIN_SPLASH_DURATION =
    Number(process.env.MIN_SPLASH_DURATION) || 1000;

  // Sensitive / runtime variables (EAS secrets in production)
  const API_BASE_URL = process.env.API_BASE_URL || "";
  const GOOGLE_TRANSLATE_API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY || "";

  const BULLETIN_BOARD_RECIPIENT =
    process.env.BULLETIN_BOARD_RECIPIENT || "resident";

  return {
    ...config,
    name: APP_NAME,
    slug: APP_SLUG,
    version: APP_VERSION,
    orientation: "portrait",
    icon: APP_ICON,
    scheme: APP_SCHEME,
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    ios: {
      supportsTablet: true,
      buildNumber: IOS_BUILD_NUMBER,
      bundleIdentifier: IOS_BUNDLE_ID,
      icon: APP_IOS_ICON,
      infoPlist: {
        ITSAppUsesNonExemptEncryption: "false",
      },
    },

    android: {
      adaptiveIcon: {
        foregroundImage: APP_ANDROID_ICON,
        backgroundColor: "#ffffff",
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
      package: ANDROID_PACKAGE,
      versionCode: ANDROID_VERSION_CODE,
    },

    web: {
      output: "static",
      favicon: "./src/assets/images/favicon.png",
    },

    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          ios: {
            backgroundColor: "#ffffff",
            image: SPLASH_IMAGE,
            imageWidth: 300,
            imageHeight: 300,
            statusBarHidden: true,
            // dark: {
            //   backgroundColor: "#121212",
            //   image: SPLASH_IMAGE_DARK,
            // },
          },
          android: {
            image: SPLASH_IMAGE,
            imageWidth: 300,
            imageHeight: 300,
            statusBarHidden: true,
            // dark: {
            //   image: SPLASH_IMAGE_DARK,
            // },
          },
        },
      ],
      "@react-native-community/datetimepicker",
      [
        "expo-image-picker",
        {
          photosPermission:
            "The app accesses your photos via the Media Library permission.",
          colors: {
            cropToolbarColor: "#000000",
          },
          dark: {
            colors: {
              cropToolbarColor: "#000000",
            },
          },
        },
      ],
      [
        "expo-camera",
        {
          cameraPermission: `Allow ${APP_NAME} to access your camera`,
          microphonePermission: `Allow ${APP_NAME} to access your microphone`,
          recordAudioAndroid: true,
          barcodeScannerEnabled: true,
        },
      ],
      [
        "expo-location",
        {
          locationAlwaysAndWhenInUsePermission:
            "Allow " +
            APP_NAME +
            " to access your location when you're using the app.",
          locationAccuracy: "accurate",
        },
      ],
      [
        "expo-file-system",
        {
          supportsOpeningDocumentsInPlace: true,
          enableFileSharing: true,
        },
      ],
    ],

    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },

    extra: {
      API_BASE_URL, // dev: from .env, prod: EAS secret
      GOOGLE_TRANSLATE_API_KEY,
      APP: APP,
      SLUG: APP_SLUG,
      MIN_SPLASH_DURATION: CURRENT_MIN_SPLASH_DURATION,
      APP_STORAGE_POINT: process.env.APP_STORAGE_POINT,
      BULLETIN_BOARD_RECIPIENT: BULLETIN_BOARD_RECIPIENT,
      eas: {
        projectId: process.env.EAS_PROJECT_ID || "",
      },
      APP_VERSION,
    },
  };
};
