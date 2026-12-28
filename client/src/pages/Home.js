import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* ================= HERO ================= */}
      <div className="bg-dark text-white">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <span className="badge bg-danger mb-3 px-3 py-2">
                Verified Emergency Blood Network
              </span>
              <h1 className="fw-bold display-5">
                Donate Blood. <span className="text-danger">Save Lives.</span>
              </h1>
              <p className="lead mt-3 text-light opacity-75">
                Connect directly with compatible donors, track real-time
                hospital requests, and share urgent needs instantly via WhatsApp
                or Maps.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/request" className="btn btn-danger btn-lg px-4">
                  Need Blood Urgently
                </Link>
                <Link
                  to="/donor-register"
                  className="btn btn-outline-light btn-lg px-4"
                >
                  Become a Donor
                </Link>
                <Link
                  to="/donor-dashboard"
                  className="btn btn-link text-light text-decoration-underline align-self-center"
                >
                  View Live Requests →
                </Link>
              </div>
            </div>

            <div className="col-md-6 text-center">
              <img
                src="/hero.png"
                alt="Blood donation saves lives"
                className="img-fluid rounded-4 shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= TRUST / FOUNDATION ================= */}
      <div className="bg-light py-5 text-center border-bottom">
        <div className="container">
          <img
            src="/logo.png"
            alt="Emotion Foundation logo"
            style={{ maxWidth: "180px" }}
            className="mb-3"
          />
          <h4 className="fw-bold text-danger">Emotion Foundation Initiative</h4>
          <p className="text-muted mx-auto" style={{ maxWidth: "560px" }}>
            A community-driven platform dedicated to eliminating delays in
            critical blood emergencies through verified requests and fast donor
            coordination.
          </p>
        </div>
      </div>

      {/* ================= FEATURES ================= */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-5">Why Use This Platform?</h2>
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 rounded-4">
              <h5 className="text-danger fw-bold">✔ Verified & Prioritized</h5>
              <p className="text-muted mb-0">
                Every request is verified by admins and sorted with emergency
                cases pinned to the top.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 rounded-4">
              <h5 className="text-danger fw-bold">🩸 Smart Compatibility</h5>
              <p className="text-muted mb-0">
                Donors can filter requests by city and blood-group compatibility
                for faster matching.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-4 rounded-4">
              <h5 className="text-danger fw-bold">📲 Instant Sharing & Maps</h5>
              <p className="text-muted mb-0">
                One-click WhatsApp alerts, direct calling, and Google Maps
                navigation straight to the hospital.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= HOW IT WORKS ================= */}
      <div className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">How It Works</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <h4 className="text-danger fw-bold">1️⃣ Request</h4>
              <p className="text-muted">
                Submit patient, blood group, units, and hospital details.
              </p>
            </div>
            <div className="col-md-4">
              <h4 className="text-danger fw-bold">2️⃣ Match</h4>
              <p className="text-muted">
                Verified requests go live for compatible nearby donors.
              </p>
            </div>
            <div className="col-md-4">
              <h4 className="text-danger fw-bold">3️⃣ Donate</h4>
              <p className="text-muted">
                Connect via call/WhatsApp, navigate to the hospital, and help.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FINAL CTA ================= */}
      <div className="container text-center my-5 py-3">
        <h2 className="fw-bold text-danger">Become Someone’s Hero ❤️</h2>
        <p className="lead text-muted">
          A single blood donation can save up to three lives.
        </p>
        <Link to="/donor-register" className="btn btn-success btn-lg px-4">
          Register as a Donor
        </Link>
      </div>
    </div>
  );
}
