const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 465,
  secure: true, // direct TLS on 465 — often more reliable than STARTTLS/587 from cloud hosts like Render
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  // These are the key additions: without them nodemailer uses very long
  // default timeouts, and a hanging connection on Render can eat 60s+
  // before failing. Short, explicit timeouts fail fast and give clearer errors.
  connectionTimeout: 20000, // 20s to establish TCP connection
  greetingTimeout: 20000,   // 20s to receive SMTP greeting after connecting
  socketTimeout: 25000,     // 25s of inactivity before giving up
  pool: false,              // keep it simple: one-off connections, no pooling issues
});

// Verify on startup so you see connection problems in the Render logs
// immediately at boot instead of only when the first HR/candidate is added.
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ SMTP Verify Failed:", error.message);
    console.error(
      "   Check: 1) EMAIL_USER / EMAIL_PASS are set correctly in Render's dashboard env vars (not just local .env)"
    );
    console.error(
      "          2) EMAIL_USER is your Brevo SMTP login (often looks like xxxxxx@smtp-brevo.com or similar), NOT your Brevo account login email"
    );
    console.error(
      "          3) EMAIL_PASS is the Brevo SMTP key, NOT your Brevo account password"
    );
  } else {
    console.log("✅ Brevo SMTP Server is ready");
  }
});

const sendEmail = async (to, subject, text, html) => {
  try {
    console.log("📧 Sending email to:", to);

    const info = await transporter.sendMail({
      // IMPORTANT: EMAIL_USER is your Brevo SMTP *login* (e.g. b31e0c001@smtp-brevo.com)
      // and is NOT a valid "From" address — Brevo rejects sends that use it as the sender.
      // EMAIL_FROM must be a real email you've added and verified under
      // Brevo -> Senders, Domains & Dedicated IPs -> Senders.
      from: `"BGV Portal" <${process.env.EMAIL_FROM}>`,
      to: to,
      subject: subject,
      text: text,
      html: html,
    });

    console.log("✅ Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Email Error:", error.message, "| code:", error.code);
    return false;
  }
};

module.exports = sendEmail;