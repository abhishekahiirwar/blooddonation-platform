import { useEffect, useState } from "react";
import api from "../services/api";
import RequestCard from "../components/RequestCard";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

export default function DonorDashboard() {
  // REQUEST STATES
  const [requests, setRequests] = useState([]);
  const [filtered, setFiltered] = useState([]);

  // FILTER STATES
  const [city, setCity] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");

  // LOADING STATE
  const [loading, setLoading] = useState(true);

  // FETCH REQUESTS
  const fetchRequests = async () => {
    try {
      setLoading(true);

      // PUBLIC API
      const res = await api.get("/requests/public");

      setRequests(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.log(err);

      alert("Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  const acceptRequest = async (id) => {
    try {
      await api.post(`/requests/accept/${id}`);

      toast.success("Request accepted");

      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to accept request");
    }
  };

  const completeDonation = async (id) => {
    try {
      await api.post(`/requests/complete/${id}`);

      toast.success("Donation marked completed");

      fetchRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update donation");
    }
  };

  // INITIAL FETCH
  useEffect(() => {
    fetchRequests();
  }, []);

  // FILTER LOGIC
  useEffect(() => {
    let data = [...requests];

    // FILTER BY CITY
    if (city) {
      data = data.filter((r) =>
        r.city?.toLowerCase().includes(city.toLowerCase()),
      );
    }

    // FILTER BY BLOOD GROUP
    if (bloodGroup) {
      data = data.filter((r) => r.bloodGroup === bloodGroup);
    }

    setFiltered(data);
  }, [city, bloodGroup, requests]);

  // LOADER
  if (loading) {
    return <Loader text="Loading blood requests..." />;
  }

  return (
    <div className="container my-4">
      {/* PAGE HEADER */}
      <div className="mb-4">
        <h2 className="fw-bold text-danger">Available Blood Requests</h2>

        <p className="text-muted mb-0">Find and help patients in need</p>
      </div>

      {/* FILTER SECTION */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row g-3">
            {/* CITY FILTER */}
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Search by city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            {/* BLOOD GROUP FILTER */}
            <div className="col-md-6">
              <select
                className="form-select"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                <option value="">All Blood Groups</option>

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
          </div>
        </div>
      </div>

      {/* RESULTS COUNT */}
      <div className="mb-3">
        <p className="text-muted fw-semibold">
          {filtered.length} request(s) found
        </p>
      </div>

      {/* EMPTY STATE */}
      {filtered.length === 0 ? (
        <div className="alert alert-warning text-center shadow-sm">
          No matching blood requests found
        </div>
      ) : (
        /* REQUEST LIST */
        filtered.map((req) => (
          <RequestCard
            key={req._id}
            request={req}
            onAccept={acceptRequest}
            onComplete={completeDonation}
          />
        ))
      )}
    </div>
  );
}
