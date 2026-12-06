import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.dondedal.forozaragoza',
  appName: 'Foro Zaragoza',
  webDir: 'www',
  backgroundColor: '#f2f5fa',
  android: {
    allowMixedContent: false
  },
  plugins: {
    // Barra de estado con iconos oscuros sobre la cabecera clara de la app
    SystemBars: {
      style: 'LIGHT',
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover'
    }
  }
};

export default config;
