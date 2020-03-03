/***********************************
 * To use this gulpfile:
 *  1. run `npm install` (1x only, unless package.json has been updated)
 *  2. run `gulp`
 *
 * This gulpfile will:
 * 1. lint, autoprefix, compile, and minify SCSS
 *    - code/____/main.scss --> code/____/style.css --> code/____/style.min.css
 *    - (all available stylelint rules can be seen here: https://github.com/stylelint/stylelint/tree/master/lib/rules)
 * 2. transpile, lint and minify JS
 *    - code/____/main.js --> code/____/script.js --> code/____/script.min.js
 * 3. watch any *.scss & *.js files within the ./code/ and ./utils/ subdirectories for changes
 *    - (except for the compiled files, script(.min).js & style(.min).css)
************************************/

const gulp = require('gulp'),
  browserify = require('browserify'),             // bundle packages for client-side use
  stream = require('vinyl-source-stream'),        // convert to vinyl-backed stream
  buffer = require('vinyl-buffer'),               // convert to buffered vinyl file object
  es = require('event-stream'),                   // merge event streams from compiling multiple JS scripts
  glob = require('glob'),                         // enable glob use for JS entrypoints
  uglify = require('gulp-uglify'),                // minify scripts
  stylelint = require('gulp-stylelint'),          // lint SCSS
  scss = require('gulp-sass'),                    // compile SCSS files to CSS
  autoprefixer = require('gulp-autoprefixer'),    // auto-prefix CSS
  cleanCSS = require('gulp-clean-css'),           // minify styles
  rename = require('gulp-rename');                // rename files when saving to build


/*
  Error-Handling
*/
function streamError(error) {
  console.log(error.toString())
  this.emit('end')
}

/*
  Styles
*/
const compileCSS = () => {
  return gulp.src('code/*/main.scss')
    .pipe(scss())
    .on('error', streamError)
    .pipe(stylelint({ reporters: [{formatter: 'string', console: true }] }))
    .pipe(autoprefixer())
    .pipe(rename({ basename: 'style' }))
    .pipe(gulp.dest('code'))
    .pipe(cleanCSS())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('code'))
}

/*
  Scripts
*/
const compileJS = (done) => {
  glob('code/*/main.js', (err, entries) => {
    if (err) done(err)

    const streams = entries.map((entry) => {
      return browserify({ entries: [entry] })
        .transform('eslintify')
        .transform('babelify')
        .bundle()
        .on('error', streamError)
        .pipe(stream(entry))
        .pipe(rename({ basename: 'script' }))
        .pipe(gulp.dest('.'))
        .pipe(buffer())
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('.'))
      })
    return es.merge(streams).on('end', done)
  })
}

/*
  Watch for Changes
*/
const watch = () => {
  gulp.watch(['code/*/*.js', 'shared/**/*.js', '!code/*/script.js', '!code/*/script.min.js'], compileJS)
  gulp.watch(['code/*/*.scss', 'shared/**/*.scss', '!code/*/style.css', '!code/*/style.min.css'], compileCSS)
}

/***************************** Exported Tasks *****************************/
exports.default = gulp.series(gulp.parallel(compileCSS, compileJS), watch);
/**************************************************************************/
