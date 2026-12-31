import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const isDemo = localStorage.getItem("isDemo") === "true";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isDemo");
    navigate("/admin-login");
  };

  const isActive = (path) =>
    location.pathname === path ? "active text-white" : "text-white-50";

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm sticky-top"
      style={{ padding: "8px 0", zIndex: 1000 }}
    >
      <div className="container">
        {/* LOGO + BRAND */}
        <Link
          className="navbar-brand d-flex align-items-center"
          to="/"
          style={{ gap: "10px" }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              minWidth: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              background: "white",
              borderRadius: "8px",
              padding: "3px",
            }}
          >
            <img
              src="/logo.png"
              alt="Blood Donation Logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>

          <div className="d-flex flex-column">
            <span
              className="fw-bold text-white"
              style={{ fontSize: "1.1rem", lineHeight: "1" }}
            >
              BloodDonation
            </span>
            <small
              style={{ fontSize: "11px", color: "#ffeaea", marginTop: "2px" }}
            >
              Save Lives ❤️
            </small>
          </div>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV ITEMS */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <Link className={`nav-link fw-semibold ${isActive("/")}`} to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link fw-semibold ${isActive("/request")}`}
                to="/request"
              >
                Request Blood
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link fw-semibold ${isActive("/donor-register")}`}
                to="/donor-register"
              >
                Donate
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link fw-semibold ${isActive("/donor-dashboard")}`}
                to="/donor-dashboard"
              >
                Find Requests
              </Link>
            </li>

            {/* IF NOT LOGGED IN */}
            {!token && (
              <li className="nav-item">
                <Link
                  className="btn btn-light text-danger fw-bold ms-lg-3 mt-2 mt-lg-0 px-3"
                  to="/admin-login"
                  style={{ borderRadius: "8px" }}
                >
                  Admin Login
                </Link>
              </li>
            )}

            {/* IF LOGGED IN */}
            {token && (
              <>
                {isDemo && (
                  <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                    <span className="badge bg-warning text-dark px-2 py-1">
                      DEMO MODE
                    </span>
                  </li>
                )}

                <li className="nav-item">
                  <Link
                    className="btn btn-warning fw-bold ms-lg-2 mt-2 mt-lg-0 px-3"
                    to="/admin-dashboard"
                    style={{ borderRadius: "8px" }}
                  >
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-dark ms-lg-2 mt-2 mt-lg-0 px-3 fw-semibold"
                    onClick={handleLogout}
                    style={{ borderRadius: "8px" }}
                  >
                    {isDemo ? "Exit Demo" : "Logout"}
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
