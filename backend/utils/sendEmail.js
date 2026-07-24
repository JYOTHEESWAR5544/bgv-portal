const axios = require("axios");

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

const sendEmail = async (to, subject, text, html) => {
  try {
    console.log("📧 Sending email to:", to);

    const response = await axios.post(
      BREVO_API_URL,
      {
        sender: {
          name: "BGV Portal",
          email: process.env.EMAIL_FROM,
        },
        to: [{ email: to }],
        subject: subject,
        textContent: text,
        htmlContent: html,
      },
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        timeout: 15000,
      }
    );

    console.log("✅ Email sent successfully:", response.data.messageId);
    return true;
  } catch (error) {
    if (error.response) {
      console.error(
        "❌ Email Error:",
        error.response.status,
        JSON.stringify(error.response.data)
      );
    } else {
      console.error("❌ Email Error:", error.message);
    }
    return false;
  }
};

module.exports = sendEmail;