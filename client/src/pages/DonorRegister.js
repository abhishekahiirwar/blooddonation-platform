import { useState } from "react";
import api from "../services/api";

export default function DonorRegister() {
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    city: "",
    phone: "",
    lastDonationDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.bloodGroup || !form.city || !form.phone) {
      return "All fields are required";
    }

    if (form.phone.length !== 10) {
      return "Enter valid 10-digit phone number";
    }

    return null;
  };

  const submit = async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) return setMessage(error);

    try {
      setLoading(true);
      await api.post("/donors/register", form);
      setMessage("✅ Registered successfully. Thank you ❤️");

      setForm({
        name: "",
        bloodGroup: "",
        city: "",
        phone: "",
        lastDonationDate: ""
      });

    } catch (err) {
      setMessage("❌ Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: "600px" }}>
      <h3 className="text-center text-success mb-4">
        Become a Blood Donor
      </h3>

      <div className="card shadow">
        <div className="card-body">

          {message && (
            <div className="alert alert-info">{message}</div>
          )}

          <form onSubmit={submit}>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Full Name"
            />

            <select
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              className="form-control mb-3"
            >
              <option value="">Select Blood Group</option>
              <option>A+</option><option>A-</option>
              <option>B+</option><option>B-</option>
              <option>O+</option><option>O-</option>
              <option>AB+</option><option>AB-</option>
            </select>

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="City"
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Phone Number"
            />

            <label className="form-label">Last Donation Date</label>
            <input
              type="date"
              name="lastDonationDate"
              value={form.lastDonationDate}
              onChange={handleChange}
              className="form-control mb-3"
            />

            <button className="btn btn-success w-100" disabled={loading}>
              {loading ? "Submitting..." : "Register"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}