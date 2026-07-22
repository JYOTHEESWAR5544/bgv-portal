const HR = require("../models/HR");
const sendEmail = require("../utils/sendEmail");

// Add HR
exports.addHR = async (req, res) => {
  try {
    const { name, email, password, phone, department, experience } = req.body;

    // Generate HR ID
    const lastHR = await HR.findOne().sort({ createdAt: -1 });

    let hrId = "HR001";

    if (lastHR && lastHR.hrId) {
      const lastNumber = parseInt(lastHR.hrId.replace("HR", ""));
      hrId = `HR${String(lastNumber + 1).padStart(3, "0")}`;
    }

    // Create HR
    const hr = await HR.create({
      hrId,
      name,
      email,
      password,
      phone,
      department,
      experience,
    });

    const loginLink = "https://bgv-portal-five.vercel.app/hr-login";;

    const subject = "Welcome to BMS | Connectors Tech";

    const text = `
Hello ${name},

Congratulations!

Welcome to BMS | Connectors Tech.

Your HR account has been created successfully.

Login Details

HR ID: ${hrId}
Name: ${name}
Email: ${email}
Password: ${password}

Login Here:
${loginLink}

Please change your password after your first login.

Regards,
BMS | Connectors Tech
`;

    const html = `
<div style="font-family:Arial,sans-serif;background:#f4f6f9;padding:30px;">
  <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.15);">

    <div style="background:#0d6efd;color:white;padding:20px;text-align:center;">
      <h1>BMS | Connectors Tech</h1>
      <p>Background Verification Management System</p>
    </div>

    <div style="padding:30px;">

      <h2>Hello ${name}, 👋</h2>

      <p>
        Congratulations! Your HR account has been created successfully.
      </p>

      <table style="width:100%;border-collapse:collapse;margin-top:20px;">
        <tr>
          <td><strong>HR ID</strong></td>
          <td>${hrId}</td>
        </tr>
        <tr>
          <td><strong>Name</strong></td>
          <td>${name}</td>
        </tr>
        <tr>
          <td><strong>Email</strong></td>
          <td>${email}</td>
        </tr>
        <tr>
          <td><strong>Password</strong></td>
          <td>${password}</td>
        </tr>
      </table>

      <div style="margin:30px 0;text-align:center;">
        <a href="${loginLink}"
           style="background:#0d6efd;color:white;padding:14px 25px;text-decoration:none;border-radius:6px;">
          HR Login
        </a>
      </div>

      <p>
        For security, please change your password after your first login.
      </p>

      <p>We look forward to working with you.</p>

      <br>

      <strong>
        Regards,<br>
        BMS | Connectors Tech
      </strong>

    </div>

  </div>
</div>
`;

    await sendEmail(email, subject, text, html);

    res.status(201).json({
      success: true,
      message: "HR added successfully",
      hr,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get All HRs
exports.getAllHRs = async (req, res) => {
  try {
    const hrs = await HR.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      hrs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single HR
exports.getHRById = async (req, res) => {
  try {
    const hr = await HR.findById(req.params.id);

    if (!hr) {
      return res.status(404).json({
        success: false,
        message: "HR not found",
      });
    }

    res.json({
      success: true,
      hr,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update HR
exports.updateHR = async (req, res) => {
  try {
    const hr = await HR.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "HR updated successfully",
      hr,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete HR
exports.deleteHR = async (req, res) => {
  try {
    await HR.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "HR deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// HR Login
exports.loginHR = async (req, res) => {
  try {
    const { email, password } = req.body;

    const hr = await HR.findOne({ email });

    if (!hr || hr.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      hr,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};