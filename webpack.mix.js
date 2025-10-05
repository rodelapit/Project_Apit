const mix = require('laravel-mix');

mix.js('resources/js/index.js', 'public/js')
    .react() // Enables React support
    .sass('resources/sass/app.scss', 'public/css')
    .sourceMaps();
