# Rock 'N Reel static site

This folder is ready to publish with GitHub Pages.

## Fastest GitHub Pages setup
1. Create a new GitHub repository.
2. Upload every file and folder from this directory to the repository root.
3. In GitHub: Settings -> Pages.
4. Under "Build and deployment", choose "Deploy from a branch".
5. Select `main` and `/ (root)`, then Save.
6. GitHub will give you a `github.io` URL.

## Custom domain
Once the GitHub Pages URL works, add your custom domain in:
Settings -> Pages -> Custom domain

GitHub will tell you which DNS records to add at your domain registrar.

## Site files

- `index.html`, `about.html`, `garage/index.html`, and `garage/v3-4-photoshoot-build.html` are the main pages.
- `404.html` is the GitHub Pages error page, and `thanks/index.html` is the signup confirmation.
- `launch.css` provides shared styling. `build-photos.css` and `build-photos.js` support the product photography and galleries.
- `launch-nav.js` controls the responsive menu. `integrations.js` handles production analytics and the Kit signup.
- `assets/` contains the site's photography, branding, and artwork. The favicon files and `site.webmanifest` provide browser and webclip icons.
