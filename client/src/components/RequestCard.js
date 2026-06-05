import React from "react";

export default function RequestCard({
  request,
  onApprove,
  onFulfill,
  onAccept,
  onComplete,
}) {
  // STATUS COLORS
  const getStatusBadge = () => {
    switch (request.status) {
      case "pending":
        return "warning";

      case "approved":
        return "primary";

      case "in_progress":
        return "info";

      case "completed":
        return "warning";

      case "fulfilled":
        return "success";

      default:
        return "secondary";
    }
  };

  // URGENCY COLORS
  const getUrgencyBadge = () => {
    switch (request.urgency?.toLowerCase()) {
      case "emergency":
        return "danger";

      case "high":
        return "warning";

      case "medium":
        return "info";

      case "normal":
        return "secondary";

      default:
        return "secondary";
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-4 request-card">
      <div className="card-body p-4">
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <h5 className="fw-bold text-danger mb-1">{request.patientName}</h5>

            <p className="text-muted mb-1">🏥 {request.hospital}</p>

            <p className="text-muted mb-0">📍 {request.city}</p>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            {/* STATUS */}
            <span
              className={`badge bg-${getStatusBadge()} px-3 py-2`}
              style={{
                fontSize: "0.8rem",
                borderRadius: "8px",
              }}
            >
              {request.status?.replace("_", " ").toUpperCase()}
            </span>

            {/* URGENCY */}
            <span
              className={`badge bg-${getUrgencyBadge()} px-3 py-2`}
              style={{
                fontSize: "0.8rem",
                borderRadius: "8px",
              }}
            >
              {request.urgency?.toUpperCase()}
            </span>
          </div>
        </div>

        <hr />

        {/* DETAILS */}
        <div className="row g-3">
          <div className="col-md-6">
            <p className="mb-2">
              <strong>Blood Group:</strong>{" "}
              <span className="text-danger fw-bold">{request.bloodGroup}</span>
            </p>

            <p className="mb-2">
              <strong>Attender:</strong> {request.attenderName}
            </p>

            <p className="mb-2">
              <strong>Contact:</strong> {request.attenderPhone}
            </p>
          </div>

          <div className="col-md-6">
            <p className="mb-2">
              <strong>Location:</strong>
            </p>

            {request.location?.lat && request.location?.lng ? (
              <a
                href={`https://www.google.com/maps?q=${request.location.lat},${request.location.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-danger btn-sm"
              >
                📍 Open Map
              </a>
            ) : (
              <span className="text-muted">Location not available</span>
            )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="d-flex gap-2 flex-wrap mt-4">
          {/* APPROVE */}
          {onApprove && request.status === "pending" && (
            <button
              className="btn btn-success"
              onClick={() => onApprove(request._id)}
            >
              ✅ Approve
            </button>
          )}

          {/* ACCEPT */}
          {onAccept && request.status === "approved" && (
            <button
              className="btn btn-primary"
              onClick={() => onAccept(request._id)}
            >
              Accept Request
            </button>
          )}

          {/* COMPLETE DONATION */}
          {onComplete && request.status === "in_progress" && (
            <button
              className="btn btn-warning"
              onClick={() => onComplete(request._id)}
            >
              Donation Completed
            </button>
          )}

          {/* WAITING FOR ADMIN */}
          {request.status === "completed" && (
            <button className="btn btn-secondary" disabled>
              Waiting For Admin Verification
            </button>
          )}

          {/* FULFILL */}
          {onFulfill && request.status !== "fulfilled" && (
            <button
              className="btn btn-dark"
              onClick={() => onFulfill(request._id)}
            >
              Mark Fulfilled
            </button>
          )}
        </div>
      </div>

      {/* HOVER EFFECT */}
      <style>
        {`
          .request-card {
            transition: all 0.3s ease;
            border-radius: 14px;
          }

          .request-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.12);
          }
        `}
      </style>
    </div>
  );
}
