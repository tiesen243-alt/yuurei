import type { ConfigContext, ExpoConfig } from 'expo/config'

import ExpoSplashScreen from 'expo-splash-screen/plugin'

import { name, version } from './package.json' with { type: 'json' }

export default ({ config }: ConfigContext) =>
  ({
    ...config,
    name,
    slug: name,
    scheme: name,
    version,
    icon: './assets/icon-light.png',

    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    updates: {
      fallbackToCacheTimeout: 0,
    },

    extra: {
      eas: {
        projectId: 'af3932a6-aa37-4f4a-8935-6d7f6f135bc0',
      },
    },

    android: {
      package: `com.${name}.mobile`,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#DBE4FF',
        monochromeImage: './assets/adaptive-icon-monochrome.png',
      },
      predictiveBackGestureEnabled: true,
    },

    ios: {
      bundleIdentifier: `com.${name}.mobile`,
      icon: {
        light: './assets/icon-light.png',
        dark: './assets/icon-dark.png',
        tinted: './assets/icon-tinted.png',
      },
      supportsTablet: true,
    },

    plugins: [
      'expo-router',
      'expo-secure-store',
      ExpoSplashScreen({
        backgroundColor: '#DBE4FF',
        image: './assets/icon-light.png',
        imageWidth: 80,
        dark: {
          backgroundColor: '#0D1633',
          image: './assets/icon-dark.png',
        },
      }),
    ],

    experiments: {
      reactCompiler: true,
      tsconfigPaths: true,
      typedRoutes: true,
    },
  }) satisfies ExpoConfig
