// The waiting list posts to a published RecapCRM form. The token is public by
// design: it can only add a submission.
const FORM_TOKEN = "eEEnJ1AYyK2v9th_txnJaAmPAp5RBoot";
const ENDPOINT = `https://api.recapcrm.com/public/forms/${FORM_TOKEN}/submissions`;

const form = document.getElementById("waitlist");
const email = document.getElementById("email");
const emailError = document.getElementById("email-error");
const status = document.getElementById("form-status");
const button = form.querySelector("button");
const label = button.textContent;
let sending = false;

function say(text, kind = "") {
  status.dataset.kind = kind;
  status.textContent = text;
}

function wrongEmail(text) {
  emailError.textContent = text;
  if (text) {
    email.setAttribute("aria-invalid", "true");
    email.focus();
  } else {
    email.removeAttribute("aria-invalid");
  }
}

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

  // Empty answers are left out: the form accepts only values from its lists.
  const answers = Object.fromEntries(
    [...new FormData(form)].filter(([, value]) => String(value).trim() !== ""),
  );
  answers.email = address;
  Object.assign(answers, window.tokdioSource);

  sending = true;
  button.setAttribute("aria-disabled", "true");
  button.textContent = "Sending…";
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form: answers }),
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 201) {
      document.getElementById("joined-email").textContent = address;
      form.hidden = true;
      const joined = document.getElementById("joined");
      joined.hidden = false;
      joined.focus();
      return;
    }
    if (response.status === 422) {
      const { errors } = await response.json().catch(() => ({}));
      if (errors?.email) {
        wrongEmail("That address was not accepted. Check it and try again.");
        return;
      }
    }
    say(
      response.status === 429
        ? "Too many tries in a short time. Wait a minute, then try again."
        : "That did not go through, and you are not on the list yet. Try again, or write to mission@tokdio.com.",
      "error",
    );
  } catch {
    say(
      "We could not confirm that. Check your connection and try again. Joining twice does no harm.",
      "error",
    );
  } finally {
    sending = false;
    button.removeAttribute("aria-disabled");
    button.textContent = label;
  }
});
