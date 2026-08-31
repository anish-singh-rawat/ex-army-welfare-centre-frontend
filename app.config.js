export default {
  expo: {
    name: 'Ex Army Welfare Centre',
    slug: 'ex-army-welfare-centre',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#0B5F3B',
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: 'in.eawc.app',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0B5F3B',
      },
      package: 'in.eawc.app',
    },
    scheme: 'eawc',
    extra: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000',
    },
  },
};
