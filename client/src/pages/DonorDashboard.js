import { useEffect, useState } from "react";
import api from "../services/api";
import RequestCard from "../components/RequestCard";

export default function DonorDashboard() {

  const [requests, setRequests] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [city, setCity] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");

  const [loading, setLoading] = useState(true);

  // ✅ FETCH PUBLIC REQUESTS
  const fetchRequests = async () => {
    try {

      setLoading(true);

      // ✅ PUBLIC API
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

  // ✅ INITIAL LOAD
  useEffect(() => {
    fetchRequests();
  }, []);

  // ✅ FILTER LOGIC
  useEffect(() => {

    let data = requests;

    // 📍 Filter by city
    if (city) {
      data = data.filter((r) =>
        r.city?.toLowerCase().includes(city.toLowerCase())
      );
    }

    // 🩸 Filter by blood group
    if (bloodGroup) {
      data = data.filter(
        (r) => r.bloodGroup === bloodGroup
      );
    }

    setFiltered(data);

  }, [city, bloodGroup, requests]);

  return (
    <div className="container my-4">

      {/* TITLE */}
      <h3 className="mb-4 text-danger">
        Available Blood Requests
      </h3>

      {/* FILTERS */}
      <div className="row mb-4">

        {/* CITY FILTER */}
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Filter by city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        {/* BLOOD GROUP FILTER */}
        <div className="col-md-6 mb-2">
          <select
            className="form-control"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="">
              All Blood Groups
            </option>

            <option>A+</option>
            <option>A-</option>

            <option>B+</option>
            <option>B-</option>

            <option>O+</option>
            <option>O-</option>

            <option>AB+</option>
            <option>AB-</option>
          </select>
        </div>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="alert alert-info">
          Loading requests...
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && filtered.length === 0 && (
        <div className="alert alert-warning text-center">
          No matching requests found
        </div>
      )}

      {/* REQUEST LIST */}
      {!loading &&
        filtered.map((req) => (
          <RequestCard
            key={req._id}
            request={req}
            refresh={fetchRequests}
          />
        ))}

    </div>
  );
}