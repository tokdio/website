# Tokdio website

The public landing page for [Tokdio](https://tokdio.github.io/website/).

Tokdio is an AI automation consultancy. It finds the work agents can do, builds the system that does it, and leaves the decisions with people.

## Local preview

Serve the repository root with any static HTTP server, then open `index.html`.

```sh
python3 -m http.server 4173
```

## Home page

`index.html` is written by hand, with `home/home.css` and `home/home.js`. It
reuses `blog/blog.css` for the colours, type and paper band and
`sindri/sindri.css` for the form fields. The page reads in full without scripts.
The enquiry form only writes an email for the visitor to send; the booking
button opens Prakash's Google booking page. Keep the `#mission-brief` id: the
blog and the early access page link to it. Every figure on the page comes from a
published post; a new one needs the same.

## Blog

Posts are Markdown in `blog/src/`. `sh blog/build.sh` renders each one to
`blog/<slug>/index.html` with pandoc and `blog/src/post.template.html`; the
rendered pages are committed, because GitHub Pages serves the repository as is.
A new post also needs its entry added by hand to `blog/index.html`. The blog
pages share `blog/blog.css` and do not load the Tailwind runtime.

## Landing pages

`software-founders/` and `solo-developers/` share `landing/`: the template, the
styles and the build. Add an entry to a page's `page.json`, then run
`node landing/build.mjs`. The rendered pages are committed. The statuses and the
layout threshold are explained at the top of `landing/build.mjs`.

The site is deployed from the `main` branch through GitHub Pages. The intended custom domain is `tokdio.com`; DNS cutover is managed separately from this repository.

<!-- proof: main moved for catch-up -->

<!-- proof: main moved for catch-up 2 -->
