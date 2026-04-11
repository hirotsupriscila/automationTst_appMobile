const {
  setHeadlessWhen,
  setCommonPlugins
} = require('@codeceptjs/configure');
// const { saveScreenshot } = require('webdriverio/build/commands/browser');
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
setHeadlessWhen(process.env.HEADLESS);


// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();


/** @type {CodeceptJS.MainConfig} */
exports.config = {
  name: 'automationTst_appMobile',
//  tests: './*_test.js',
  output: './output',
  helpers: {
    Appium: {
      host: '127.0.0.1',
      port: 4723,
      path: '/wd/hub',
      platform: process.env.PLATFORM || 'Android',
      app: process.env.APP || '/Users/priscilahirotsu/pessoal/estudo/projetos/qaFood/qaZandoapp.apk',
      desiredCapabilities: {
        deviceName: process.env.DEVICE || 'emulator-5554',
        platformVersion: process.env.VERSION || '13.0',
        appPackage: (process.env.PLATFORM || 'Android') == "Android" ? (process.env.PACKAGE || 'com.qazandoapp') : "",
        appActivity: (process.env.PLATFORM || 'Android') == "Android" ? (process.env.ACTIVITY || 'MainActivity') : "",
        automationName: process.env.AUTOMATIONNAME || 'UiAutomator2'
      }
    }
  },
  include: {
    I: './steps_file.js',
    login_page: './pages/login_page.js',
    home_page: './pages/home_page.js',
    generic_page: './pages/generic_page.js'
  },
  mocha: {},
  //bootstrap: './server/server.js',
  //teardown: './server/server.js',  
  hooks: [],
  gherkin: {
    features: './features/*.feature',
    steps: ['./step_definitions/steps.js']
  },
  plugins: {
    screenshotOnFail: {
      enabled: true
    },
    retryFailedStep: {
      enabled: true
    },
    htmlReporter: {
      enabled: true
    },
    eachElement: {
      enabled: true
    },
    pauseOnFail: {}
  },
  stepTimeout: 0,
  stepTimeoutOverride: [{
      pattern: 'wait.*',
      timeout: 0
    },
    {
      pattern: 'amOnPage',
      timeout: 0
    }
  ]
}