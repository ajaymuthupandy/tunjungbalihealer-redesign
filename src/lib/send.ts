export type SendResult = "sent" | "fallback" | "error";

// Posts a form to /api/send. "fallback" means email sending isn't configured
// on the server yet, so the caller opens the visitor's email app instead.
export async function sendForm(payload: {
  kind: "contact" | "registration";
  name: string;
  email: string;
  subject: string;
  lines: string[];
  website?: string;
}): Promise<{ result: SendResult; message?: string }> {
  try {
    const res = await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { result: "sent" };
    const data = await res.json().catch(() => ({}));
    if (res.status === 503) return { result: "fallback" };
    return { result: "error", message: data.error };
  } catch {
    return { result: "error", message: "No connection. Please check your internet or use WhatsApp." };
  }
}
