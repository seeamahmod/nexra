/**
 * Client-side input hygiene. React already escapes everything it renders and this
 * project never uses dangerouslySetInnerHTML, so these helpers focus on
 * normalising and bounding user input before it is validated or (later) sent to
 * an API. Server-side validation is still required once a backend is wired up.
 */

// Strip control characters, angle brackets and collapse whitespace; enforce a max length.
export function sanitizeText(value: string, max = 500): string {
  return value
    .normalize("NFKC")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

// Same as sanitizeText but keeps line breaks (for message bodies).
export function sanitizeMultiline(value: string, max = 2000): string {
  return value
    .normalize("NFKC")
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_RE.test(value);
}

export function isValidUkMobile(value: string): boolean {
  const digits = value.replace(/[\s()-]/g, "");
  return /^(?:\+44|0044|0)7\d{9}$/.test(digits);
}

export type PasswordCheck = { ok: boolean; rules: Array<{ label: string; pass: boolean }> };

export function checkPassword(pw: string): PasswordCheck {
  const rules = [
    { label: "At least 12 characters", pass: pw.length >= 12 },
    { label: "Upper and lower case letters", pass: /[a-z]/.test(pw) && /[A-Z]/.test(pw) },
    { label: "At least one number", pass: /\d/.test(pw) },
    { label: "At least one symbol", pass: /[^A-Za-z0-9]/.test(pw) },
  ];
  return { ok: rules.every((r) => r.pass) && pw.length <= 128, rules };
}

/**
 * Simple client-side throttle to slow down repeated submissions from the same tab.
 * Real rate limiting belongs on the server.
 */
export function createSubmitThrottle(limit = 5, windowMs = 60_000) {
  const stamps: number[] = [];
  return () => {
    const now = Date.now();
    while (stamps.length && now - stamps[0] > windowMs) stamps.shift();
    if (stamps.length >= limit) return false;
    stamps.push(now);
    return true;
  };
}

/** Only allow in-app relative paths for redirects (prevents open-redirect via ?next=). */
export function safeInternalPath(path: string | null | undefined, fallback = "/"): string {
  if (!path) return fallback;
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return fallback;
  return path;
}
