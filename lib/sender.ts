// lib/sender.ts
// This file sends emails with Resend

export async function sendEmail(
  to: string,
  subject: string,
  body: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_KEY;

  if (!apiKey) {
    console.log("Missing RESEND_KEY - Email not sent");
    console.log("To:", to);
    console.log("Subject:", subject);
    console.log("Body:", body);
    return false;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: "Lead Finder <leads@yourdomain.com>",
      to: [to],
      subject: subject,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <p>${body.replace(/\n/g, "<br>")}</p>
          <hr />
          <p style="font-size: 12px; color: #888;">
            You are receiving this because your business is listed publicly on Google Maps.
            <br />
            <a href="#">Unsubscribe</a>
          </p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    console.log("Error sending email:", await res.text());
    return false;
  }

  return true;
}