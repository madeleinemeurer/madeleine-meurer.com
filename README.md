# www.madeleine-meurer.com

Personal academic website of Dr. Madeleine Meurer. Plain HTML, CSS and a little JavaScript, hosted for free on GitHub Pages. There is no build step: the files in this repository are exactly what is online.

## How to change something

Ask Claude, for example: "In my website repository madeleinemeurer/madeleine-meurer.com, add my new paper to the Articles page and to the publications slider on the home page, then publish it." Claude edits the files and pushes the change. The live site updates within a minute or two.

You can also edit a file yourself on github.com: open the file, click the pencil icon, change the text and click "Commit changes".

## Where things are

* `index.html`: home page (About)
* `academic-cv.html`, `research-statement.html`, `articles.html`, `dissertation.html`, `teaching-statement.html`, `contact-me.html`, `hamrin-project.html`: the other main pages
* `digital-cultural-artificats-of-entrepr.html` and the three `kopie-von-...` files: the four research pillar pages (the file names are kept from Wix so that old links keep working)
* `blog.html` and `post/`: the News page and the six posts
* `events.html` and `event-details/`: the Events page and one page per event
* `images/`: all photos and logos
* `_files/ugd/`: the PDFs (CV, thesis, two papers), at the same addresses as on Wix
* `assets/css/site.css`: colours, fonts and layout for every page
* `assets/js/site.js`: mobile menu, publication slider, upcoming events and contact form
* `CNAME`: tells GitHub Pages to serve the site at www.madeleine-meurer.com
* `404.html`: the page shown for an address that does not exist

## Good to know

* The header (name, menu, Contact me button) and the footer are repeated in every page. A change to them has to be made in all pages; Claude can do that in one go.
* Publications appear twice: in the slider on the home page and on the Articles page.
* Every event row has a `data-end` date. After that date the event leaves the upcoming list by itself (on the Events page it moves to the past events). A new event needs a row in `index.html` and `events.html` and its own page in `event-details/`.
* To replace the CV, upload the new PDF under the same name (`_files/ugd/f19a25_1672b30c165d48deacfd5ffc98c09a54.pdf`) or change the link on `academic-cv.html`.
* The contact form has no server behind it: Send opens the visitor's email app with the message addressed to meurer@rsm.nl.

## Domain

The domain madeleine-meurer.com is registered at Wix (the domain renews every July; no Wix website plan is needed). Its DNS records point to GitHub Pages:

* A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
* CNAME record for `www`: madeleinemeurer.github.io
