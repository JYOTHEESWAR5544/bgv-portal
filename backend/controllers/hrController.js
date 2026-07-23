const HR = require("../models/HR");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");

// =============================
// Add New HR
// =============================
exports.addHR = async (req, res) => {
  try {
    console.log("========== ADD HR START ==========");
    console.log("Request Body:", req.body);

    const { name, email, password, phone, department, experience } = req.body;

    // Validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Check Duplicate Email
    const existingHR = await HR.findOne({ email });

    if (existingHR) {
      return res.status(400).json({
        success: false,
        message: "HR with this email already exists.",
      });
    }

    // Generate HR ID
    const lastHR = await HR.findOne().sort({ createdAt: -1 });

    let hrId = "HR001";

    if (lastHR && lastHR.hrId) {
      const number = parseInt(lastHR.hrId.replace("HR", ""));

      if (!isNaN(number)) {
        hrId = "HR" + String(number + 1).padStart(3, "0");
      }
    }

    console.log("Generated HR ID:", hrId);

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save HR
    const hr = new HR({
      hrId,
      name,
      email,
      password: hashedPassword,
      phone,
      department: department || "Background Verification",
      experience: experience || "Fresher",
    });

    await hr.save();

    console.log("HR Saved Successfully.");

    // Respond immediately — don't make the request wait on the email server.
    // This is what closes the race-condition window that caused duplicate
    // submits to see stale "already exists" errors.
    res.status(201).json({
      success: true,
      message: "HR Added Successfully.",
      hr,
    });

    // Send Email in the background (fire-and-forget, after response is sent)
    const subject = "Welcome to BGV Portal";

    const text = `
Hello ${name},

Your HR Account has been created successfully.

HR ID : ${hrId}
Email : ${email}
Password : ${password}

Please login using the above credentials.

Regards,
BGV Team
`;

    const html = `
<h2>Welcome to BGV Portal</h2>

<p>Hello <b>${name}</b>,</p>

<p>Your HR account has been created successfully.</p>

<table border="1" cellpadding="8" cellspacing="0">
<tr>
<td><b>HR ID</b></td>
<td>${hrId}</td>
</tr>

<tr>
<td><b>Email</b></td>
<td>${email}</td>
</tr>

<tr>
<td><b>Password</b></td>
<td>${password}</td>
</tr>
</table>

<p>Please login and change your password after your first login.</p>

<p>Regards,<br>BGV Team</p>
`;

    sendEmail(email, subject, text, html)
      .then((emailSent) => {
        console.log(emailSent ? "Email Sent Successfully." : "Email Sending Failed.");
      })
      .catch((emailError) => {
        console.error("Email Error:", emailError);
      });

    return;

  } catch (error) {

    console.error("ADD HR ERROR:", error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];

      return res.status(400).json({
        success: false,
        message: `${field} already exists.`,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// =============================
// Get All HRs
// =============================
exports.getAllHRs = async (req, res) => {
  try {
    console.log("========== GET ALL HRS ==========");

    const hrs = await HR.find()
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: hrs.length,
      hrs,
    });

  } catch (error) {
    console.error("GET ALL HR ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// Get Single HR By ID
// =============================
exports.getHRById = async (req, res) => {
  try {
    console.log("========== GET HR BY ID ==========");

    const hr = await HR.findById(req.params.id).select("-password");

    if (!hr) {
      return res.status(404).json({
        success: false,
        message: "HR not found.",
      });
    }

    return res.status(200).json({
      success: true,
      hr,
    });

  } catch (error) {
    console.error("GET HR BY ID ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// =============================
// Update HR
// =============================
exports.updateHR = async (req, res) => {
  try {
    console.log("========== UPDATE HR ==========");

    const { name, phone, department, experience, status } = req.body;

    const hr = await HR.findById(req.params.id);

    if (!hr) {
      return res.status(404).json({
        success: false,
        message: "HR not found.",
      });
    }

    hr.name = name || hr.name;
    hr.phone = phone || hr.phone;
    hr.department = department || hr.department;
    hr.experience = experience || hr.experience;
    hr.status = status || hr.status;

    await hr.save();

    return res.status(200).json({
      success: true,
      message: "HR updated successfully.",
      hr,
    });

  } catch (error) {
    console.error("UPDATE HR ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// Delete HR
// =============================
exports.deleteHR = async (req, res) => {
  try {
    console.log("========== DELETE HR ==========");

    const hr = await HR.findById(req.params.id);

    if (!hr) {
      return res.status(404).json({
        success: false,
        message: "HR not found.",
      });
    }

    await HR.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "HR deleted successfully.",
    });

  } catch (error) {
    console.error("DELETE HR ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// HR Login
// =============================
exports.loginHR = async (req, res) => {
  try {
    console.log("========== HR LOGIN ==========");

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required.",
      });
    }

    const hr = await HR.findOne({ email });

    if (!hr) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password.",
      });
    }

    const isMatch = await bcrypt.compare(password, hr.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login Successful.",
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
    console.error("LOGIN HR ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};