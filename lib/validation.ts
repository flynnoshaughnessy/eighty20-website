/** Shared by the client form and the /api/lead route. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  const v = value.trim();
  return v.length > 0 && v.length <= 254 && EMAIL_RE.test(v);
}

/** Name of the hidden honeypot field. Real people never fill it. */
export const HONEYPOT_FIELD = "website";
