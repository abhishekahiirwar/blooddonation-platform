import { useState } from "react";
import api from "../services/api";

export default function BloodRequest() {
  const [form, setForm] = useState({
    patientName: "",
    bloodGroup: "",
    hospital: "",
    city: "",
    attenderName: "",
    attenderPhone: "",
    urgency: "normal"
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (
      !form.patientName ||
      !form.bloodGroup ||
      !form.hospital ||
      !form.city ||
      !form.attenderName ||
      !form.attenderPhone
    ) {
      return "All fields are required";
    }

    if (form.attenderPhone.length !== 10) {
      return "Enter valid phone number";
    }

    return null;
  };

  const submit = (e) => {
    e.preventDefault();

    const error = validate();
    if (error) return setMessage(error);

    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        setLoading(true);

        await api.post("/requests/create", {
          ...form,
          location: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          }
        });

        setMessage("✅ Request submitted successfully");

        setForm({
          patientName: "",
          bloodGroup: "",
          hospital: "",
          city: "",
          attenderName: "",
          attenderPhone: "",
          urgency: "normal"
        });

      } catch {
        setMessage("❌ Failed to submit request");
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div className="container my-5" style={{ maxWidth: "700px" }}>
      <h3 className="text-danger text-center mb-4">
        Blood Request Form
      </h3>

      <div className="card shadow">
        <div className="card-body">

          {message && (
            <div className="alert alert-info">{message}</div>
          )}

          <form onSubmit={submit}>

            <input name="patientName" value={form.patientName} onChange={handleChange}
              className="form-control mb-2" placeholder="Patient Name" />

            <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
              className="form-control mb-2">
              <option value="">Blood Group</option>
              <option>A+</option><option>B+</option><option>O+</option>
              <option>AB+</option><option>A-</option><option>B-</option>
              <option>O-</option><option>AB-</option>
            </select>

            <input name="hospital" value={form.hospital} onChange={handleChange}
              className="form-control mb-2" placeholder="Hospital Name" />

            <input name="city" value={form.city} onChange={handleChange}
              className="form-control mb-2" placeholder="City" />

            <input name="attenderName" value={form.attenderName} onChange={handleChange}
              className="form-control mb-2" placeholder="Attender Name" />

            <input name="attenderPhone" value={form.attenderPhone} onChange={handleChange}
              className="form-control mb-2" placeholder="Attender Phone" />

            <select name="urgency" value={form.urgency} onChange={handleChange}
              className="form-control mb-3">
              <option value="normal">Normal</option>
              <option value="emergency">Emergency</option>
            </select>

            <button className="btn btn-danger w-100" disabled={loading}>
              {loading ? "Submitting..." : "Submit Request"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}