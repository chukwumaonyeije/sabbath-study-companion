import "server-only";

type MaybeEmail = string | null | undefined;

function normalizeEmail(email: MaybeEmail) {
  return email?.trim().toLowerCase() ?? "";
}

function parseEmailList(value: string | undefined) {
  return (value ?? "")
    .split(",")
    .map((email) => normalizeEmail(email))
    .filter(Boolean);
}

export function getOwnerEmails() {
  return parseEmailList(process.env.OWNER_EMAILS);
}

export function getAllowedEmails() {
  const ownerEmails = getOwnerEmails();
  const additionalAllowedEmails = parseEmailList(process.env.ALLOWED_EMAILS);

  return Array.from(new Set([...ownerEmails, ...additionalAllowedEmails]));
}

export function isOwnerEmail(email: MaybeEmail) {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) {
    return false;
  }

  return getOwnerEmails().includes(normalizedEmail);
}

export function isAllowedEmail(email: MaybeEmail) {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) {
    return false;
  }

  return getAllowedEmails().includes(normalizedEmail);
}
