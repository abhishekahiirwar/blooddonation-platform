import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function BloodRequest() {
  const [form, setForm] = useState({
    patientName: "",
    bloodGroup: "",
    units: 1,
    hospital: "",
    city: "",
    attenderName: "",
    attenderPhone: "",
    urgency: "high",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (
      !form.patientName.trim() ||
      !form.bloodGroup ||
      !form.hospital.trim() ||
      !form.city.trim() ||
      !form.attenderName.trim() ||
      !form.attenderPhone.trim()
    ) {
      return "All fields are required";
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(form.attenderPhone)) {
      return "Enter a valid 10-digit phone number";
    }

    if (Number(form.units) < 1) {
      return "Units required must be at least 1";
    }

    return null;
  };

  const sendRequest = async (location = null) => {
    try {
      setLoading(true);

      await api.post("/requests/create", {
        ...form,
        units: Number(form.units) || 1,
        location,
      });

      toast.success(
        "Blood request submitted successfully! It will appear once verified."
      );

      setForm({
        patientName: "",
        bloodGroup: "",
        units: 1,
        hospital: "",
        city: "",
        attenderName: "",
        attenderPhone: "",
        urgency: "high",
      });
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Failed to submit request"
      );
    } finally {
      setLoading(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();

    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    if (!navigator.geolocation) {
      sendRequest(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        sendRequest({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        toast.info(
          "Submitting without GPS pin (you can still share the hospital address)."
        );
        sendRequest(null);
      },
      { timeout: 6000 }
    );
  };

  return (
    <div className="container my-5">
      <div className="mx-auto" style={{ maxWidth: "750px" }}>
        {/* PAGE HEADER */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-danger">Blood Request Form</h2>
          <p className="text-muted">
            Submit patient and hospital details to connect with nearby donors
          </p>
        </div>

        {/* CARD */}
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4 p-md-5">
            <form onSubmit={submit}>
              <div className="row g-3">
                {/* PATIENT NAME */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Patient Name</label>
                  <input
                    type="text"
                    name="patientName"
                    value={form.patientName}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter patient name"
                  />
                </div>

                {/* BLOOD GROUP */}
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Blood Group</label>
                  <select
                    name="bloodGroup"
                    value={form.bloodGroup}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                {/* UNITS REQUIRED */}
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Units Needed</label>
                  <input
                    type="number"
                    name="units"
                    min="1"
                    max="20"
                    value={form.units}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* HOSPITAL */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Hospital Name</label>
                  <input
                    type="text"
                    name="hospital"
                    value={form.hospital}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter hospital name"
                  />
                </div>

                {/* CITY */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">City</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter city"
                  />
                </div>

                {/* ATTENDER NAME */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Attender Name</label>
                  <input
                    type="text"
                    name="attenderName"
                    value={form.attenderName}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter attender name"
                  />
                </div>

                {/* ATTENDER PHONE */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Attender Phone</label>
                  <input
                    type="tel"
                    name="attenderPhone"
                    value={form.attenderPhone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter 10-digit number"
                    maxLength="10"
                  />
                </div>

                {/* URGENCY */}
                <div className="col-12">
                  <label className="form-label fw-semibold">Urgency Level</label>
                  <select
                    name="urgency"
                    value={form.urgency}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="emergency">
                      Emergency (Immediate — within hours)
                    </option>
                    <option value="high">High (Within 24 hours)</option>
                    <option value="medium">Medium (Within 2–3 days)</option>
                    <option value="normal">Normal (Scheduled)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-danger w-100 mt-4 py-2 fw-semibold"
                disabled={loading}
              >
                {loading ? "Submitting Request..." : "Submit Blood Request"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
