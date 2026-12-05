# Vineyardboy portfolio (plain HTML, CSS, JavaScript)
No install or build. Open `index.html` in a browser (or use VS Code "Live Server").

## Edit
- Text, services, process, contact details: `index.html` (contact block marked EDIT ME; details are PLACEHOLDERS).
- Colours, glass strength, spacing: top of `style.css` (the variables).
- Projects (title, brand, category, year, description, images): `projects.js`.

## Replace images
Put files in `images/work/<project-slug>/` and list them in `projects.js` as `["file.webp", width, height]` (real pixel size so nothing is cropped). First image is the cover. Portrait: replace `images/portrait.webp`. Add a project by copying one block in `projects.js`.

## GitHub
`git init && git add . && git commit -m "Vineyardboy portfolio"`, create an empty repo on github.com, then `git remote add origin <url> && git branch -M main && git push -u origin main`.

## Deploy
Vercel: Add New > Project > import the repo > Deploy (framework: Other, no build command). Netlify or GitHub Pages also work: just publish the folder.
