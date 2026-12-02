# LearnCode Hub

A free website for learning to code. It teaches the basics of Python, C, C++, JavaScript and Java, then links to the best free courses from many creators.

It is a plain static site (HTML, CSS, JavaScript), so it needs no build step and runs on GitHub Pages.

## Files

- `index.html`: the page layout
- `styles.css`: the design (supports light and dark mode)
- `data.js`: **the course list and code basics. Edit this file to add courses.**
- `app.js`: tabs, search and filters
- `python/`, `c/`, `cpp/`, `javascript/`, `java/`: one guide page per language, made for search engines
- `build-pages.ps1`: rebuilds those guide pages and `sitemap.xml` from `data.js`

## Add a course

Open `data.js` and copy one course block:

```js
{ title: "Course name", creator: "Who made it", lang: "Python", level: "Beginner", format: "Video",
  desc: "One sentence about it.", url: "https://..." },
```

Then rebuild the language guide pages so they include it:

```powershell
powershell -ExecutionPolicy Bypass -File build-pages.ps1
```

## Run it on your computer

Double-click `index.html` to open it in your browser.

## Publish on GitHub Pages

1. Create a new public repository on GitHub.
2. Upload all the files in this folder.
3. Go to **Settings → Pages**, set the source to **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute or two, the site appears at `https://<your-username>.github.io/<repo-name>/`.
