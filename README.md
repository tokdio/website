# Tokdio website

The public landing page for [Tokdio](https://tokdio.github.io/website/).

Tokdio turns business outcomes into shipped, sold, and supported software while people retain authority over direction, budgets, approvals, and evidence.

## Local preview

Serve the repository root with any static HTTP server, then open `index.html`.

```sh
python3 -m http.server 4173
```

## Blog

Posts are Markdown in `blog/src/`. `sh blog/build.sh` renders each one to
`blog/<slug>/index.html` with pandoc and `blog/src/post.template.html`; the
rendered pages are committed, because GitHub Pages serves the repository as is.
A new post also needs its entry added by hand to `blog/index.html`. The blog
pages share `blog/blog.css` and do not load the Tailwind runtime.

## Founders' page

`software-founders/` is built from `concerns.json`: add an entry, then run
`node software-founders/build.mjs`. The rendered page is committed. Text outside
the entries lives in `index.template.html`; the statuses and the layout threshold
are explained at the top of `build.mjs`.

The site is deployed from the `main` branch through GitHub Pages. The intended custom domain is `tokdio.com`; DNS cutover is managed separately from this repository.

<!-- proof: main moved for catch-up -->

<!-- proof: main moved for catch-up 2 -->
