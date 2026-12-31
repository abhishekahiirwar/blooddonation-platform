import { useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function DonorRegister() {
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    city: "",
    phone: "",
    lastDonationDate: "",
  });

  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (
      !form.name.trim() ||
      !form.bloodGroup ||
      !form.city.trim() ||
      !form.phone.trim()
    ) {
      return "All required fields must be filled";
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(form.phone)) {
      return "Enter a valid 10-digit phone number";
    }

    return null;
  };

  const submit = async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/donors/register", {
        ...form,
        lastDonationDate: form.lastDonationDate || null,
      });

      if (res.data?.eligibleNow === false) {
        toast.info(
          "Registered! Since you donated recently, you'll be shown as eligible after the 90-day cooldown."
        );
      } else {
        toast.success(
          "Registered successfully. Thank you for becoming a donor ❤️"
        );
      }

      setForm({
        name: "",
        bloodGroup: "",
        city: "",
        phone: "",
        lastDonationDate: "",
      });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="mx-auto" style={{ maxWidth: "700px" }}>
        {/* HEADER */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-success">Become a Blood Donor</h2>
          <p className="text-muted">
            Register once and help save lives in your city
          </p>
        </div>

        {/* CARD */}
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4 p-md-5">
            <form onSubmit={submit}>
              <div className="row g-3">
                {/* FULL NAME */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Full Name</label>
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
                  <label className="form-label fw-semibold">Blood Group</label>
                  <select
                    name="bloodGroup"
                    value={form.bloodGroup}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select Blood Group</option>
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

                {/* PHONE */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Phone Number</label>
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
                    Last Donation Date{" "}
                    <span className="text-muted fw-normal small">(Optional)</span>
                  </label>
                  <input
                    type="date"
                    name="lastDonationDate"
                    value={form.lastDonationDate}
                    onChange={handleChange}
                    max={today}
                    className="form-control"
                  />
                  <div className="form-text">
                    Leave blank if you haven't donated before. Donors are
                    eligible again 90 days after their last whole blood
                    donation.
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success w-100 mt-4 py-2 fw-semibold"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register as Donor"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
