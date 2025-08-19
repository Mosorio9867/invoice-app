const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');
const path = require('path');
const { pathToFileURL } = require('url');

const entryPath = path.resolve(__dirname, 'src/main.ts');
console.log('Federation Entry File:', entryPath); // ✅ Verifica que sea absoluto

module.exports = withNativeFederation({
  name: 'fuse',

  exposes: {
    './Component': './src/app/app.component.ts',  
  },

  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto',
    }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
  ],

  entryFile: pathToFileURL(entryPath).href, // ✅ Fuera de "features"

  features: {
    ignoreUnusedDeps: true,
  },
});