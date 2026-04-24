import path from 'path';
import * as dotenv from 'dotenv';

// Load .env from the parent directory
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export default {
  expo: {
    name: "FIXIT",
    slug: "fixit-customer-app",
    owner: "ciel.ai",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/Fixit_logo.png",
    scheme: "fixit",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    ios: {
      supportsTablet: true,
    },
    android: {
      package: "com.ciel.fixit",
      adaptiveIcon: {
        foregroundImage: "./assets/images/Fixit_logo.png",
        backgroundColor: "#0b7ef2",
      },
      edgeToEdgeEnabled: true,
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/Fixit_logo.png",
    },
    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/Fixit_logo.png",
          backgroundColor: "#004c8f",
          resizeMode: "native",
        },
      ],
      "expo-secure-store",
      [
        "expo-build-properties",
        {
          android: {
            enableProguardInReleaseBuilds: true,
            enableShrinkResourcesInReleaseBuilds: true,
          },
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      EXPO_PUBLIC_RAZORPAY_KEY_ID: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID,
      EXPO_PUBLIC_MIXPANEL_TOKEN: process.env.EXPO_PUBLIC_MIXPANEL_TOKEN,
      eas: {
        projectId: "b852e5b1-705f-4746-b2e9-777706e2bf69",
      },
    },    
  },
};