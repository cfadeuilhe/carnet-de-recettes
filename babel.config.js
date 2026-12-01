module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Permet d'importer les fichiers .sql générés par drizzle-kit
    plugins: [['inline-import', { extensions: ['.sql'] }]],
  };
};
