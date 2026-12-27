// The waiting list. Kata itself keeps it, and first sends a link to confirm.
(() => {
  const KATA = "https://kata.tokdio.com";
  const ASKED = "kata-waiting-list";
  const INVITED = "kata-invited-by";
  const byId = (id) => document.getElementById(id);

  const form = byId("waitlist");
  const email = byId("email");
  const emailError = byId("email-error");
  const status = byId("form-status");
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;
  let sending = false;

  // A friend's invitation holds for the whole visit, also after a look at other pages.
  // The newest one wins. A browser that refuses storage still knows this page's own.
  const invitation = () => {
    const arrived = (new URLSearchParams(location.search).get("via") ?? "").slice(0, 100);
    try {
      if (arrived) sessionStorage.setItem(INVITED, arrived);
      return arrived || sessionStorage.getItem(INVITED) || "";
    } catch {
      return arrived;
    }
  };
  const via = invitation();

  // Some browsers refuse storage: the page then forgets, and still works
  const remembered = () => {
    try {
      return localStorage.getItem(ASKED);
    } catch {
      return null;
    }
  };
  const remember = () => {
    try {
      localStorage.setItem(ASKED, "yes");
    } catch {}
  };

  const say = (text) => {
    status.dataset.kind = text ? "error" : "";
    status.textContent = text;
  };

  const wrongEmail = (text) => {
    emailError.textContent = text;
    if (!text) return email.removeAttribute("aria-invalid");
    email.setAttribute("aria-invalid", "true");
    email.focus();
  };

  if (via) byId("invited").hidden = false;

  if (remembered()) {
    byId("joined-title").textContent = "You have asked for a place";
    const page = Object.assign(document.createElement("a"), { href: `${KATA}/waiting`, textContent: "Open your page" });
    byId("joined-text").replaceChildren(page, " to confirm it, to invite friends or to leave.");
    const again = Object.assign(document.createElement("button"), { type: "button", className: "again", textContent: "Use another address" });
    again.addEventListener("click", () => {
      byId("joined").hidden = true;
      form.hidden = false;
      email.focus();
    });
    byId("joined-more").replaceChildren(again);
    form.hidden = true;
    byId("joined").hidden = false;
  }

  const joined = (address) => {
    window.umami?.track("enquiry_sent");
    window.umami?.track("kata_list_asked", { source: window.tokdioSource?.source_site });
    remember();
    byId("joined-title").textContent = "One more step";
    const strong = Object.assign(document.createElement("strong"), { textContent: address });
    byId("joined-text").replaceChildren("We sent a link to ", strong, ". Open it to confirm your place.");
    const link = Object.assign(document.createElement("a"), { href: `${KATA}/waiting`, textContent: "ask for the link again" });
    byId("joined-more").replaceChildren("Nothing there after a few minutes? Look in your spam folder, or ", link, ".");
    byId("invited").hidden = true;
    form.hidden = true;
    byId("joined").hidden = false;
    byId("joined").focus();
  };

  email.addEventListener("input", () => {
    if (emailError.textContent) wrongEmail("");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    say("");
    wrongEmail("");
    const address = email.value.trim();
    if (!address) return wrongEmail("Enter your email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      return wrongEmail("Check the address. It should look like name@company.com.");
    }

    sending = true;
    button.setAttribute("aria-disabled", "true");
    button.textContent = "Sending…";
    try {
      const answers = { ...Object.fromEntries(new FormData(form)), ...window.tokdioSource, email: address, via };
      const response = await fetch(`${KATA}/api/waiting-list`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 202) return joined(address);
      if (response.status === 422) {
        return wrongEmail("That address was not accepted. Check it and try again.");
      }
      say(
        response.status === 429
          ? "Too many tries from your network. Wait an hour, then try again."
          : "That did not go through, and we have not kept your address. Try again later, or write to hello@tokdio.com.",
      );
    } catch {
      say("We could not confirm that. Check your connection and try again. Sending it twice does no harm.");
    } finally {
      sending = false;
      button.removeAttribute("aria-disabled");
      button.textContent = label;
    }
  });
})();
