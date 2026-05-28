import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH REQUESTS
  const fetchRequests = async () => {

    try {

      setLoading(true);

      // 🔐 Get token
      const token = localStorage.getItem("token");

      // ❌ Not logged in
      if (!token) {
        window.location.href = "/admin-login";
        return;
      }

      // ✅ Protected API
      const res = await api.get("/admin/requests", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setRequests(res.data);

    } catch (err) {

      console.log(err);

      // 🔐 Token invalid / expired
      if (err.response?.status === 401) {

        alert("Session expired. Login again.");

        localStorage.removeItem("token");

        window.location.href = "/admin-login";

        return;
      }

      alert("Error loading requests");

    } finally {

      setLoading(false);

    }
  };

  // ✅ INITIAL LOAD
  useEffect(() => {
    fetchRequests();
  }, []);

  // ✅ UPDATE STATUS
 const updateStatus = async (id, status) => {

  try {

    // ✅ Get token
    const token = localStorage.getItem("token");

    // ✅ API call
    await api.post(
      `/admin/status/${id}`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // ✅ Refresh data
    fetchRequests();

  } catch (err) {

    console.log(err);

    alert(
      err.response?.data?.message ||
      "Update failed"
    );
  }
};
  // 📊 Stats
  const total = requests.length;

  const pending =
    requests.filter(r => r.status === "pending").length;

  const approved =
    requests.filter(r => r.status === "approved").length;

  const inProgress =
    requests.filter(r => r.status === "in_progress").length;

  const fulfilled =
    requests.filter(r => r.status === "fulfilled").length;

  return (
    <div className="container my-4">

      <h2 className="text-danger mb-4">
        Admin Dashboard
      </h2>

      {/* STATS */}
      <div className="row mb-4">

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h4>Total</h4>
            <h2>{total}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h4>Pending</h4>
            <h2 className="text-warning">{pending}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h4>In Progress</h4>
            <h2 className="text-primary">{inProgress}</h2>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h4>Fulfilled</h4>
            <h2 className="text-success">{fulfilled}</h2>
          </div>
        </div>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="alert alert-info">
          Loading...
        </div>
      )}

      {/* EMPTY */}
      {!loading && requests.length === 0 && (
        <div className="alert alert-warning">
          No requests found
        </div>
      )}

      {/* REQUESTS */}
      {!loading && requests.map((r) => (

        <div
          key={r._id}
          className={`card shadow-sm mb-3 ${
            r.urgency === "emergency"
              ? "border-danger"
              : ""
          }`}
        >

          <div className="card-body">

            {/* HEADER */}
            <div className="d-flex justify-content-between">

              <h5 className="text-danger">
                {r.patientName} ({r.bloodGroup})
              </h5>

              <span className={`badge ${
                r.urgency === "emergency"
                  ? "bg-danger"
                  : "bg-warning"
              }`}>
                {r.urgency}
              </span>

            </div>

            {/* DETAILS */}
            <p>🏥 {r.hospital}</p>

            <p>📍 {r.city}</p>

            <p>
              📞 {r.attenderName} - {r.attenderPhone}
            </p>

            {/* DONORS */}
            {r.acceptedDonors?.length > 0 && (
              <div className="mb-2">
                <strong>Accepted Donors:</strong>

                <ul>
                  {r.acceptedDonors.map((d, i) => (
                    <li key={i}>
                      📞 {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* STATUS */}
            <span className={`badge ${
              r.status === "fulfilled"
                ? "bg-success"
                : r.status === "in_progress"
                ? "bg-primary"
                : r.status === "approved"
                ? "bg-info"
                : "bg-secondary"
            }`}>
              {r.status}
            </span>

            {/* ACTIONS */}
            <div className="mt-3">

              {/* APPROVE */}
              {r.status === "pending" && (
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() =>
                    updateStatus(r._id, "approved")
                  }
                >
                  ✅ Approve
                </button>
              )}

              {/* FULFILLED */}
              {r.status !== "fulfilled" && (
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() =>
                    updateStatus(r._id, "fulfilled")
                  }
                >
                  ✔ Mark Fulfilled
                </button>
              )}

              {/* RESET */}
              {r.status !== "pending" && (
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() =>
                    updateStatus(r._id, "pending")
                  }
                >
                  🔄 Reset
                </button>
              )}

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}