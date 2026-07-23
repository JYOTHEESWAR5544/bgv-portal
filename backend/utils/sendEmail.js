const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 30000,
  greetingTimeout: 30000,
  socketTimeout: 30000,
});

// Verify transporter
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Mail Configuration Error:");
    console.error(error);
  } else {
    console.log("✅ Mail Server is Ready");
  }
});