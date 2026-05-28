import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm"
      style={{ padding: "6px 0" }}
    >
      <div className="container">

        {/* LOGO + TEXT */}
        <Link
          className="navbar-brand d-flex align-items-center"
          to="/"
          style={{ gap: "8px" }}
        >
          {/* FIXED SIZE LOGO BOX */}
          <div
            style={{
              width: "36px",
              height: "36px",
              minWidth: "36px",   // prevents shrinking/stretching
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              background: "white",
              borderRadius: "6px",
              padding: "2px"
            }}
          >
            <img
              src="/logo.png"
              alt="logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block"
              }}
            />
          </div>

          {/* TEXT */}
          <span className="fw-bold fs-5 text-white">
            BloodDonation
          </span>
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/request">Request Blood</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/donor-register">Donate</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/donor">Find Requests</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/admin">Admin</Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}