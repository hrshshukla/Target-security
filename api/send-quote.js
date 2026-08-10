import nodemailer from "nodemailer";

/* ─── Nodemailer transporter ─────────────────────────────── */
function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER?.trim(),
      pass: process.env.GMAIL_APP_PASSWORD?.trim().replace(/\s/g, ""),
    },
  });
}

/* ─── POST /api/send-quote ───────────────────────────────── */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { name, guards, location, phone } = req.body ?? {};

  // Escape user input to prevent HTML injection in outbound email
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");

  const safeName = esc(name);
  const safePhone = esc(phone);
  const safeGuards = esc(guards) || "Not specified";
  const safeLocation = esc(location) || "Not specified";

  if (!name || !phone) {
    return res.status(400).json({ error: "Name and phone are required." });
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars");
    return res.status(500).json({ error: "Email service not configured." });
  }

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Quote Request</title>
  <style>
    @keyframes fadeSlideIn {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(14,165,233,0.4); }
      50%       { box-shadow: 0 0 0 8px rgba(14,165,233,0); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    .card   { animation: fadeSlideIn 0.6s ease both; }
    .badge  { animation: pulse 2.4s ease-in-out infinite; }
    .row-0  { animation: fadeSlideIn 0.5s 0.15s ease both; }
    .row-1  { animation: fadeSlideIn 0.5s 0.25s ease both; }
    .row-2  { animation: fadeSlideIn 0.5s 0.35s ease both; }
    .row-3  { animation: fadeSlideIn 0.5s 0.45s ease both; }
    .cta    { animation: fadeSlideIn 0.5s 0.55s ease both; }
  </style>
</head>
<body style="margin:0;padding:0;background:#050816;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#050816;padding:24px 8px;">
    <tr>
      <td align="center">

        <!-- Card -->
        <table class="card" width="560" cellpadding="0" cellspacing="0"
               style="max-width:560px;width:100%;background:#0d1b2a;border-radius:20px;overflow:hidden;
                      border:1px solid rgba(56,189,248,0.15);
                      box-shadow:0 8px 48px rgba(0,0,0,0.6);">

          <!-- Top accent bar -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,#0369a1,#38bdf8,#0ea5e9);
                       background-size:200% auto;animation:shimmer 3s linear infinite;"></td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:24px 20px 18px;text-align:center;">

              <!-- Shield badge -->
              <table class="badge" cellpadding="0" cellspacing="0" style="display:inline-table;margin-bottom:12px;">
                <tr>
                  <td align="center" valign="middle"
                      style="width:44px;height:44px;border-radius:11px;
                             background:linear-gradient(135deg,#0369a1,#38bdf8);
                             font-size:20px;line-height:44px;text-align:center;">
                    🛡️
                  </td>
                </tr>
              </table>

              <h1 style="margin:0 0 4px;font-size:18px;font-weight:700;color:#ffffff;letter-spacing:-0.3px;">
                New Customer
              </h1>
              <p style="margin:0;font-size:12px;color:#94a3b8;letter-spacing:0.4px;">
                Industrial Security · NAGPUR
              </p>

              <!-- Pill badge -->
              <table cellpadding="0" cellspacing="0" style="display:inline-table;margin-top:12px;">
                <tr>
                  <td style="padding:6px 16px;background:rgba(251,191,36,0.12);
                             border:1px solid rgba(251,191,36,0.35);border-radius:100px;">
                    <span style="font-size:12px;font-weight:600;color:#fbbf24;letter-spacing:0.3px;">
                      ⚡ Respond within 24 hours
                    </span>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Divider -->
          <tr><td style="height:1px;background:rgba(56,189,248,0.12);"></td></tr>

          <!-- Body -->
          <tr>
            <td style="padding:16px 14px;">

              <p style="margin:0 0 14px;font-size:13px;color:#94a3b8;line-height:1.6;">
                A new security consultation request has been submitted via your website.
              </p>

              <!-- Field rows -->
              <table class="row-0" width="100%" cellpadding="0" cellspacing="0"
                     style="margin-bottom:7px;border-radius:10px;background:#0b1220;
                            border:1px solid rgba(56,189,248,0.15);overflow:hidden;">
                <tr>
                  <td style="padding:10px 14px;">
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;color:#38bdf8;
                               text-transform:uppercase;letter-spacing:1.4px;">Full Name</p>
                    <p style="margin:0;font-size:15px;font-weight:600;color:#ffffff;">${safeName}</p>
                  </td>
                </tr>
              </table>

              <table class="row-1" width="100%" cellpadding="0" cellspacing="0"
                     style="margin-bottom:7px;border-radius:10px;background:#0b1220;
                            border:1px solid rgba(56,189,248,0.15);overflow:hidden;">
                <tr>
                  <td style="padding:10px 14px;">
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;color:#38bdf8;
                               text-transform:uppercase;letter-spacing:1.4px;">Phone Number</p>
                    <p style="margin:0;font-size:15px;font-weight:600;color:#ffffff;">+91 ${safePhone}</p>
                  </td>
                </tr>
              </table>

              <table class="row-2" width="100%" cellpadding="0" cellspacing="0"
                     style="margin-bottom:7px;border-radius:10px;background:#0b1220;
                            border:1px solid rgba(56,189,248,0.15);overflow:hidden;">
                <tr>
                  <td style="padding:10px 14px;">
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;color:#38bdf8;
                               text-transform:uppercase;letter-spacing:1.4px;">Guards Required</p>
                    <p style="margin:0;font-size:15px;font-weight:600;color:#ffffff;">${safeGuards}</p>
                  </td>
                </tr>
              </table>

              <table class="row-3" width="100%" cellpadding="0" cellspacing="0"
                     style="margin-bottom:20px;border-radius:10px;background:#0b1220;
                            border:1px solid rgba(56,189,248,0.15);overflow:hidden;">
                <tr>
                  <td style="padding:10px 14px;">
                    <p style="margin:0 0 3px;font-size:10px;font-weight:700;color:#38bdf8;
                               text-transform:uppercase;letter-spacing:1.4px;">Security Type</p>
                    <p style="margin:0;font-size:15px;font-weight:600;color:#ffffff;">${safeLocation}</p>
                  </td>
                </tr>
              </table>

              <!-- CTA button -->
              <table class="cta" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="tel:+91${safePhone.replace(/\D/g, "")}"
                       style="display:inline-block;background:linear-gradient(135deg,#0369a1,#38bdf8);
                              color:#050816;text-decoration:none;font-weight:700;font-size:14px;
                              padding:12px 36px;border-radius:10px;letter-spacing:0.2px;
                              box-shadow:0 4px 20px rgba(56,189,248,0.35);">
                      📞 &nbsp;Call ${safeName}
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:14px 14px 20px;border-top:1px solid rgba(56,189,248,0.12);text-align:center;">
              <p style="margin:0;font-size:12px;color:#475569;line-height:1.6;">
                Sent automatically from the Industrial Security contact form.<br/>
                © ${new Date().getFullYear()} Industrial Security · Nagpur
              </p>
            </td>
          </tr>

        </table>
        <!-- end card -->

      </td>
    </tr>
  </table>

</body>
</html>`;

  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Industrial Security Website" <${process.env.GMAIL_USER}>`,
      to: "helloharshshukla@gmail.com",
      subject: `🛡️ New Customer — ${safeName}`,
      html,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Email send error:", err);
    return res
      .status(500)
      .json({ error: "Failed to send email. Please try again." });
  }
}
