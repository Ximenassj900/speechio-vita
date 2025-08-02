import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.speechiovita.app',
  appName: 'Speechio Vita',
  webDir: 'dist/inmue-pre/browser',
  server: {
    androidScheme: 'https'
  }
};

export default config;