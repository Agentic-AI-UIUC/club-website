import { interestForm } from "../src/data/site";
import { accepted, formFields } from "../src/lib/signup";

// Google Forms gives the browser no readable answer, so the sign-up posts here and this checks Google's reply
export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") return new Response(null, { status: 405, headers: { allow: "POST" } });
    const fields = formFields(await request.text());
    if (!fields) return Response.json({ ok: false }, { status: 413 });
    try {
      const res = await fetch(interestForm.action, {
        method: "POST",
        body: fields,
        redirect: "manual",
        signal: AbortSignal.timeout(10_000),
      });
      const ok = accepted(res.status, await res.text());
      return Response.json({ ok }, { status: ok ? 200 : 502 });
    } catch {
      return Response.json({ ok: false }, { status: 504 });
    }
  },
};
