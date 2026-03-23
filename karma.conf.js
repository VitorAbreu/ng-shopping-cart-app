// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

const path = require('path');

/**
 * Cobertura quando: `npm run test:coverage`, ou `ng test --configuration=coverage`, ou `--code-coverage`.
 * Com Angular CLI + `codeCoverage: true`, o reporter usado é `coverage-istanbul`
 * (karma-coverage-istanbul-reporter). O pacote `karma-coverage` está no projeto para
 * alinhar à stack comum; o relatório útil aqui é o gerado pelo istanbul (instrumentação do CLI).
 */
function coverageEnabled() {
  const argv = process.argv.join(' ');
  return (
    process.env.npm_lifecycle_event === 'test:coverage' ||
    /--configuration(=|\s)coverage\b/.test(argv) ||
    /--code-coverage\b/.test(argv)
  );
}

module.exports = function (config) {
  const withCoverage = coverageEnabled();

  const plugins = [
    require('karma-jasmine'),
    require('karma-chrome-launcher'),
    require('karma-junit-reporter'),
    require('@angular-devkit/build-angular/plugins/karma'),
  ];
  if (withCoverage) {
    plugins.push(require('karma-coverage-istanbul-reporter'));
  }

  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins,
    client: {
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    junitReporter: {
      useBrowserName: false,
      outputFile: 'test-results.xml'
    },
    ...(withCoverage
      ? {
          coverageIstanbulReporter: {
            dir: path.join(__dirname, 'coverage'),
            reports: ['html', 'lcovonly', 'text-summary'],
            fixWebpackSourcePaths: true
          }
        }
      : {}),
    reporters: withCoverage
      ? ['progress', 'junit', 'coverage-istanbul']
      : ['progress', 'junit'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};
