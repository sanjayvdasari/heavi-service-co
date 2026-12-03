# Heavi Service Co. — landing page

The website at https://heaviserviceco.com. Plain HTML/CSS/JS, no build step.

- `index.html` — the page
- `assets/site.css` — all styling (colors live at the top under `:root`)
- `assets/site.js` — shirt flipping, scroll fade-ins, and the sign-up form (set `FORM_ENDPOINT` to collect emails)
- `assets/img/` — product photos
- `CNAME` — tells GitHub Pages which domain this site answers to

## Preview locally
```
python3 -m http.server 8000
```
then open http://localhost:8000

## Publish a change
Commit and push to `main`. GitHub Pages redeploys in about a minute.
