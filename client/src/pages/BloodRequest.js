import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function BloodRequest() {
  // FORM STATE
  const [form, setForm] = useState({
    patientName: "",
    bloodGroup: "",
    hospital: "",
    city: "",
    attenderName: "",
    attenderPhone: "",
    urgency: "normal",
  });

  // UI STATE
  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // VALIDATION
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
      return "Enter valid 10-digit phone number";
    }

    return null;
  };

  // SUBMIT FORM
  const submit = (e) => {
    e.preventDefault();

    const error = validate();

    if (error) {
      toast.error(error);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          setLoading(true);

          await api.post("/requests/create", {
            ...form,
            location: {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            },
          });

          toast.success(
            "Blood request submitted successfully"
          );

          // RESET FORM
          setForm({
            patientName: "",
            bloodGroup: "",
            hospital: "",
            city: "",
            attenderName: "",
            attenderPhone: "",
            urgency: "normal",
          });

        } catch (err) {
          console.log(err);

          toast.error(
            err.response?.data?.message ||
            "Failed to submit request"
          );
        } finally {
          setLoading(false);
        }
      },

      () => {
        toast.error(
          "Location access denied. Please allow location permission."
        );
      }
    );
  };

  return (
    <div className="container my-5">
      <div
        className="mx-auto"
        style={{
          maxWidth: "750px",
        }}
      >
        {/* PAGE HEADER */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-danger">
            Blood Request Form
          </h2>

          <p className="text-muted">
            Submit blood requirement details for patients in need
          </p>
        </div>

        {/* CARD */}
        <div className="card border-0 shadow-lg">
          <div className="card-body p-4 p-md-5">
            {/* FORM */}
            <form onSubmit={submit}>
              <div className="row g-3">
                {/* PATIENT NAME */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Patient Name
                  </label>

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
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Blood Group
                  </label>

                  <select
                    name="bloodGroup"
                    value={form.bloodGroup}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">
                      Select Blood Group
                    </option>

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

                {/* HOSPITAL */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Hospital Name
                  </label>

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
                  <label className="form-label fw-semibold">
                    City
                  </label>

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
                  <label className="form-label fw-semibold">
                    Attender Name
                  </label>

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
                  <label className="form-label fw-semibold">
                    Attender Phone
                  </label>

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
                  <label className="form-label fw-semibold">
                    Urgency Level
                  </label>

                  <select
                    name="urgency"
                    value={form.urgency}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="normal">
                      Normal
                    </option>

                    <option value="emergency">
                      Emergency
                    </option>
                  </select>
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="btn btn-danger w-100 mt-4 py-2 fw-semibold"
                disabled={loading}
              >
                {loading
                  ? "Submitting Request..."
                  : "Submit Blood Request"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}