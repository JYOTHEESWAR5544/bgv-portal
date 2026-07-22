const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    client: {
      type: String,
      required: true,
    },

    projectName: {
      type: String,
      required: true,
    },

    role: String,

    experience: String,

    salary: String,

    location: String,

    employmentType: String,

    required: Number,

    completed: {
      type: Number,
      default: 0,
    },

    deadline: String,

    status: {
      type: String,
      default: "Active",
    },

    assignedHR: String,

    clientHR: String,

    clientEmail: String,

    clientPhone: String,

    address: String,

    jd: String,

    skills: [String],

    notes: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Project", projectSchema);