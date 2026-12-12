# Specialty Beverage Concepts

A static site built with Eleventy 3.1.8 and Nunjucks (`.njk`).

## Setup

Use Node.js 26, as specified in [`.nvmrc`](.nvmrc). With [nvm](https://github.com/nvm-sh/nvm) installed, run these commands from the project root.

```sh
nvm install
nvm use
npm ci
```

`npm ci` installs the versions recorded in [`package-lock.json`](package-lock.json).

## Local development

```sh
npm run start
```

The `prestart` script uses `kill-port` to stop any process using port 8080. Then `concurrently` runs the Eleventy development server with `ELEVENTY_ENV=development` and a second command that uses `wait-on` to check when the site responds. Once it does, `open-cli` opens [http://localhost:8080/](http://localhost:8080/) in your default browser.

Press Ctrl+C to stop the development server.

Eleventy watches `src/styles/` and rebuilds the stylesheet when CSS files change.

## Build

```sh
npm run build
```

Eleventy writes the Nunjucks pages to `_site/`, compiles the stylesheet to `_site/styles/app.css`, and copies the local media and scripts. The build does not require WordPress or a database.

## Pages and layout

Add `.njk` pages under `src/pages/` with the markup that belongs inside the page body. Set `title` in the page's front matter to give it a browser tab title. Pages without a title use “Specialty Beverage Concepts.”

[`src/pages/pages.json`](src/pages/pages.json) sets [`base.njk`](src/_includes/base.njk) as the default layout. The layout supplies the HTML document, shared head, stylesheet link, and body wrapper around the rendered page content.

## Styles

Add site-wide CSS to [`src/styles/app.css`](src/styles/app.css), or import other stylesheets from it with `@import`. The base layout loads the compiled stylesheet at `/styles/app.css`.

CSS partial filenames start with an underscore. `app.css` imports the site-wide reset, the migrated WordPress content styles from `src/styles/wordpress/`, and the page layout.

[`postcss.config.mjs`](postcss.config.mjs) enables inline source maps. It runs PostCSS Import, PostCSS Apply, PostCSS Custom Media, PostCSS Nested, Autoprefixer, and cssnano in that order.

For `@apply` with PostCSS 8, define property sets as nested rules such as `:root { --example { color: red; } }` and use them with `@apply --example;`.

## Project layout

- [`src/pages/index.njk`](src/pages/index.njk) is the homepage template. Add Nunjucks pages under `src/pages/`.
- `src/media/` contains the images and brochures used by the migrated pages.
- `src/scripts/pdf-preview.js` is the WordPress file block script for PDF preview compatibility.
- [`eleventy.config.mjs`](eleventy.config.mjs) sets `src/pages/` as the Eleventy input directory and runs PostCSS during builds.
- [`package.json`](package.json) defines the development and build scripts and their dependencies.
- [`.gitignore`](.gitignore) excludes installed dependencies (`node_modules/`) and generated output (`_site/`).
