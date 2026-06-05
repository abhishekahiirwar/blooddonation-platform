import { useEffect, useState } from "react";
import api from "../services/api";
import Loader from "../components/Loader";
import RequestCard from "../components/RequestCard";
import { toast } from "react-toastify";

export default function AdminDashboard() {

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] =
    useState("");

  // FETCH REQUESTS
  const fetchRequests = async () => {

    try {

      setLoading(true);

      const token =
        localStorage.getItem("token");

      if (!token) {

        window.location.href =
          "/admin-login";

        return;
      }

      const res =
        await api.get("/admin/requests");

      setRequests(res.data);

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to load requests"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // UPDATE STATUS
  const updateStatus = async (
    id,
    status
  ) => {

    try {

      setActionLoading(id + status);

      await api.post(
        `/admin/status/${id}`,
        { status }
      );

      toast.success(
        `Status changed to ${status.replace(
          "_",
          " "
        )}`
      );

      await fetchRequests();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Status update failed"
      );

    } finally {

      setActionLoading("");

    }
  };

  // STATISTICS
  const total = requests.length;

  const pending =
    requests.filter(
      (r) => r.status === "pending"
    ).length;

  const inProgress =
    requests.filter(
      (r) => r.status === "in_progress"
    ).length;

  const completed =
    requests.filter(
      (r) => r.status === "completed"
    ).length;

  const fulfilled =
    requests.filter(
      (r) => r.status === "fulfilled"
    ).length;

  if (loading) {

    return (
      <Loader text="Loading admin dashboard..." />
    );

  }

  return (
    <div className="container my-4">

      {/* HEADER */}
      <div className="mb-4">

        <h2 className="fw-bold text-danger">
          Admin Dashboard
        </h2>

        <p className="text-muted mb-0">
          Manage and monitor blood requests
        </p>

      </div>

      {/* STATS */}
      <div className="row g-3 mb-4">

        {/* TOTAL */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">

              <h6 className="text-muted">
                Total Requests
              </h6>

              <h2 className="fw-bold text-dark">
                {total}
              </h2>

            </div>
          </div>
        </div>

        {/* PENDING */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">

              <h6 className="text-muted">
                Pending
              </h6>

              <h2 className="fw-bold text-warning">
                {pending}
              </h2>

            </div>
          </div>
        </div>

        {/* IN PROGRESS */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">

              <h6 className="text-muted">
                In Progress
              </h6>

              <h2 className="fw-bold text-primary">
                {inProgress}
              </h2>

            </div>
          </div>
        </div>

        {/* COMPLETED */}
        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">

              <h6 className="text-muted">
                Completed
              </h6>

              <h2 className="fw-bold text-warning">
                {completed}
              </h2>

            </div>
          </div>
        </div>

      </div>

      {/* SECOND ROW */}
      <div className="row g-3 mb-4">

        <div className="col-md-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">

              <h6 className="text-muted">
                Fulfilled
              </h6>

              <h2 className="fw-bold text-success">
                {fulfilled}
              </h2>

            </div>
          </div>
        </div>

      </div>

      {/* EMPTY */}
      {requests.length === 0 ? (

        <div className="alert alert-warning text-center">
          No blood requests found
        </div>

      ) : (

        <>
          <div className="mb-3">

            <p className="text-muted fw-semibold">
              {requests.length}
              {" "}
              request(s) available
            </p>

          </div>

          {requests.map((req) => (

            <div key={req._id}>

              <RequestCard
                request={req}
              />

              <div className="d-flex flex-wrap gap-2 mb-4">

                {/* APPROVE */}
                {req.status ===
                  "pending" && (

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      updateStatus(
                        req._id,
                        "approved"
                      )
                    }
                    disabled={
                      actionLoading ===
                      req._id + "approved"
                    }
                  >
                    {
                      actionLoading ===
                      req._id + "approved"
                        ? "Approving..."
                        : "✅ Approve"
                    }
                  </button>

                )}

                {/* IN PROGRESS */}
                {req.status ===
                  "in_progress" && (

                  <button
                    className="btn btn-info btn-sm"
                    disabled
                  >
                    Donation In Progress
                  </button>

                )}

                {/* COMPLETED */}
                {req.status ===
                  "completed" && (

                  <>
                    <button
                      className="btn btn-warning btn-sm"
                      disabled
                    >
                      Awaiting Verification
                    </button>

                    <button
                      className="btn btn-success btn-sm"
                      onClick={() =>
                        updateStatus(
                          req._id,
                          "fulfilled"
                        )
                      }
                      disabled={
                        actionLoading ===
                        req._id +
                          "fulfilled"
                      }
                    >
                      {
                        actionLoading ===
                        req._id +
                          "fulfilled"
                          ? "Verifying..."
                          : "✅ Verify & Close"
                      }
                    </button>
                  </>

                )}

                {/* FULFILLED */}
                {req.status ===
                  "fulfilled" && (

                  <button
                    className="btn btn-success btn-sm"
                    disabled
                  >
                    Request Closed
                  </button>

                )}

                {/* RESET */}
                {req.status !==
                  "pending" && (

                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() =>
                      updateStatus(
                        req._id,
                        "pending"
                      )
                    }
                    disabled={
                      actionLoading ===
                      req._id + "pending"
                    }
                  >
                    {
                      actionLoading ===
                      req._id + "pending"
                        ? "Resetting..."
                        : "Reset to Pending"
                    }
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