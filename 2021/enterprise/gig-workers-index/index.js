const fsExtra   = require('fs-extra');

// Metalsmith
var Metalsmith  = require('metalsmith');
var pug         = require('metalsmith-pug');
var ignore      = require('metalsmith-ignore');
var stylus      = require('metalsmith-stylus');
var serve       = require('metalsmith-serve');
var browserSync = require('metalsmith-browser-sync');
var browserify  = require('metalsmith-browserify');
var babel       = require('metalsmith-babel');

// Empty contents of build
fsExtra.emptyDirSync(__dirname + '/build')

// Babel options
var babelOptions = {
  presets: [["@babel/preset-env", { "targets": "defaults" }]]
};

// Metalsmith stuff
Metalsmith(__dirname)
  .metadata({
    title: "Gig worker Index — Rest of World",
    description: "The gig worker index for Rest of World",
    generator: "Metalsmith",
    url: "http://www.metalsmith.io/"
  })
  .source('./src')
  .destination('./build')
  .clean(true)
  .use(ignore([
    'includes/*',
    'css/import/*'
  ]))
  .use(pug({useMetadata: true}))
  .use(stylus({
    master: 'site.styl',
    output: 'site.css',
    outputDir: '.'
  }))
  .use(browserSync({
    server: 'build',
    files: ['src/**/*']
  }))
  .use(browserify({
    'entries': [
      'js/app.js',
      'js/emotions.js',
      'js/finance.js'
    ],
    "browserifyOptions": {
      "debug": true
    },
    "suppressNotFoundError": true
  }))
  .use(serve())
  .use(babel(babelOptions))
  .build(function(err, files) {
    if (err) { throw err; }
  });
