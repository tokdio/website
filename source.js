// Remembers, for this visit only, which site sent the visitor, so a sign-up
// can be credited to it. Nothing is sent from here; our own counter gets the
// name of that site with the steps on the Kata page.
(() => {
  const KEY = "tokdio-source";
  const host = (name) => name.toLowerCase().replace(/^www\./, "");
  const here = host(location.hostname);
  const read = () => {
    try {
      return sessionStorage.getItem(KEY) || "";
    } catch {
      return "";
    }
  };
  const params = new URLSearchParams(location.search);
  // Product Hunt marks its own links this way, also when the browser hides the referrer.
  const named = host(params.get("from") || (params.get("utm_source") === "producthunt" ? "producthunt.com" : ""));
  let referrer;
  try {
    referrer = new URL(document.referrer);
  } catch {
    referrer = null;
  }
  const outside = referrer && host(referrer.hostname) !== here ? host(referrer.hostname) : "";
  const arrived = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(named) ? named : outside;
  if (arrived && !read()) {
    try {
      sessionStorage.setItem(KEY, arrived.slice(0, 100));
    } catch {
      // Private modes may refuse storage; this page still knows the source.
    }
  }
  const inside = referrer && !outside ? referrer.pathname : "";
  const page = params.get("page") || inside || location.pathname;
  window.tokdioSource = {
    source_site: read() || arrived || here,
    source_page: (page.startsWith("/") ? page : location.pathname).slice(0, 200),
  };
})();
