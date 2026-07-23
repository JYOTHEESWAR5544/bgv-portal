import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "https://bgv-portal.onrender.com/api/hr";

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  password: "",
  phone: "",
  department: "",
  experience: "",
};

function HRManagement() {
  const [hrs, setHrs] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM_STATE);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchHRs();
  }, []);

  const fetchHRs = async () => {
    try {
      const res = await axios.get(API_BASE_URL);
      setHrs(res.data.hrs || []);
    } catch (err) {
      console.error("Error fetching HRs:", err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return; // block double-submit while a request is in flight
    setSubmitting(true);

    try {
      if (editingId) {
        await axios.put(`${API_BASE_URL}/${editingId}`, form);
        alert("HR Updated Successfully");
      } else {
        await axios.post(API_BASE_URL, form);
        alert("HR Added Successfully");
      }

      resetForm();
      fetchHRs();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving HR data");
    } finally {
      setSubmitting(false);
    }
  };

  const editHR = (hr) => {
    setEditingId(hr._id);
    setForm({
      name: hr.name || "",
      email: hr.email || "",
      password: "", // Left empty intentionally on edit for security
      phone: hr.phone || "",
      department: hr.department || "",
      experience: hr.experience || "",
    });
  };

  const deleteHR = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this HR?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      alert("HR Deleted Successfully");
      fetchHRs();
    } catch (err) {
      alert(err.response?.data?.message || "Delete Failed");
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(INITIAL_FORM_STATE);
  };

  // Safe search check preventing crashes if hrId or name are missing/null
  const filteredHrs = hrs.filter((hr) => {
    const searchLower = search.toLowerCase();
    const idMatches = hr.hrId ? hr.hrId.toLowerCase().includes(searchLower) : false;
    const nameMatches = hr.name ? hr.name.toLowerCase().includes(searchLower) : false;

    return idMatches || nameMatches;
  });

  return (
    <div className="hr-management">
      <h2>HR Management</h2>

      <form className="hr-form" onSubmit={handleSubmit}>
        <input
          className="hr-input"
          type="text"
          name="name"
          placeholder="HR Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          className="hr-input"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className="hr-input"
          type="password"
          name="password"
          placeholder={editingId ? "New Password (optional)" : "Password"}
          value={form.password}
          onChange={handleChange}
          required={!editingId} // Only required when adding a new HR
        />

        <input
          className="hr-input"
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          className="hr-input"
          type="text"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          className="hr-input"
          type="text"
          name="experience"
          placeholder="Experience"
          value={form.experience}
          onChange={handleChange}
          required
        />

        <button className="add-hr-btn" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : editingId ? "Update HR" : "Add HR"}
        </button>

        {editingId && (
          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </form>

      <h3>All HRs</h3>

      <input
        className="hr-search"
        type="text"
        placeholder="Search by HR ID or Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="hr-table">
        <thead>
          <tr>
            <th>HR ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Experience</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredHrs.length > 0 ? (
            filteredHrs.map((hr) => (
              <tr key={hr._id}>
                <td>{hr.hrId || "N/A"}</td>
                <td>{hr.name}</td>
                <td>{hr.email}</td>
                <td>{hr.phone}</td>
                <td>{hr.department}</td>
                <td>{hr.experience}</td>
                <td>{hr.status || "Active"}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editHR(hr)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteHR(hr._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No HRs Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default HRManagement;