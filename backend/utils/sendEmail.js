const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter when server starts
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Mail Configuration Error:");
    console.error(error);
  } else {
    console.log("✅ Mail Server is Ready");
  }
});

const sendEmail = async (to, subject, text, html) => {
  try {
    console.log("=================================");
    console.log("Sending Email To :", to);

    const mailOptions = {
      from: `"BGV Portal" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Email Sent Successfully");
    console.log(info.response);

    return true;
  } catch (error) {
    console.error("❌ Email Sending Failed");
    console.error(error);

    return false;
  }
};

module.exports = sendEmail;