export default function Home() {
  return (
    <div>

      {/* ================= HERO ================= */}
      <div className="bg-dark text-white">
        <div className="container py-5">
          <div className="row align-items-center">

            {/* LEFT TEXT */}
            <div className="col-md-6">
              <h1 className="fw-bold display-5">
                Donate Blood. <span className="text-danger">Save Lives.</span>
              </h1>

              <p className="lead mt-3">
                Every drop holds the power to save a life.
                Join our community and become a lifesaver today.
              </p>

              <div className="mt-4">
                <a href="/request" className="btn btn-danger btn-lg me-3">
                  Request Blood
                </a>

                <a href="/donor-register" className="btn btn-outline-light btn-lg">
                  Become Donor
                </a>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-md-6 text-center">
              <img
                src="/hero.png"
                alt="blood donation"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </div>
      </div>

      {/* ================= TRUST / LOGO ================= */}
      <div className="bg-light py-5 text-center">
        <div className="container">

          <img
            src="/logo.png"
            alt="logo"
            style={{ maxWidth: "220px" }}
            className="mb-3"
          />

          <h4 className="fw-bold text-danger">
            Emotion Foundation Initiative
          </h4>

          <p className="text-muted">
            A community-driven platform dedicated to saving lives through blood donation.
          </p>

        </div>
      </div>

      {/* ================= FEATURES ================= */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-5">
          Why Choose Us?
        </h2>

        <div className="row text-center">

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 p-4">
              <h5 className="text-danger">✔ Verified Requests</h5>
              <p>
                Every request is reviewed to prevent misuse.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 p-4">
              <h5 className="text-danger">📍 Easy Navigation</h5>
              <p>
                Donors can directly reach hospital using map.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 p-4">
              <h5 className="text-danger">🤝 Community Support</h5>
              <p>
                Built by people, for people — not for profit.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ================= HOW IT WORKS ================= */}
      <div className="bg-light py-5">
        <div className="container text-center">

          <h2 className="fw-bold mb-5">How It Works</h2>

          <div className="row">

            <div className="col-md-4">
              <h4 className="text-danger">1️⃣ Request</h4>
              <p>Submit patient and hospital details</p>
            </div>

            <div className="col-md-4">
              <h4 className="text-danger">2️⃣ Match</h4>
              <p>Nearby donors get notified</p>
            </div>

            <div className="col-md-4">
              <h4 className="text-danger">3️⃣ Donate</h4>
              <p>Donor reaches hospital and saves life</p>
            </div>

          </div>

        </div>
      </div>

      {/* ================= FINAL CTA ================= */}
      <div className="container text-center my-5">

        <h2 className="fw-bold text-danger">
          Become Someone’s Hero ❤️
        </h2>

        <p className="lead">
          Your one step can save multiple lives.
        </p>

        <a href="/donor-register" className="btn btn-success btn-lg">
          Register as Donor
        </a>

      </div>

    </div>
  );
}