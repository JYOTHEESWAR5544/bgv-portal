const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

// Same signature as before: sendEmail(to, subject, text, html)
// No code changes needed in hrController.js or CandidateController.js.
const sendEmail = async (to, subject, text, html) => {
  try {
    console.log("Sending email to:", to);

    const { data, error } = await resend.emails.send({
      // While testing, this MUST stay as onboarding@resend.dev unless
      // you have verified your own domain in the Resend dashboard.
      from: "BGV Portal <onboarding@resend.dev>",
      to,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("EMAIL ERROR DETAILS:");
      console.error(error);
      return false;
    }

    console.log("✅ Email sent:", data.id);
    return true;
  } catch (error) {
    console.error("EMAIL ERROR DETAILS:");
    console.error(error);
    return false;
  }
};

module.exports = sendEmail;