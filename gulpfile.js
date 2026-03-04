import gulp from "gulp";
import browserSyncPkg from "browser-sync";
import fileInclude from "gulp-file-include";
import { deleteAsync } from "del";
import dartSass from "sass";
import gulpSass from "gulp-sass";
import sourcemaps from "gulp-sourcemaps";

const browserSync = browserSyncPkg.create();
const sass = gulpSass(dartSass);

// Clean dist folder
export function clean() {
  return deleteAsync(["dist"]);
}

// Build HTML
export function html() {
  return gulp.src(["src/**/*.html", "!src/partials/**"])
    .pipe(fileInclude({ prefix: "@@", basepath: "src" }))
    .pipe(gulp.dest("dist"))
    .pipe(browserSync.stream());
}

// Compile SCSS → dist/assets/css
export function styles() {
  return gulp.src("src/assets/scss/**/*.scss")
    .pipe(sourcemaps.init())
    .pipe(sass({ outputStyle: "expanded" }).on("error", sass.logError))
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest("dist/assets/css"))
    .pipe(browserSync.stream());
}

// Copy plain CSS files
export function css() {
  return gulp.src([
    "src/assets/css/**/*.css",
    "node_modules/bootstrap/dist/css/bootstrap.min.css"
  ], { allowEmpty: true })
    .pipe(gulp.dest("dist/assets/css"))
    .pipe(browserSync.stream());
}

// Copy JS files
export function scripts() {
  return gulp.src([
    "src/assets/js/**/*.js",
    "node_modules/jquery/dist/jquery.min.js",
    "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
  ], { allowEmpty: true })
    .pipe(gulp.dest("dist/assets/js"))
    .pipe(browserSync.stream());
}

// Copy images
export function images() {
  return gulp.src("src/assets/images/**/*", { allowEmpty: true })
    .pipe(gulp.dest("dist/assets/images"))
    .pipe(browserSync.stream());
}

// Copy fonts
export function fonts() {
  return gulp.src("src/assets/fonts/**/*", { allowEmpty: true })
    .pipe(gulp.dest("dist/assets/fonts"))
    .pipe(browserSync.stream());
}

// ✅ Group all assets into one task
export const assets = gulp.parallel(css, scripts, images, fonts);

// Serve with live reload
export function serve(done) {
  browserSync.init({
    server: { baseDir: "dist" },
    open: true,
    index: "index.html"
  });

  gulp.watch(["src/**/*.html", "!src/partials/**"], html);
  gulp.watch("src/partials/**/*.html", html);
  gulp.watch("src/assets/scss/**/*.scss", styles);
  gulp.watch("src/assets/css/**/*.css", assets);
  // gulp.watch("src/assets/js/**/*.js", assets);
  gulp.watch("src/assets/images/**/*", assets);
  gulp.watch("src/assets/fonts/**/*", assets);

  done();
}

// Default task
export const dev = gulp.series(
  clean,
  gulp.parallel(html, styles, assets),
  serve
);

export default dev;
