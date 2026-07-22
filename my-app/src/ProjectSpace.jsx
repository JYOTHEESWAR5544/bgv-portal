import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ProjectSpace() {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  const [projectData, setProjectData] = useState({
    client: "",
    projectName: "",
    role: "",
    experience: "",
    salary: "",
    location: "",
    employmentType: "",
    required: "",
    completed: 0,
    deadline: "",
    status: "Active",
    assignedHR: "",
    clientHR: "",
    clientEmail: "",
    clientPhone: "",
    address: "",
    jd: "",
    skills: "",
    notes: "",
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get("https://bgv-portal.onrender.com/api/projects");
      setProjects(res.data);
      if (res.data.length > 0) {
        setSelectedProject(res.data[0]);
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch projects");
    }
  };

  const handleChange = (e) => {
    setProjectData({
      ...projectData,
      [e.target.name]: e.target.value,
    });
  };

  const saveProject = async () => {
    try {
      const data = {
        ...projectData,
        required: Number(projectData.required),
        completed: 0,
        skills: projectData.skills ? projectData.skills.split(",").map((skill) => skill.trim()) : [],
      };

      await axios.post("https://bgv-portal.onrender.com/api/projects", data);
      
      // ✅ Swapped alert with success toast
      toast.success("Project Created Successfully");
      setShowModal(false);
      fetchProjects();

      setProjectData({
        client: "",
        projectName: "",
        role: "",
        experience: "",
        salary: "",
        location: "",
        employmentType: "",
        required: "",
        completed: 0,
        deadline: "",
        status: "Active",
        assignedHR: "",
        clientHR: "",
        clientEmail: "",
        clientPhone: "",
        address: "",
        jd: "",
        skills: "",
        notes: "",
      });
    } catch (err) {
      console.log(err);
      // ❌ Swapped alert with error toast
      toast.error("Failed to create project");
    }
  };

  const deleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`https://bgv-portal.onrender.com/api/projects/${id}`);
      // ✅ Swapped alert with success toast
      toast.success("Project Deleted Successfully");
      fetchProjects();
      setSelectedProject(null);
    } catch (err) {
      console.log(err);
      // ❌ Added error toast
      toast.error("Failed to delete project");
    }
  };

  return (
    <div className="project-space">
      {/* Header */}
      <div className="project-header">
        <h1>🏢 Project Space</h1>
        <button className="add-project-btn" onClick={() => setShowModal(true)}>
          + Add Project
        </button>
      </div>

      {/* Main Container */}
      <div className="project-container">
        {/* Left Panel */}
        <div className="project-list">
          <h2>Projects</h2>
          {projects.length === 0 ? (
            <p>No Projects Found</p>
          ) : (
            projects.map((project) => (
              <div
                className="project-card"
                key={project._id}
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-top">
                  <div className="company-logo">
                    {project.client?.charAt(0)}
                  </div>
                  <div>
                    <h3>{project.client}</h3>
                    <p>{project.role}</p>
                  </div>
                </div>
                <p>👥 Required : {project.required}</p>
                <p>📅 Deadline : {project.deadline}</p>
                <p>🟢 {project.status}</p>
                <div className="mini-progress">
                  <div
                    className="mini-fill"
                    style={{
                      width: `${
                        project.required
                          ? (project.completed / project.required) * 100
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Panel Starts Here */}
        <div className="project-details">
          {selectedProject ? (
            <>
              <h2>{selectedProject.client}</h2>
              <hr />
              <h3>📋 Project Information</h3>
              <p><strong>Project Name :</strong> {selectedProject.projectName}</p>
              <p><strong>💼 Job Role :</strong> {selectedProject.role}</p>
              <p><strong>📍 Location :</strong> {selectedProject.location}</p>
              <p><strong>💰 Salary :</strong> {selectedProject.salary}</p>
              <p><strong>🧑‍💻 Experience :</strong> {selectedProject.experience}</p>
              <p><strong>💼 Employment :</strong> {selectedProject.employmentType}</p>
              <p><strong>👥 Required Candidates :</strong> {selectedProject.required}</p>
              <p><strong>✅ Completed :</strong> {selectedProject.completed}</p>
              <p>
                <strong>⏳ Pending :</strong>{" "}
                {selectedProject.required - selectedProject.completed}
              </p>
              <p><strong>📅 Deadline :</strong> {selectedProject.deadline}</p>
              <p><strong>🟢 Status :</strong> {selectedProject.status}</p>
              <br />
              <h3>Hiring Progress</h3>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${
                      selectedProject.required
                        ? (selectedProject.completed / selectedProject.required) * 100
                        : 0
                    }%`,
                  }}
                >
                  {selectedProject.required
                    ? Math.round((selectedProject.completed / selectedProject.required) * 100)
                    : 0}
                  %
                </div>
              </div>
              <hr />
              <h3>🏢 Client Information</h3>
              <p><strong>Client HR :</strong> {selectedProject.clientHR || "-"}</p>
              <p><strong>Email :</strong> {selectedProject.clientEmail || "-"}</p>
              <p><strong>Phone :</strong> {selectedProject.clientPhone || "-"}</p>
              <p><strong>Address :</strong> {selectedProject.address || "-"}</p>
              <p><strong>Assigned HR :</strong> {selectedProject.assignedHR || "-"}</p>
              <hr />
              <h3>📄 Job Description</h3>
              <p>{selectedProject.jd || "No Job Description"}</p>
              <hr />
              <h3>🛠 Required Skills</h3>
              <div className="skills">
                {selectedProject.skills && selectedProject.skills.length > 0 ? (
                  selectedProject.skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))
                ) : (
                  <p>No Skills Added</p>
                )}
              </div>
              <hr />
              <h3>📝 Notes</h3>
              <p>{selectedProject.notes || "No Notes Added"}</p>
              <br />

              {/* Action Buttons Container */}
              <div className="project-actions">
                <button className="edit-btn">✏ Edit</button>
                <button
                  className="delete-btn"
                  onClick={() => deleteProject(selectedProject._id)}
                >
                  🗑 Delete
                </button>
                <button
                  className="back-btn"
                  onClick={() => navigate("/dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </div>
            </>
          ) : (
            <div>
              <h2>No Projects Available</h2>
              <p>Create a project using the button above.</p>
              <br />
              <button
                className="back-btn"
                onClick={() => navigate("/dashboard")}
              >
                ← Back to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal Starts Here */}
      {showModal && (
        <div className="modal-overlay">
          <div className="project-modal">
            <h2>Create New Project</h2>
            <div className="project-form">
              <input type="text" name="client" placeholder="Client Company" value={projectData.client} onChange={handleChange} />
              <input type="text" name="projectName" placeholder="Project Name" value={projectData.projectName} onChange={handleChange} />
              <input type="text" name="role" placeholder="Job Role" value={projectData.role} onChange={handleChange} />
              <input type="text" name="experience" placeholder="Experience" value={projectData.experience} onChange={handleChange} />
              <input type="text" name="salary" placeholder="Salary" value={projectData.salary} onChange={handleChange} />
              <input type="text" name="location" placeholder="Location" value={projectData.location} onChange={handleChange} />
              <input type="text" name="employmentType" placeholder="Employment Type" value={projectData.employmentType} onChange={handleChange} />
              <input type="number" name="required" placeholder="Required Candidates" value={projectData.required} onChange={handleChange} />
              <input type="date" name="deadline" value={projectData.deadline} onChange={handleChange} />
              <input type="text" name="assignedHR" placeholder="Assigned HR" value={projectData.assignedHR} onChange={handleChange} />
              <input type="text" name="clientHR" placeholder="Client HR" value={projectData.clientHR} onChange={handleChange} />
              <input type="email" name="clientEmail" placeholder="Client Email" value={projectData.clientEmail} onChange={handleChange} />
              <input type="text" name="clientPhone" placeholder="Client Phone" value={projectData.clientPhone} onChange={handleChange} />
              <input type="text" name="address" placeholder="Client Address" value={projectData.address} onChange={handleChange} />
              <textarea rows="4" name="jd" placeholder="Job Description" value={projectData.jd} onChange={handleChange} />
              <textarea rows="3" name="skills" placeholder="React, Node.js, MongoDB" value={projectData.skills} onChange={handleChange} />
              <textarea rows="3" name="notes" placeholder="Project Notes" value={projectData.notes} onChange={handleChange} />
            </div>
            <div className="modal-buttons">
              <button className="save-btn" onClick={saveProject}>Create Project</button>
              <button
                className="cancel-btn"
                onClick={() => {
                  setShowModal(false);
                  setProjectData({
                    client: "", projectName: "", role: "", experience: "", salary: "",
                    location: "", employmentType: "", required: "", completed: 0, deadline: "",
                    status: "Active", assignedHR: "", clientHR: "", clientEmail: "", clientPhone: "",
                    address: "", jd: "", skills: "", notes: "",
                  });
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectSpace;