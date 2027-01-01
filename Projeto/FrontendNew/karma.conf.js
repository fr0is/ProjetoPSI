// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

// O plugin do Angular 9 copia o pedido com { ...req }, o que nas versoes atuais do Node perde
// os headers (passaram a ser um getter do prototipo). Aqui voltam a ser uma propriedade do pedido.
function headersMiddleware() {
  return (req, res, next) => {
    Object.defineProperty(req, 'headers', { value: req.headers, enumerable: true, configurable: true, writable: true });
    next();
  };
}

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage-istanbul-reporter'),
      require('@angular-devkit/build-angular/plugins/karma'),
      { 'middleware:headers': ['factory', headersMiddleware] }
    ],
    beforeMiddleware: ['headers'],
    client: {
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    coverageIstanbulReporter: {
      dir: require('path').join(__dirname, './coverage/FrontendNew'),
      reports: ['html', 'lcovonly', 'text-summary'],
      fixWebpackSourcePaths: true
    },
    reporters: ['progress', 'kjhtml'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ['Chrome'],
    customLaunchers: {
      ChromeHeadlessCI: { base: 'ChromeHeadless', flags: ['--no-sandbox'] }
    },
    singleRun: false,
    restartOnFileChange: true
  });
};
