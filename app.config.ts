import type { ConfigContext, ExpoConfig } from 'expo/config'

import { name, version } from './package.json' with { type: 'json' }

export default ({ config }: ConfigContext) =>
  ({
    ...config,
    name,
    slug: name,
    scheme: name,
    version,
    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    updates: {
      fallbackToCacheTimeout: 0,
    },

    android: {
      package: `com.${name}.mobile`,
      predictiveBackGestureEnabled: true,
    },

    ios: {
      bundleIdentifier: `com.${name}.mobile`,
      supportsTablet: true,
    },

    plugins: ['expo-router', 'expo-splash-screen', 'expo-secure-store'],

    experiments: {
      reactCompiler: true,
      tsconfigPaths: true,
      typedRoutes: true,
    },
  }) satisfies ExpoConfig
