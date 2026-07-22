require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const candidateRoutes = require("./routes/candidateRoutes");
const projectRoutes = require("./routes/projectRoutes");
const adminRoutes = require("./routes/adminRoutes");
const hrRoutes = require("./routes/hrRoutes");

const app = express();

connectDB();

// Middleware FIRST
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

// Routes AFTER middleware
app.use("/api/admin", adminRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/hr", hrRoutes);
app.get("/", (req, res) => {
  res.send("BGV Backend Server is Running...");
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend Connected Successfully",
  });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
