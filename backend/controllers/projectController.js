const Project = require("../models/Project");

// Get all projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find();

    res.json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Add Project
exports.addProject = async (req, res) => {
  try {
    const project = new Project(req.body);

    await project.save();

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json(err);
  }
};
// Delete Project
exports.deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.json({
      message: "Project deleted successfully",
    });
  } catch (err) {
    res.status(500).json(err);
  }
};