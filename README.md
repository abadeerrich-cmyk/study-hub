# Finals plan

Static site: HTML, CSS and JavaScript with no build step. It runs on GitHub Pages as it is.

The home page lists every subject as a card. Each subject has its own page with the final exam date, what to study, and the grades.

## Files

```
index.html        home page (all subjects)
se.html           Introduction to Software Engineering (IT240)
db.html           Introduction to Database systems (DS211)
net.html          Computer Networks Technology (IT231)
oop.html          Object Oriented Programming (CS215)
prob.html         Probability and Statistics-2 (ST222)
math.html         Mathematics 3 (MA214)
assets/data.js    all the data
assets/app.js     the code
assets/style.css  the look
.nojekyll         keeps GitHub Pages from running a build
```

## Editing the data

Everything lives in `assets/data.js`.

- Final exam date and time: `exam.date` written as "2027-01-03" (year-month-day), `exam.time` and `exam.end` on a 24-hour clock, like "16:30" and "18:30". `exam.place` is optional. As soon as a date is set, the days-left countdown appears on its own, the home page sorts the subjects by date, and the nearest exam is highlighted.
- Course code and names: `code` is the small chip on the card and page (for example IT240), `en` is the full name, and `short` is the short name used in the subject chips at the bottom of each page.
- Grades: the before-final mark is coursework (out of 30) plus the midterm (out of 20), shown out of `prefinalMax` (50). Write each one as `coursework: { value: "28.9", max: "30" }`; leave `value` empty until you have the mark. `grades.final` is the final exam on its own, out of 50. A coursework entry can carry a `breakdown` with the raw sheet items, shown as small chips under the card.
- Topics: add or remove from `topics`. Add `tag: "focus"` to mark a focus area, and `tag: "reading"` for reading-only material (it is not counted in the percentage).
- Notes: `notes`.
- Anything left empty ("") shows on the page as not set yet.

## Adding a subject

1. Add the subject to `assets/data.js` in the same shape, with its own `id`, for example "os".
2. Copy any subject page, such as `se.html`, and name it after that `id`: `os.html`.
3. In the new file change two things: the body tag data-page attribute becomes "os", and the title becomes the subject name.

## Publishing on GitHub Pages

The repository is https://github.com/abadeerrich-cmyk/study-hub

1. Push every file to the root of the repo: the six subject pages plus index.html, the assets folder, .nojekyll and README.md.
2. In the repo: Settings, then Pages, Source: Deploy from a branch, Branch: main, Folder: / (root), Save.
3. After a minute the site is live at https://abadeerrich-cmyk.github.io/study-hub/

## Note

A public repository means anyone with the link can see the grades. If you would rather not, leave the grades empty, or use a private repository (Pages on a private repo needs a GitHub Pro plan).

Your ticks are saved in the browser on the device you open the site from, and they are shared across all the pages.
