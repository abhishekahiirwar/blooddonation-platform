import { useState } from "react";
import api from "../services/api";

export default function AdminLogin() {

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      // ✅ REMOVE OLD TOKEN FIRST
      localStorage.removeItem("token");

      // ✅ LOGIN API
      const res = await api.post(
        "/admin/login",
        form
      );

      console.log("LOGIN RESPONSE:", res.data);

      // ✅ STORE NEW TOKEN
      localStorage.setItem(
        "token",
        res.data.token
      );

      // ✅ VERIFY TOKEN SAVED
      console.log(
        "TOKEN SAVED:",
        localStorage.getItem("token")
      );

      // ✅ REDIRECT
      window.location.href = "/admin";

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="container mt-5">

      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "450px" }}
      >

        <h2 className="text-center mb-4 text-danger">
          Admin Login
        </h2>

        <form onSubmit={submit}>

          {/* USERNAME */}
          <input
            type="text"
            placeholder="Username"
            className="form-control mb-3"
            value={form.username}
            onChange={(e) =>
              setForm({
                ...form,
                username: e.target.value
              })
            }
            required
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
            required
          />

          {/* BUTTON */}
          <button
            className="btn btn-danger w-100"
            disabled={loading}
          >
            {
              loading
                ? "Logging in..."
                : "Login"
            }
          </button>

        </form>

      </div>

    </div>
  );
}