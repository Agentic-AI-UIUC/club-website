import { interestForm } from "../data/site";

const allowed = new Set<string>(interestForm.fields.map((f) => f.name));
export const MAX_BODY = 8_000;
const MAX_VALUE = 1_000;

// keep only the form's own fields, so the endpoint can't be used to send anything else to Google
export function formFields(body: string): URLSearchParams | null {
  if (body.length > MAX_BODY) return null;
  const out = new URLSearchParams();
  for (const [key, value] of new URLSearchParams(body)) {
    if (allowed.has(key)) out.append(key, value.slice(0, MAX_VALUE));
  }
  return out;
}

// Google answers a recorded response with 200; a closed form, a sign-in wall or a bad answer come back otherwise
export function accepted(status: number, html: string): boolean {
  return status === 200 && !/closedform|no longer accepting|ServiceLogin/i.test(html);
}
