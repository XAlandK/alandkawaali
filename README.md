# alandkawaali

Portfolio site for Aland Kawa Ali: Qurany Piroz (with Dengejin), Pirsa, CêIT (with Hesan and the Roadmap), Successful Scientists, Sardam Exam Studio, Rêzimanî Kurdî, Gospel of Barnabas, Zewyar, Zriwe, Arsman,
Naser Subhani, the Fuel Cost Calculator, Rêga and Pexşyar.

Plain HTML, CSS and a little JavaScript, no build step. Central Kurdish is the default language; each page
links to its Arabic and English versions.

```
index.html     the home page in Central Kurdish, right-to-left (served at /)
ar.html        the home page in Arabic, right-to-left (served at /ar)
en.html        the home page in English (served at /en)
fuel.html      the fuel cost calculator in Central Kurdish (served at /fuel)
fuel-ar.html   the fuel cost calculator in Arabic (served at /fuel-ar)
fuel-en.html   the fuel cost calculator in English (served at /fuel-en)
fuel.js        the calculator and its route map, shared by the three calculator pages
scientists.html «زانا سەرکەوتووەکان», successful scientists in Kurdish, English and Arabic in one file (served at
               /scientists; ?lang=ckb|en|ar picks the language). Made outside this repository: copy in the
               --site=alandkawaali build, do not edit it here
sardam/        Sardam Exam Studio, the exam-paper editor for Sardam Institute lecturers (served at /sardam;
               ?lang=ckb|ar|en picks the language). Built in the SardamExamStudio repository with
               `npm run build:alandkawaali`, which writes this folder: do not edit it here
tv/            Pexşyar for the browser of a Samsung, LG or other television (served at /tv). Made by
               `python3 tool/tv.py` in the app's own repository: do not edit it here
theme.js       the Dark/Light button in the header, shared by every page
more.js        the smooth More/Less animation on the home pages
styles.css     all styles: one column on phones and tablets, two columns from 960px wide;
               light and dark follow the system setting until the visitor picks one with the button
favicon.svg    the tab icon
images/        app icons, the Kurdistan flag and the portrait photo
vercel.json    clean URLs, image caching, and redirects from the old Kurdish addresses (/ku, /fuel-ku)
```

## The route map

The calculator's map uses [Leaflet](https://leafletjs.com) 1.9.4 from unpkg, map tiles from
[OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/) (shown in grey by `styles.css`), and
driving distances from the public [OSRM](https://project-osrm.org) demo server, falling back to the FOSSGIS
server behind openstreetmap.org. None of them need an API key. They are free services meant for light use, so if the site gets heavy traffic
the router may need to be swapped for a paid one. If the map can't load, the distance can still be typed in.

## Preview locally

```bash
python3 -m http.server 4178
```

Then open http://localhost:4178.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other** and leave the build command and output directory empty.
4. Name the project `alandkawaali` so it is served at **https://alandkawaali.vercel.app**.

`aland.vercel.app` is already used by another Vercel project, so it can't be claimed. A custom domain can be
added later under the project's **Settings → Domains**.

## Adding a project

Copy one `<article class="project">` block in `index.html`, change its `id` and its Kurdish text and links
(Kurdish digits, e.g. ٢٠٢٦), and add a square icon to `images/`. Then do the same in `ar.html` with the Arabic
text (also Eastern Arabic digits) and in `en.html` with the English text, keeping the same `id`.

A program that belongs to another project gets no card of its own. It goes inside that project's card, in a
`<section class="parts">` after the More/Less list, as Hesan and the Roadmap do in `ceit` and Dengejin in
`qurany-piroz`.
