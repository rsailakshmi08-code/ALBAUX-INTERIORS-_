# ALBAUX INTERIORS – Website

Premium website for **ALBAUX INTERIORS**, an interior design & execution studio in Chennai.
Plain HTML, CSS and JavaScript – no build step, no dependencies.

## Project structure

```
albaux-interiors/
├── index.html          # Page markup (all sections)
├── css/style.css       # All styles
├── js/
│   ├── app.js          # Site logic, project galleries, enquiry form, admin page
│   └── data.js         # Projects added through the admin page + admin password hash
├── assets/images/
│   ├── brand/          # Logos and "A Collaborative Journey" collage
│   ├── hero/           # Hero slideshow
│   ├── spaces/         # Spaces section photos
│   └── projects/       # Our Craft project photos
├── .nojekyll
└── .gitignore
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

**GitHub Pages:** push this folder to a repository → *Settings → Pages → Deploy from branch → `main` / root*.
**Netlify / Vercel / cPanel:** upload the folder as it is (publish directory = the project root).

## Contact details (edit in `index.html` and `js/app.js`)

- WhatsApp / phone: +91 81242 20222
- Email: albauxinteriors@gmail.com
- Instagram: @albauxinteriors

## Enquiry form

On submit the visitor is taken to WhatsApp (`wa.me/918124220222`) with the enquiry pre-written, and a copy is emailed
through [FormSubmit](https://formsubmit.co). After the site is live, send one test enquiry and click the activation
link FormSubmit emails to albauxinteriors@gmail.com (check spam). Email copies work only after that.

## Admin – add new projects later

1. Open `your-site/#admin` (or footer → **Admin**). Default password: `Albaux@2026` – change it on that page.
2. In the admin page you can: add / edit / delete projects and photos, change the three numbers on the home page (Projects in design phase, Projects in execution, Production partners), and change the “Designed Around You” photos at the top of the site.
3. Press **Download data.js**, replace `js/data.js` in this repo with the downloaded file, then:
   ```bash
   git add js/data.js
   git commit -m "Add new projects"
   git push
   ```
Changes made in the admin page are stored only in that browser until `data.js` is replaced and pushed.
The admin password is a basic client-side lock, not real security.

## Editing content

- Text, sections, contact details: `index.html`
- Colours and layout: `css/style.css` (CSS variables at the top)
- Service cards, built-in projects (Our Craft / Spaces), form and admin logic: `js/app.js`
- Photos: replace files in `assets/images/` (keep the same file names, or update the paths in `js/app.js`)
