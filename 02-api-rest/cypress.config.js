const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://api.demoblaze.com',
    defaultCommandTimeout: 12000,
    video: false,
    setupNodeEvents(on, config) {
      return config
    },
  },
})
