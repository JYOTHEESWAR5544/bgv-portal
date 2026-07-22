import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // 1. Try Admin Login
    try {
      const adminRes = await axios.post(
       "https://bgv-portal.onrender.com/api/admin/login",
        user
      );
        
      toast.success(adminRes.data.message || "Admin login successful!");

      localStorage.setItem("role", "admin");

      navigate("/admin-dashboard");
      return;
    } catch (err) {
      // Continue to HR login silently if Admin login fails
    }

    // 2. Try HR Login
    try {
      const hrRes = await axios.post(
        "https://bgv-portal.onrender.com/api/hr/login",
        user
      );

      toast.success(hrRes.data.message || "HR login successful!");

      localStorage.setItem("role", "hr");

      navigate("/dashboard");
      return;
    } catch (err) {
      // ❌ Fixed: Swapped toast.success for toast.error on login failure
      toast.error(err.response?.data?.message || "Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h1>BGV Portal</h1>
        <p>Background Verification System</p>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;