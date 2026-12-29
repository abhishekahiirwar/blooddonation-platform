import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password.trim()) {
      toast.warning("All fields are required");
      return;
    }

    try {
      setLoading(true);
      localStorage.removeItem("token");
      localStorage.removeItem("isDemo");

      const res = await api.post("/admin/login", form);
      localStorage.setItem("token", res.data.token);

      toast.success("Login successful");
      navigate("/admin-dashboard");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    try {
      setDemoLoading(true);
      localStorage.removeItem("token");

      const res = await api.post("/admin/demo-login");
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("isDemo", "true");

      toast.success("Logged into Demo Admin Mode");
      navigate("/admin-dashboard");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Demo login failed");
    } finally {
      setDemoLoading(false);
    }
  };

  const isBusy = loading || demoLoading;

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "85vh" }}
    >
      <div
        className="card border-0 shadow-lg w-100"
        style={{ maxWidth: "450px", borderRadius: "16px" }}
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
            <h2 className="fw-bold text-danger">Admin Login</h2>
            <p className="text-muted mb-0">
              Verify and manage blood requests securely
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                placeholder="Enter username"
                className="form-control"
                value={form.username}
                onChange={handleChange}
                autoComplete="username"
                disabled={isBusy}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  className="form-control"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  disabled={isBusy}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isBusy}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-danger w-100 py-2 fw-semibold"
              disabled={isBusy}
            >
              {loading ? "Logging in..." : "Login to Dashboard"}
            </button>

            <div className="text-center my-3 text-muted small">
              — OR —
            </div>

            <button
              type="button"
              className="btn btn-outline-danger w-100 py-2 fw-semibold"
              onClick={handleDemoLogin}
              disabled={isBusy}
            >
              {demoLoading
                ? "Entering Demo Mode..."
                : "Try 1-Click Demo Admin"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
