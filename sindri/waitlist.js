// The waiting list and the home page's enquiry each post to a published RecapCRM
// form. The tokens are public by design: they can only add a submission.
const TOKENS = {
  waitlist: "eEEnJ1AYyK2v9th_txnJaAmPAp5RBoot",
  brief: "0JhZJbzZb75Eoq1Em0F0QXmUmnuNz-6z",
};

const form = document.querySelector("#waitlist, #brief");
const token = TOKENS[form.id];
const email = document.getElementById("email");
const emailError = document.getElementById("email-error");
const status = document.getElementById("form-status");
const button = form.querySelector('button[type="submit"]');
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
  // A group of tick boxes becomes a list.
  const answers = {};
  for (const [name, value] of new FormData(form)) {
    if (String(value).trim() === "") continue;
    if (form.elements[name] instanceof RadioNodeList) (answers[name] ??= []).push(value);
    else answers[name] = value;
  }
  answers.email = address;
  Object.assign(answers, window.tokdioSource);

  if (!token) {
    return say("This form is not connected yet. Please write to hello@tokdio.com instead.", "error");
  }

  sending = true;
  button.setAttribute("aria-disabled", "true");
  button.textContent = "Sending…";
  try {
    const response = await fetch(`https://api.recapcrm.com/public/forms/${token}/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form: answers }),
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 201) {
      window.umami?.track("enquiry_sent");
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
        : "That did not go through, and we have not received it. Try again, or write to hello@tokdio.com.",
      "error",
    );
  } catch {
    say(
      "We could not confirm that. Check your connection and try again. Sending it twice does no harm.",
      "error",
    );
  } finally {
    sending = false;
    button.removeAttribute("aria-disabled");
    button.textContent = label;
  }
});
