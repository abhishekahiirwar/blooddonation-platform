import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

export default function AdminLogin() {
  const navigate = useNavigate();

  // FORM STATE
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  // UI STATES
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // FORM SUBMIT
  const submit = async (e) => {
    e.preventDefault();

    // BASIC VALIDATION
    if (!form.username.trim() || !form.password.trim()) {
      toast.warning("All fields are required");
      return;
    }

    try {
      setLoading(true);

      // REMOVE OLD TOKEN
      localStorage.removeItem("token");

      // LOGIN API
      const res = await api.post("/admin/login", form);

      // STORE TOKEN
      localStorage.setItem("token", res.data.token);

      // SUCCESS MESSAGE
      toast.success("Login successful");

      // REDIRECT TO DASHBOARD
      setTimeout(() => {
        navigate("/admin-dashboard");
      }, 1000);

    } catch (err) {
      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Login failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        minHeight: "85vh",
      }}
    >
      <div
        className="card border-0 shadow-lg w-100"
        style={{
          maxWidth: "450px",
          borderRadius: "16px",
        }}
      >
        <div className="card-body p-4 p-md-5">
          {/* HEADER */}
          <div className="text-center mb-4">
            <div
              className="bg-danger text-white rounded-circle d-inline-flex justify-content-center align-items-center mb-3"
              style={{
                width: "70px",
                height: "70px",
                fontSize: "28px",
                fontWeight: "bold",
              }}
            >
              A
            </div>

            <h2 className="fw-bold text-danger">
              Admin Login
            </h2>

            <p className="text-muted mb-0">
              Access the admin dashboard
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={submit}>
            {/* USERNAME */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Username
              </label>

              <input
                type="text"
                name="username"
                placeholder="Enter username"
                className="form-control"
                value={form.username}
                onChange={handleChange}
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Password
              </label>

              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  className="form-control"
                  value={form.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="btn btn-danger w-100 py-2 fw-semibold"
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}