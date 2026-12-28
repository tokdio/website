# Tokdio website

The public landing page for [Tokdio](https://tokdio.github.io/website/).

Tokdio is an AI automation consultancy. It finds the work agents can do, builds the system that does it, and leaves the decisions with people.

## Local preview

Serve the repository root with any static HTTP server, then open `index.html`.

```sh
python3 -m http.server 4173
```

## Build

The rendered pages are committed, because GitHub Pages serves the repository as
is. After any change to a post, a landing page, a story or the shared parts, run:

```sh
node site/build.mjs           # posts (needs pandoc), landing pages, shared parts
node site/build.mjs --check   # fails if a page's header, footer or story is stale
```

The header and footer of every page come from `site/build.mjs`: the links, their
order, the button and the mark on the current page. Do not edit them in a page;
what stands between the `site:header` and `site:footer` marks is replaced. A new
page needs the same two pairs of marks and `blog/blog.css`. `loading/` is a
preview, not a page of the site, and is left out. So is `kata/launch/`, which only
passes visitors on to Product Hunt.

The banner on the Kata page comes from `kata/banner.json`: each message shows until
its time, then the next one, and after the last one there is no banner. After an
edit run the build. If the Product Hunt launch moves, move the times too.

The header button is "Book a readiness audit" on every page. Early access is one
of the links, and "Get early access" is the button inside the product pages.

## Home page

`index.html` is written by hand, with `home/home.css` and `home/home.js`. It
reuses `blog/blog.css` for the colours, type and paper band and
`sindri/sindri.css` for the form fields. The page reads in full without scripts.
The enquiry form uses `sindri/waitlist.js`, the same script as the waiting list,
and posts to "Tokdio readiness audit enquiry" (form 6) in RecapCRM's Tokdio
account. `home/enquiry-form.json` is its definition and `TOKENS.brief` its public
token. The tick box values must match the options in that file exactly, or
RecapCRM refuses the enquiry. The booking button opens the 45-minute
consultation in RecapCRM's Tokdio workspace, and the link beside it the 30-minute
intro call. Keep the `#mission-brief` id: every
page's header and footer link to it. Every figure on the page comes from a
published post; a new one needs the same.

## Blog

Posts are Markdown in `blog/src/`, rendered to `blog/<slug>/index.html` with
pandoc and `blog/src/post.template.html`.
A new post also needs its entry added by hand to `blog/index.html`. The blog
pages share `blog/blog.css` and do not load the Tailwind runtime.

## Landing pages

`software-founders/` and `solo-developers/` share `landing/`: the template, the
styles and the build. Add an entry to a page's `page.json`, then build. The
statuses and the layout threshold are explained at the top of `landing/build.mjs`.

The moving drawings are stories in `landing/stories.mjs`: three beats each, with
one line of text per beat in `page.json`. They play once when seen. Without
scripts, or with reduced motion, the three beats stand as stills.

## Early access

One story plays at a time, once, while it is in view; out of view it waits. When
it is over, one thing in it still moves (`ambient`) until the button stops it.
Beat lengths are in `LENGTHS`. `cup` in a landing page's data puts a steaming cup
and that line beside its closing form.
`count` makes a problem's large figure count up or down when its story ends.
`asked` shows the opening's last message above the closing headline, which then
arrives as the reply.

`sindri/index.html` is written by hand, except its header, footer and story. Its
form is also the one on the landing pages; `sindri/waitlist.js` needs its ids.
Every figure comes from a published post.

The site is deployed from the `main` branch through GitHub Pages. The intended custom domain is `tokdio.com`; DNS cutover is managed separately from this repository.

<!-- proof: main moved for catch-up -->

<!-- proof: main moved for catch-up 2 -->

## Feedback

Feedback on the website is welcome as an issue in this repository.
