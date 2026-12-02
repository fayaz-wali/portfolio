import type { APIRoute } from "astro";
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { profile } from "@/data/site";

// Static GitHub Pages builds cannot run on-demand SSR routes without a server adapter.
export const prerender = true;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Result = { ok: true } | { ok: false; error: string };

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = request.headers.get("accept")?.includes("application/json") ?? false;

  // JS clients get JSON; a plain HTML form post gets a redirect to a status page.
  const respond = (status: number, body: Result) =>
    wantsJson
      ? Response.json(body, { status })
      : redirect(body.ok ? "/contact/sent" : "/contact/error", 303);

  // Reject cross-site form posts (CSRF / spam relays). Same-origin browsers always send Origin on POST.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return wantsJson
      ? respond(403, { ok: false, error: "Forbidden request origin." })
      : new Response("Forbidden", { status: 403 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return respond(400, { ok: false, error: "That submission could not be read. Please try again." });
  }

  const field = (key: string) => String(form.get(key) ?? "").trim();

  // Honeypot filled: pretend success so bots learn nothing.
  if (field("website")) return respond(200, { ok: true });

  const name = field("name").replace(/[\r\n]+/g, " ");
  const email = field("email");
  const message = field("message");

  if (!name || name.length > 100) {
    return respond(422, { ok: false, error: "Please add your name (up to 100 characters)." });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return respond(422, { ok: false, error: "Please enter a valid email address." });
  }
  if (message.length < 10 || message.length > 5000) {
    return respond(422, { ok: false, error: "Please write a message between 10 and 5,000 characters." });
  }

  if (!RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY is not set; message not sent.");
    return respond(503, {
      ok: false,
      error: `The contact form isn't configured yet. Please email me directly at ${profile.email}.`,
    });
  }

  const recipient = CONTACT_TO_EMAIL?.trim() || profile.email;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      console.error("[contact] Resend rejected the message:", res.status, await res.text());
      return respond(502, {
        ok: false,
        error: `The message couldn't be delivered. Please email me directly at ${profile.email}.`,
      });
    }
  } catch (err) {
    console.error("[contact] Resend request failed:", err);
    return respond(502, {
      ok: false,
      error: `The message couldn't be delivered. Please email me directly at ${profile.email}.`,
    });
  }

  return respond(200, { ok: true });
};
