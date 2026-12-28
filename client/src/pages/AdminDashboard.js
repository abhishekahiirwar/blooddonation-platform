import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import RequestCard from "../components/RequestCard";
import { toast } from "react-toastify";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [citySearch, setCitySearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/admin-login");
        return;
      }

      const res = await api.get("/admin/requests");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/admin-login");
        return;
      }
      toast.error(err.response?.data?.message || "Failed to load requests");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const updateStatus = async (id, status) => {
    try {
      setActionLoading(id + status);
      await api.post(`/admin/status/${id}`, { status });
      toast.success(`Status updated to ${status.replace("_", " ")}`);
      await fetchRequests();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Status update failed");
    } finally {
      setActionLoading("");
    }
  };

  // STATISTICS
  const total = requests.length;
  const pending = requests.filter((r) => r.status === "pending").length;
  const inProgress = requests.filter((r) => r.status === "in_progress").length;
  const completed = requests.filter((r) => r.status === "completed").length;
  const fulfilled = requests.filter((r) => r.status === "fulfilled").length;

  // FILTERED LIST
  const filteredRequests = requests.filter((r) => {
    const matchesStatus = statusFilter === "all" || r.status === statusFilter;
    const matchesCity =
      !citySearch.trim() ||
      r.city?.toLowerCase().includes(citySearch.trim().toLowerCase());
    return matchesStatus && matchesCity;
  });

  if (loading) {
    return <Loader text="Loading admin dashboard..." />;
  }

  return (
    <div className="container my-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="fw-bold text-danger mb-1">Admin Dashboard</h2>
          <p className="text-muted mb-0">
            Verify, monitor, and close emergency blood requests
          </p>
        </div>
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={fetchRequests}
        >
          ↻ Refresh
        </button>
      </div>

      {/* STATS ROW (ALL 5 CLEANLY ALIGNED) */}
      <div className="row row-cols-2 row-cols-md-5 g-3 mb-4">
        <div className="col">
          <div className="card border-0 shadow-sm h-100 rounded-3">
            <div className="card-body text-center py-3">
              <div className="text-muted small fw-semibold">Total</div>
              <h3 className="fw-bold text-dark mb-0">{total}</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card border-0 shadow-sm h-100 rounded-3">
            <div className="card-body text-center py-3">
              <div className="text-muted small fw-semibold">Pending</div>
              <h3 className="fw-bold text-warning mb-0">{pending}</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card border-0 shadow-sm h-100 rounded-3">
            <div className="card-body text-center py-3">
              <div className="text-muted small fw-semibold">In Progress</div>
              <h3 className="fw-bold text-primary mb-0">{inProgress}</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card border-0 shadow-sm h-100 rounded-3">
            <div className="card-body text-center py-3">
              <div className="text-muted small fw-semibold">Completed</div>
              <h3 className="fw-bold text-info mb-0">{completed}</h3>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card border-0 shadow-sm h-100 rounded-3">
            <div className="card-body text-center py-3">
              <div className="text-muted small fw-semibold">Fulfilled</div>
              <h3 className="fw-bold text-success mb-0">{fulfilled}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="card border-0 shadow-sm rounded-3 mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-md-7 d-flex flex-wrap gap-2">
              {["all", "pending", "approved", "in_progress", "completed", "fulfilled"].map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    className={`btn btn-sm ${
                      statusFilter === status
                        ? "btn-danger"
                        : "btn-outline-secondary"
                    }`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status.replace("_", " ").toUpperCase()}
                  </button>
                )
              )}
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Filter by city..."
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* REQUEST LIST */}
      {filteredRequests.length === 0 ? (
        <div className="alert alert-warning text-center shadow-sm">
          No blood requests match the selected filter
        </div>
      ) : (
        <>
          <p className="text-muted fw-semibold small mb-3">
            Showing {filteredRequests.length} request(s)
          </p>

          {filteredRequests.map((req) => (
            <div key={req._id} className="mb-4">
              <RequestCard request={req} />

              {/* ACCEPTED DONORS INFO */}
              {req.acceptedDonors?.length > 0 && (
                <div className="alert alert-info py-2 px-3 small mb-2">
                  <strong>Accepted Donor(s):</strong>{" "}
                  {req.acceptedDonors
                    .map((d) =>
                      typeof d === "string"
                        ? d
                        : `${d.name} (${d.phone})`
                    )
                    .join(", ")}
                </div>
              )}

              {/* ADMIN ACTIONS */}
              <div className="d-flex flex-wrap gap-2">
                {req.status === "pending" && (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => updateStatus(req._id, "approved")}
                    disabled={actionLoading === req._id + "approved"}
                  >
                    {actionLoading === req._id + "approved"
                      ? "Approving..."
                      : "✅ Approve Request"}
                  </button>
                )}

                {req.status === "completed" && (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => updateStatus(req._id, "fulfilled")}
                    disabled={actionLoading === req._id + "fulfilled"}
                  >
                    {actionLoading === req._id + "fulfilled"
                      ? "Verifying..."
                      : "✅ Verify & Close"}
                  </button>
                )}

                {req.status === "fulfilled" && (
                  <button className="btn btn-outline-success btn-sm" disabled>
                    Request Closed
                  </button>
                )}

                {req.status !== "pending" && (
                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() => updateStatus(req._id, "pending")}
                    disabled={actionLoading === req._id + "pending"}
                  >
                    {actionLoading === req._id + "pending"
                      ? "Resetting..."
                      : "Reset to Pending"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
