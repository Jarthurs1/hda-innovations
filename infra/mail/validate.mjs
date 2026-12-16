export const INTERESTS = [
  "Software Development",
  "Cloud Solutions",
  "AI & Automation",
  "Technology Consulting",
  "Other",
];

const EMAIL = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

export function validateInquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, honeypot: false, errors: ["The inquiry could not be read."] };
  }

  if (typeof input.website === "string" && input.website.trim() !== "") {
    return { ok: false, honeypot: true, errors: ["The inquiry could not be sent."] };
  }

  const name = clean(input.name, 100);
  const email = clean(input.email, 254).toLowerCase();
  const company = clean(input.company, 120);
  const interest = typeof input.interest === "string" ? input.interest.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const errors = [];

  if (!name) errors.push("Enter your name.");
  if (!email || !EMAIL.test(email)) errors.push("Enter a valid email address.");
  if (!INTERESTS.includes(interest)) errors.push("Choose an area of interest.");
  if (message.length < 10) errors.push("Enter a message of at least 10 characters.");
  if (message.length > 4000) errors.push("The message is too long.");
  if (hasHeaderBreak(name) || hasHeaderBreak(email) || hasHeaderBreak(company)) {
    errors.push("Remove line breaks from the name, email, and company.");
  }

  return {
    ok: errors.length === 0,
    honeypot: false,
    errors,
    value: { name, email, company, interest, message },
  };
}

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function hasHeaderBreak(value) {
  return /[\r\n]/.test(value);
}
