import { useEffect, useState, useCallback } from "react";
import api from "../services/api";
import RequestCard from "../components/RequestCard";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

export default function DonorDashboard() {
  const [requests, setRequests] = useState([]);
  const [city, setCity] = useState("");
  const [donorBloodGroup, setDonorBloodGroup] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (city.trim()) params.city = city.trim();
      if (donorBloodGroup) params.donorBloodGroup = donorBloodGroup;

      const res = await api.get("/requests/public", { params });
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load blood requests");
    } finally {
      setLoading(false);
    }
  }, [city, donorBloodGroup]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRequests();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchRequests]);

  const acceptRequest = async (id) => {
    try {
      await api.post(`/requests/accept/${id}`);
      toast.success("Request accepted! Please contact the attender promptly.");
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to accept request");
    }
  };

  const completeDonation = async (id) => {
    try {
      await api.post(`/requests/complete/${id}`);
      toast.success("Donation marked completed. Thank you for saving a life!");
      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update donation");
    }
  };

  const clearFilters = () => {
    setCity("");
    setDonorBloodGroup("");
  };

  return (
    <div className="container my-4">
      {/* PAGE HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="fw-bold text-danger mb-1">Available Blood Requests</h2>
          <p className="text-muted mb-0">
            Emergency requests are automatically prioritized at the top
          </p>
        </div>
        {(city || donorBloodGroup) && (
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* FILTER SECTION */}
      <div className="card shadow-sm border-0 mb-4 rounded-3">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-semibold text-muted mb-1">
                Filter by City
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Search by city (e.g., Bhopal, Indore)..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-semibold text-muted mb-1">
                Show Requests Compatible With My Blood Group
              </label>
              <select
                className="form-select"
                value={donorBloodGroup}
                onChange={(e) => setDonorBloodGroup(e.target.value)}
              >
                <option value="">All Blood Groups</option>
                <option value="O-">O- (Universal Donor — shows all)</option>
                <option value="O+">O+ (can donate to O+, A+, B+, AB+)</option>
                <option value="A-">A- (can donate to A-, A+, AB-, AB+)</option>
                <option value="A+">A+ (can donate to A+, AB+)</option>
                <option value="B-">B- (can donate to B-, B+, AB-, AB+)</option>
                <option value="B+">B+ (can donate to B+, AB+)</option>
                <option value="AB-">AB- (can donate to AB-, AB+)</option>
                <option value="AB+">AB+ (can donate to AB+)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      {loading ? (
        <Loader text="Loading blood requests..." />
      ) : (
        <>
          <div className="mb-3">
            <p className="text-muted fw-semibold small mb-0">
              {requests.length} active request(s) found
            </p>
          </div>

          {requests.length === 0 ? (
            <div className="alert alert-warning text-center shadow-sm">
              No matching blood requests found. Try clearing your filters.
            </div>
          ) : (
            requests.map((req) => (
              <RequestCard
                key={req._id}
                request={req}
                onAccept={acceptRequest}
                onComplete={completeDonation}
              />
            ))
          )}
        </>
      )}
    </div>
  );
}
