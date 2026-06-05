import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function DonorRegister() {
  // FORM STATE
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    city: "",
    phone: "",
    lastDonationDate: "",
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
      !form.name.trim() ||
      !form.bloodGroup ||
      !form.city.trim() ||
      !form.phone.trim()
    ) {
      return "All fields are required";
    }

    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(form.phone)) {
      return "Enter valid 10-digit phone number";
    }

    return null;
  };

  // SUBMIT FORM
  const submit = async (e) => {
    e.preventDefault();

    const error = validate();

    if (error) {
      toast.error(error);
      return;
    }

    try {
      setLoading(true);

      // API CALL
      await api.post("/donors/register", form);

      // SUCCESS MESSAGE
      toast.success(
        "Registered successfully. Thank you for becoming a donor ❤️"
      );

      // RESET FORM
      setForm({
        name: "",
        bloodGroup: "",
        city: "",
        phone: "",
        lastDonationDate: "",
      });

    } catch (err) {
      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Something went wrong"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div
        className="mx-auto"
        style={{
          maxWidth: "700px",
        }}
      >
        {/* HEADER */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-success">
            Become a Blood Donor
          </h2>

          <p className="text-muted">
            Register yourself and help save lives
          </p>
        </div>

        {/* CARD */}
        <div className="card border-0 shadow-lg">
          <div className="card-body p-4 p-md-5">
            {/* FORM */}
            <form onSubmit={submit}>
              <div className="row g-3">
                {/* FULL NAME */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter full name"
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

                {/* PHONE */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter 10-digit number"
                    maxLength="10"
                  />
                </div>

                {/* LAST DONATION DATE */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Last Donation Date
                  </label>

                  <input
                    type="date"
                    name="lastDonationDate"
                    value={form.lastDonationDate}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="btn btn-success w-100 mt-4 py-2 fw-semibold"
                disabled={loading}
              >
                {loading
                  ? "Registering..."
                  : "Register as Donor"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}