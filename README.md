# Sakshi Sambhavani — Developer Portfolio

## Run locally
1. Extract this folder.
2. Open `index.html` in your browser, or use the VS Code Live Server extension.
3. Edit the content and links as described below.

## Folder structure
- `index.html` — page structure and content
- `css/style.css` — layout, colors, responsive styles and animations
- `js/script.js` — project cards, typing animation, mobile menu and scroll effects
- `images/` — profile photo and project screenshots
- `assets/` — resume PDF

## Personalize before publishing
1. Replace `images/profile-placeholder.svg` with your own portrait. Save it as `images/profile.jpg` and update the image path in `index.html` to `images/profile.jpg`.
2. In `index.html`, replace `your.email@example.com` with your professional email.
3. Replace the GitHub homepage link with your actual GitHub profile URL.
4. In `js/script.js`, add the deployed URLs and repository URLs in each project's `demo` and `github` fields.
5. Add your resume as `assets/resume.pdf`.
6. Confirm education semester, internship/company dates and role details before publishing. The current text includes editable placeholders where dates/details were not confirmed.

## Deploy
You can publish this static portfolio with GitHub Pages or Netlify. Django project demos are deployed separately; put each public deployment URL in the corresponding `demo` field in `js/script.js`.

## Notes
- The contact email link opens the visitor's email app. It does not store form submissions.
- The Google Fonts import requires an internet connection; system fonts will be used if unavailable.
- No backend is required for this portfolio itself.


## Add technology logo images
The Skills section now has one separate card per technology. Add your logo images in `images/skills/` using these exact filenames (PNG or SVG; if using SVG, update the `.png` extension in `index.html`):

- `python.png` — Python
- `django.png` — Django
- `html5.png` — HTML5
- `css3.png` — CSS3
- `javascript.png` — JavaScript
- `react.png` — React.js
- `java.png` — Java
- `mysql.png` — MySQL
- `sqlite.png` — SQLite
- `git.png` — Git
- `github.png` — GitHub
- `vscode.png` — VS Code

Use transparent-background logos where possible. Keep the filenames lowercase exactly as shown. Until you add the files, the browser will show the image alt text in each logo space.
