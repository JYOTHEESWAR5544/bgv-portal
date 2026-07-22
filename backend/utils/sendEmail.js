const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (to, subject, text, html) => {
  try {
    const mailOptions = {
      from: `"BMS | Connectors Tech" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email Sent Successfully:", info.response);
    return true; // Return true so controller knows it succeeded
  } catch (error) {
    console.error("❌ Email Error:", error.message);
    return false; // Return false instead of crashing caller
  }
};

module.exports = sendEmail;