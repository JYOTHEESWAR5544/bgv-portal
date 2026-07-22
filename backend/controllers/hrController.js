const HR = require("../models/HR");
const bcrypt = require("bcryptjs"); // Ensure bcryptjs is installed
const sendEmail = require("../utils/sendEmail"); // Adjust path if needed

exports.addHR = async (req, res) => {
  try {
    console.log("STEP 1 - Request received");
    console.log(req.body);

    const { name, email, password, phone, department, experience } = req.body;

    // Validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields",
      });
    }

    // Check if email already exists
    const existingHR = await HR.findOne({ email });
    if (existingHR) {
      return res.status(400).json({
        success: false,
        message: "An HR with this email already exists",
      });
    }

    console.log("STEP 2 - Generating Auto HR ID");
    const lastHR = await HR.findOne().sort({ _id: -1 });

    let hrId = "HR001";
    if (lastHR && lastHR.hrId) {
      const lastNumber = parseInt(lastHR.hrId.replace("HR", ""), 10);
      if (!isNaN(lastNumber)) {
        hrId = `HR${String(lastNumber + 1).padStart(3, "0")}`;
      }
    }

    console.log("STEP 3 - Hashing Password & Creating HR");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const hr = await HR.create({
      hrId,
      name,
      email,
      password: hashedPassword,
      phone,
      department: department || "Background Verification",
      experience: experience || "Fresher",
    });

    console.log("STEP 4 - HR Saved:", hr.email);

    // STEP 5 - Send Email safely
    try {
      console.log("STEP 5 - Sending Welcome Email");
      const subject = "Welcome to the BGV Portal - HR Account Created";
      const text = `Hello ${name},\n\nYour HR account has been created successfully.\n\nHR ID: ${hrId}\nEmail: ${email}\nPassword: ${password}\n\nPlease log in to update your credentials.`;
      const html = `
        <h3>Welcome ${name},</h3>
        <p>Your HR account has been created on the BGV Portal.</p>
        <ul>
          <li><strong>HR ID:</strong> ${hrId}</li>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Password:</strong> ${password}</li>
        </ul>
        <p>Please log in and change your password.</p>
      `;

      await sendEmail(email, subject, text, html);
      console.log("STEP 6 - Email Sent Successfully");
    } catch (emailError) {
      // Don't crash the whole API if only the email fails to deliver
      console.error("STEP 6 FAILED - Email sending error:", emailError.message);
    }

    // Return response
    return res.status(201).json({
      success: true,
      message: "HR added successfully",
      hr: {
        _id: hr._id,
        hrId: hr.hrId,
        name: hr.name,
        email: hr.email,
        phone: hr.phone,
        department: hr.department,
        experience: hr.experience,
        status: hr.status,
      },
    });

  } catch (error) {
    console.log("ERROR OCCURRED IN ADD HR");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};