// Sends the contact and retreat-registration forms by email through Resend.
// Set these in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY  (required)  API key from resend.com
//   MAIL_TO         (optional)  inbox that receives messages, default tunjungspirit@gmail.com
//   MAIL_FROM       (optional)  verified sender, default "Tunjung website <onboarding@resend.dev>"
// Without RESEND_API_KEY the route answers 503 and the page falls back to email/WhatsApp.

type Payload = {
  kind: "contact" | "registration";
  name: string;
  email: string;
  subject: string;
  lines: string[];
  website?: string; // honeypot, must stay empty
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Quietly accept bot submissions without sending anything.
  if (body.website) return Response.json({ ok: true });

  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const subject = String(body.subject ?? "").trim().slice(0, 200);
  const lines = Array.isArray(body.lines) ? body.lines.map((l) => String(l).slice(0, 2000)).slice(0, 60) : [];
  if (!name || !EMAIL.test(email) || !subject || lines.length === 0) {
    return Response.json({ ok: false, error: "Please fill in your name, a valid email and your message." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || "Tunjung website <onboarding@resend.dev>",
      to: [process.env.MAIL_TO || "tunjungspirit@gmail.com"],
      reply_to: email,
      subject: `[${body.kind === "registration" ? "Registration" : "Website"}] ${subject}`,
      text: lines.join("\n"),
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6">${lines
        .map((l) => (l ? esc(l) : "&nbsp;"))
        .join("<br>")}</div>`,
    }),
  });

  if (!res.ok) {
    return Response.json({ ok: false, error: "The message could not be sent. Please try WhatsApp." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
