'use strict';

let gulp = require('gulp');
let sourcemaps = require('gulp-sourcemaps');
let uglify = require('gulp-uglify');
let rename = require('gulp-rename');
let concat = require('gulp-concat');
let wrap = require('gulp-wrap');
let mergeStream = require('merge-stream');
let cleanCSS = require('gulp-clean-css');
let browserSync = require('browser-sync').create();


function bundle_src_js() {
    const cssStream = processCSS();
    const jsStream = gulp.src([
        'js/src/lib/dom-to-image.js',
        'js/src/safeStorage.js',
        'js/src/localDB.js',
        'js/src/api.js',
        'js/src/websocket.js',
        'js/src/constants.js',
        'js/src/techData.js',
        'js/src/handlers.js',
        'js/src/widget.js',
        'js/src/main.js',
        'js/src/selections.js',
        'js/src/storage.js',
        'js/src/screenshotEditor.js',
        'js/src/fileuploader.js',
        'js/src/loaders/SpotFixTemplatesLoader.js',
        'js/src/loaders/SpotFixSVGLoader.js',
        'js/src/loaders/SpotFixSourcesLoader.js',
        'js/src/loaders/SpotFixLoaderEvent.js',
        'js/src/iframe/DescriptionEditorIframe.js',
        'js/src/iframe/MessageEditorIframe.js',
    ]);

    return mergeStream(cssStream, jsStream)
        .pipe(concat('doboard-widget-bundle.js'))
        .pipe(gulp.dest('dist/'))
        .pipe(browserSync.stream());
}

function minify_js() {
    return gulp.src('dist/doboard-widget-bundle.js')
        .pipe(sourcemaps.init())
        .pipe(uglify())
        .pipe(rename({suffix: '.min'}))
        .pipe(sourcemaps.write('.', {addComment: true}))
        .pipe(gulp.dest('dist/'))
        .pipe(browserSync.stream());
}

function processCSS() {
    return gulp.src(['styles/spotfix-fonts.css', 'styles/doboard-widget.css'])
        .pipe(concat('spotfix.css'))
        .pipe(cleanCSS())
        .pipe(wrap('let spotFixCSS = `<%= contents %>`;'))
        .pipe(concat('css-as-js.js'))
        .pipe(gulp.dest('temp/'))
        .on('end', async () => {
            const {deleteSync} = await import('del');
            deleteSync('temp');
        });
}

gulp.task('compress-js', gulp.series(bundle_src_js, minify_js));

gulp.task('serve', function() {
    browserSync.init({
        server: './',
        open: false,
    });


    gulp.watch(['js/src/**/*.js', 'styles/**/*.css'], gulp.series('compress-js'));


    gulp.watch('*.html').on('change', browserSync.reload);
});

gulp.task('default', gulp.series('compress-js', 'serve'));
