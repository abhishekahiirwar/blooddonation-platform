import React from "react";

export default function RequestCard({
  request,
  onApprove,
  onFulfill,
  onAccept,
  onComplete,
}) {
  const getStatusBadge = () => {
    switch (request.status) {
      case "pending":
        return "warning text-dark";
      case "approved":
        return "primary";
      case "in_progress":
        return "info text-dark";
      case "completed":
        return "warning text-dark";
      case "fulfilled":
        return "success";
      default:
        return "secondary";
    }
  };

  const getUrgencyBadge = () => {
    switch (request.urgency?.toLowerCase()) {
      case "emergency":
        return "danger";
      case "high":
        return "warning text-dark";
      case "medium":
        return "info text-dark";
      default:
        return "secondary";
    }
  };

  const formatDateTime = (dateValue) => {
    if (!dateValue) return "Date unavailable";
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return "Date unavailable";
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getTimeAgo = (dateValue) => {
    if (!dateValue) return "";
    const diffMs = Date.now() - new Date(dateValue).getTime();
    if (Number.isNaN(diffMs) || diffMs < 0) return "";
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const requestedAt = formatDateTime(request.createdAt);
  const timeAgo = getTimeAgo(request.createdAt);

  const mapsLink =
    request.location?.lat && request.location?.lng
      ? `https://www.google.com/maps?q=${request.location.lat},${request.location.lng}`
      : null;

  const whatsappMessage = encodeURIComponent(
    `🚨 *URGENT BLOOD NEEDED (${request.bloodGroup})*\n` +
      `Patient: ${request.patientName}\n` +
      `Units Required: ${request.units || 1}\n` +
      `Hospital: ${request.hospital}, ${request.city}\n` +
      `Requested: ${requestedAt}\n` +
      `Contact: ${request.attenderName} (${request.attenderPhone})\n` +
      (mapsLink ? `Map: ${mapsLink}\n` : "") +
      `Please share or reach out if you can help!`
  );

  return (
    <div
      className={`card border-0 shadow-sm mb-4 request-card ${
        request.urgency?.toLowerCase() === "emergency"
          ? "border-start border-danger border-4"
          : ""
      }`}
    >
      <div className="card-body p-4">
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
          <div className="d-flex align-items-center gap-3">
            {/* PROMINENT BLOOD GROUP BADGE */}
            <div
              className="rounded-3 bg-danger text-white fw-bold d-flex align-items-center justify-content-center shadow-sm"
              style={{ width: "56px", height: "56px", fontSize: "1.25rem" }}
            >
              {request.bloodGroup}
            </div>
            <div>
              <h5 className="fw-bold mb-1">{request.patientName}</h5>
              <p className="text-muted mb-0 small">
                🏥 {request.hospital} &bull; 📍 {request.city}
              </p>
              <p className="text-muted mb-0 small mt-1">
                🕒 {requestedAt}
                {timeAgo && (
                  <span className="badge bg-light text-dark border ms-2">
                    {timeAgo}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="d-flex gap-2 flex-wrap">
            <span className={`badge bg-${getStatusBadge()} px-3 py-2`}>
              {request.status?.replace("_", " ").toUpperCase()}
            </span>
            <span className={`badge bg-${getUrgencyBadge()} px-3 py-2`}>
              {request.urgency?.toUpperCase()}
            </span>
          </div>
        </div>

        <hr className="my-3" />

        {/* DETAILS */}
        <div className="row g-3 align-items-center">
          <div className="col-md-6 small">
            <p className="mb-1">
              <strong>Units Needed:</strong> {request.units || 1}
            </p>
            <p className="mb-1">
              <strong>Attender:</strong> {request.attenderName}
            </p>
            <p className="mb-0">
              <strong>Contact:</strong> {request.attenderPhone}
            </p>
          </div>

          <div className="col-md-6 d-flex gap-2 flex-wrap justify-content-md-end">
            {request.attenderPhone && (
              <a
                href={`tel:${request.attenderPhone}`}
                className="btn btn-outline-danger btn-sm"
              >
                📞 Call
              </a>
            )}
            <a
              href={`https://wa.me/?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-success btn-sm"
            >
              💬 Share on WhatsApp
            </a>
            {mapsLink && (
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-secondary btn-sm"
              >
                📍 Map
              </a>
            )}
          </div>
        </div>

        {/* WORKFLOW ACTIONS */}
        {(onApprove ||
          onAccept ||
          onComplete ||
          onFulfill ||
          request.status === "completed") && (
          <div className="d-flex gap-2 flex-wrap mt-3 pt-3 border-top">
            {onApprove && request.status === "pending" && (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onApprove(request._id)}
              >
                ✅ Approve Request
              </button>
            )}

            {onAccept && request.status === "approved" && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onAccept(request._id)}
              >
                I Can Donate
              </button>
            )}

            {onComplete && request.status === "in_progress" && (
              <button
                className="btn btn-warning btn-sm"
                onClick={() => onComplete(request._id)}
              >
                Mark Donation Completed
              </button>
            )}

            {request.status === "completed" && (
              <button className="btn btn-secondary btn-sm" disabled>
                Waiting For Admin Verification
              </button>
            )}

            {onFulfill && request.status !== "fulfilled" && (
              <button
                className="btn btn-dark btn-sm"
                onClick={() => onFulfill(request._id)}
              >
                Mark Fulfilled
              </button>
            )}
          </div>
        )}
      </div>

      <style>
        {`
          .request-card {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
            border-radius: 14px;
          }
          .request-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          }
        `}
      </style>
    </div>
  );
}
