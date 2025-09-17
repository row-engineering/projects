/***********************************
 * WORKING WITH NODE V20.15.1
 *
 *  To use this gulpfile:
 *  1. run `npm install` (1x only, unless package.json has been updated)
 *  2. run `gulp`
 *
 * This gulpfile defines two tasks:
 *
 * `gulp`
 * 1. the contents of some symlinked global styles are copied. this is so we can build everything on the server instead of having to commit final compiled files to git.
 *    - symlinked-styles/_variables.scss --> symlinked-styles/production/_variables.scss
 * 2. lints, autoprefixes and compiles SCSS
 *    - code/____/main.scss --> code/____/style.css
 *    - (all available stylelint rules can be seen here: https://github.com/stylelint/stylelint/tree/master/lib/rules)
 * 3. transpiles and lints JS
 *    - code/____/main.js --> code/____/script.js
 * 4. watch any *.scss & *.js files within the ./code/ and ./utils/ subdirectories for changes
 *    - (except for the compiled files, script(.min).js & style(.min).css)
 *
 * `gulp build`
 * 1. lints, autoprefixes, compiles and minifies SCSS on the server
 *    - code/____/main.scss --> code/____/style.css --> code/____/style.min.css
 * 2. transpiles, lints and minifies JS on the server
 *    - code/____/main.js --> code/____/script.js --> code/____/script.min.js
 *
 * IMPORTANT NOTES
 * `gulp` looks only for files named main.scss and main.js. then it compiles them into style.css and script.js
 *    - This means if you have named your primary SCSS/JS files something different, they won't be compiled
 * `gulp build` is automatically run on every deployment to staging and production
 *
 * TAKEAWAYS
 * always name your primary style/script files main.scss and main.js
 * always run `gulp` while developing
 *
 * Go forth and prosper!
************************************/

const gulp = require('gulp'),
	tap = require('gulp-tap'),                    // transform file object for browserify
	buffer = require('vinyl-buffer'),             // convert to buffered vinyl file object
	browserify = require('browserify'),           // bundle packages for client-side use
	uglify = require('gulp-uglify'),              // minify scripts
	scss = require('gulp-sass')(require('sass')), // compile SCSS files to CSS
	stylelint = require('gulp-stylelint'),        // lint SCSS
	autoprefixer = require('gulp-autoprefixer'),  // auto-prefix CSS
	cleanCSS = require('gulp-clean-css'),         // minify styles
	rename = require('gulp-rename'),              // rename files when saving to build
	fs = require('fs'),                           // access filesystem
	https = require('https'),                     // access https
	path = require('path');                       // path

/*
	Error-Handling
*/
function streamError(error) {
	console.log(error.toString())
	console.log('stack', error.stack)
	this.emit('end')
}

function failOnError(error) {
	console.log(error.toString())
	console.log('stack', error.stack)
	process.exit(1)
}

/*
	Styles
*/
const compileCSS = () => {
	return gulp.src(['@(code|20**|series|pages|creatives)/**/main.scss', '!**/node_modules/**/main.scss'], { since: gulp.lastRun(compileCSS) })
		.pipe(scss())
		.on('error', streamError)
		.pipe(stylelint({ reporters: [{ formatter: 'string', console: true }] }))
		.pipe(autoprefixer())
		.pipe(rename({ basename: 'style' }))
		.pipe(gulp.dest('.'))
}
const minifyCSS = () => {
	return gulp.src(['@(code|20**|series|pages|creatives)/**/style.css', '!**/node_modules/**/style.css'], { since: gulp.lastRun(minifyCSS) })
		.pipe(cleanCSS())
		.on('error', streamError)
		.pipe(rename({ suffix: '.min' }))
		.pipe(gulp.dest('.'))
}

const resolveSymlinks = () => {
	if (!fs.existsSync('symlinked-styles/_variables.scss')) {
		console.log('Symlinked _variables.scss not found — skipping copy.');
		return Promise.resolve();
	}

	return Promise.all([
		new Promise((resolve, reject) => {
			fs.copyFile('symlinked-styles/_variables.scss', 'symlinked-styles/production/_variables.scss', (err) => {
				if (err) return reject(err)
				console.log('SASS variables symlinks resolved successfully')
				resolve()
			})
		}),
		new Promise((resolve, reject) => {
			fs.copyFile('symlinked-styles/_helpers.scss', 'symlinked-styles/production/_helpers.scss', (err) => {
				if (err) return reject(err)
				console.log('SASS helpers symlinks resolved successfully')
				resolve()
			})
		})
	])
}

const fetchFile = (url, outputPath) => {
	return new Promise((resolve, reject) => {
		console.log(`Fetching: ${url}`);
		const file = fs.createWriteStream(outputPath);
		https.get(url, (response) => {
			if (response.statusCode !== 200) {
				return reject(new Error(`Failed to fetch ${url} (Status: ${response.statusCode})`));
			}
			response.pipe(file);
			file.on('finish', () => {
				file.close();
				console.log(`Saved: ${outputPath}`);
				resolve();
			});
		}).on('error', (err) => {
			fs.unlink(outputPath, () => { }); // delete partial file
			reject(err);
		});
	});
};

const syncSharedStyles = async (done) => {
	const deployEnv = process.env.DEPLOY_ENV || 'production';
	const domain = deployEnv === 'staging' ? 'restofworld.xyz' : 'restofworld.org';

	const targetDir = path.resolve('symlinked-styles');
	console.log(`DEPLOY_ENV=${deployEnv}, domain=${domain}`);

	// Ensure directory exists
	if (!fs.existsSync(targetDir)) {
		fs.mkdirSync(targetDir, { recursive: true });
		console.log(`Created: ${targetDir}`);
	} else {
		console.log(`Directory already exists: ${targetDir}`);
	}

	const filesToFetch = [
		{
			url: `https://${domain}/wp-content/themes/orbis/static-assets/scss/global/_variables.scss`,
			dest: path.join(targetDir, '_variables.scss'),
		},
		{
			url: `https://${domain}/wp-content/themes/orbis/static-assets/scss/global/_helpers.scss`,
			dest: path.join(targetDir, '_helpers.scss'),
		},
	];

	try {
		for (const { url, dest } of filesToFetch) {
			// Always try to remove file/symlink, even if it's broken
			try {
				const stats = fs.lstatSync(dest); // throws if nothing exists
				if (stats.isSymbolicLink() || stats.isFile()) {
					fs.unlinkSync(dest);
					console.log(`Removed existing: ${dest}`);
				}
			} catch (err) {
				if (err.code !== 'ENOENT') throw err; // Only ignore "does not exist" errors
			}

			console.log(`Downloading to: ${dest}`);
			await fetchFile(url, dest);
		}

		done();
	} catch (err) {
		console.error('Failed in syncSharedStyles:', err.message);
		done(err);
	}
};


/*
	Scripts
*/
const compileJS = () => {
	return gulp.src(['@(code|20**|series|pages|creatives)/**/main.js', '!**/node_modules/**/main.js'], { since: gulp.lastRun(compileJS) })
		.pipe(tap(file => {
			file.contents = browserify(file.path).transform('eslintify').transform('babelify').bundle()
		}))
		.pipe(buffer())
		.on('error', streamError)
		.pipe(rename({ basename: 'script' }))
		.pipe(gulp.dest('.'))
}
const minifyJS = () => {
	return gulp.src(['@(code|20**|series|pages|creatives)/**/script.js', '!**/node_modules/**/script.js'], { since: gulp.lastRun(minifyJS) })
		.on('error', streamError)
		.pipe(uglify())
		.pipe(rename({ suffix: '.min' }))
		.pipe(gulp.dest(file => { return file.base }))
}

/*
	Watch for Changes
*/
const watch = () => {
	gulp.watch(['(code|20**|series|pages|creatives)/**/main.js', 'shared/**/*.js'], compileJS)
	gulp.watch(['(code|20**|series|pages|creatives)/**/main.scss', 'shared/**/*.scss'], compileCSS)
	gulp.watch('symlinked-styles/*.scss', resolveSymlinks)
}

/***************************** Exported Tasks *****************************/
exports.default = gulp.series(resolveSymlinks, gulp.parallel(compileCSS, compileJS), watch);
exports.build = gulp.series(syncSharedStyles, gulp.parallel(compileCSS, compileJS), gulp.parallel(minifyCSS, minifyJS));
/**************************************************************************/

console.log('Gulp tasks exported:', Object.keys(exports));
