# tokdio website

The public homepage for [tokdio](https://tokdio.github.io/website/).

People accountable. Agents working. Work done.

tokdio sets up AI-run work for a business, staffs it with engineers, and
answers for the result. Software is the first field, because that is where the
record of the work can be shown. tokdio is a service of Truemark Private
Limited, Kathmandu.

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

The site is deployed from the `main` branch through GitHub Pages. The intended custom domain is `tokdio.com`; DNS cutover is managed separately from this repository.
