"use server";

export async function sendInquiry(form: FormData) {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const name = read("name");
  const email = read("email");
  const subject = read("subject");
  const message = read("message");
  if (form.has("botcheck") || !name || !message || name.length > 100 ||
      subject.length > 160 || message.length > 4000 || email.length > 254 ||
      /[\r\n]/.test(name + subject) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "invalid";
  }

  const key = process.env.NEXT_WEB3FORMS_KEY?.trim();
  if (!key) return "unconfigured";
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        access_key: key, name, email, message,
        subject: subject || `Portfolio inquiry from ${name}`,
        from_name: "Portfolio contact form",
      }),
    });
    if (response.ok && (await response.json()).success === true) return "accepted";
  } catch {
    // A timeout cannot confirm whether the provider accepted the message.
  }
  return "unconfirmed";
}
