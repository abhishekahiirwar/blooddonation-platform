import api from "../services/api";

export default function RequestCard({ request, refresh }) {

  const handleAccept = async () => {
    const confirm = window.confirm("Are you sure you want to accept?");
    if (!confirm) return;

    const phone = prompt("Enter your registered phone number:");
    if (!phone) return;

    try {
      await api.post(`/requests/accept/${request._id}`, {
        donorPhone: phone
      });

      alert("✅ Request accepted");
      refresh();
    } catch {
      alert("❌ Failed to accept request");
    }
  };

  const openMap = () => {
    if (request.location?.lat) {
      window.open(
        `https://www.google.com/maps?q=${request.location.lat},${request.location.lng}`
      );
    } else {
      alert("Location not available");
    }
  };

  return (
    <div className={`card mb-3 shadow-sm ${
      request.urgency === "emergency" ? "border-danger" : ""
    }`}>
      <div className="card-body">

        {/* HEADER */}
        <div className="d-flex justify-content-between">
          <h5 className="text-danger">
            {request.patientName} ({request.bloodGroup})
          </h5>

          <span className={`badge ${
            request.urgency === "emergency" ? "bg-danger" : "bg-warning"
          }`}>
            {request.urgency}
          </span>
        </div>

        {/* DETAILS */}
        <p className="mb-1">🏥 {request.hospital}</p>
        <p className="mb-1">📍 {request.city}</p>

        {/* STATUS */}
        <span className={`badge ${
          request.status === "fulfilled"
            ? "bg-success"
            : request.status === "in_progress"
            ? "bg-primary"
            : "bg-secondary"
        }`}>
          {request.status}
        </span>

        {/* CONTACT */}
        {request.status === "in_progress" && (
          <p className="text-success mt-2">
            📞 {request.attenderName} - {request.attenderPhone}
          </p>
        )}

        {/* ACTIONS */}
        <div className="mt-3">
          
          <button
            className="btn btn-outline-primary btn-sm me-2"
            onClick={openMap}
          >
            📍 View Location
          </button>

          {request.status === "pending" && (
            <button
              className="btn btn-danger btn-sm"
              onClick={handleAccept}
            >
              🩸 I Can Donate
            </button>
          )}

        </div>

      </div>
    </div>
  );
}