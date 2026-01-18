const i18next = require("i18next");
const Backend = require("i18next-fs-backend");
const middleware = require("i18next-http-middleware");

i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    // fallbackLng: "en", // Default language
    supportedLngs: ["en", "fr"], // Supported languages
    backend: {
      loadPath: "./locales/{{lng}}/translation.json", // Path to translation files
    },
    detection: {
      order: ["querystring", "header"], // Detect language from query or header
      lookupQuerystring: "lang", // Example: ?lang=fr
      lookupHeader: "accept-language",
    },
    interpolation: { escapeValue: false },
  });

module.exports = {i18next, middleware};
