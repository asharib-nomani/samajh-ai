// Contact form: client-side validation, then submission to Netlify Forms.

const form = document.getElementById("contact-form");
const success = document.getElementById("form-success");
const status = document.getElementById("form-status");

const rules = {
  name: (v) => (v.trim().length < 2 ? "Please enter your name." : ""),
  email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : ""),
  message: (v) => (v.trim().length < 10 ? "Please write at least 10 characters." : ""),
};

function check(field) {
  const message = rules[field.name](field.value);
  const error = document.getElementById(`${field.id}-err`);
  field.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
  error.hidden = !message;
  return !message;
}

const fields = Object.keys(rules).map((name) => form.elements[name]);

// Validate a field once the user leaves it, then live as they fix it.
for (const field of fields) {
  field.addEventListener("blur", () => field.value && check(field));
  field.addEventListener("input", () => field.getAttribute("aria-invalid") === "true" && check(field));
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const results = fields.map(check);
  const firstBad = fields[results.indexOf(false)];
  if (firstBad) {
    firstBad.focus();
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  status.hidden = true;

  // Local preview has no form backend, so show success without sending.
  const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);
  try {
    if (!isLocal) {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    }
    form.hidden = true;
    success.hidden = false;
    success.focus();
  } catch {
    status.textContent = "Sorry, your message could not be sent. Please try again in a moment.";
    status.hidden = false;
    button.disabled = false;
  }
});
