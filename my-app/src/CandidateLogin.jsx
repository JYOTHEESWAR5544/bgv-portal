import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function CandidateLogin() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    candidateId: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const loginCandidate = async () => {
    if (loginData.candidateId === "" || loginData.password === "") {
      toast.error("Please enter Candidate ID and Password");
      return;
    }

    try {
      const res = await axios.post(
        "https://bgv-portal.onrender.com/api/candidates/login",
        loginData
      );

      toast.success(res.data.message || "Login successful!");

      navigate("/candidate", {
        state: {
          candidateId: res.data.data.candidateId,
        },
      });

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Invalid Candidate ID or Password"
      );
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Candidate Login</h1>

        <p>
          Login using the Candidate ID and Temporary Password
          received in your email.
        </p>

        <div className="form-group">
          <label>Candidate ID</label>

          <input
            type="text"
            name="candidateId"
            placeholder="Enter Candidate ID"
            value={loginData.candidateId}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter Temporary Password"
            value={loginData.password}
            onChange={handleChange}
          />
        </div>

        <div className="login-buttons">

          <button
            className="login-btn"
            onClick={loginCandidate}
          >
            Login
          </button>

          <button
            className="cancel-btn"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default CandidateLogin;