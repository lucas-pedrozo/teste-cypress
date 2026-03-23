import { defineConfig } from "cypress";

export default defineConfig({
  screenshotsFolder: "../Testes/screenshots",
  videosFolder: "../Testes/videos",
  downloadsFolder: "../Testes/downloads",
  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "../Testes/e2e/**/*.cy.{js,jsx,ts,tsx}",
    supportFile: false,
  },
});
