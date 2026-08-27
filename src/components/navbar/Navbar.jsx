import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // ==========================================
  // CHECK LOGIN STATUS
  // ==========================================

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn");
    const savedUser = localStorage.getItem("currentUser");

    if (loginStatus === "true" && savedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");

    setIsLoggedIn(false);
    setUser(null);

    alert("👋 You have been logged out.");

    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}

      <Link to="/" className="logo">
        AI<span>Placement</span>
      </Link>


      {/* NAVIGATION */}

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/jobs">
          Jobs
        </Link>

        <Link to="/resume-analyzer">
          Resume
        </Link>

        <Link to="/interview">
          Interview
        </Link>

        <Link to="/career-coach">
          AI Coach
        </Link>

      </div>


      {/* RIGHT SIDE */}

      <div className="navbar-actions">

        {isLoggedIn ? (

          <>
            {/* USER */}

            <Link
              to="/dashboard"
              className="user-profile"
            >
              👤 {user?.name || "User"}
            </Link>


            {/* LOGOUT */}

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>

        ) : (

          <>
            {/* LOGIN */}

            <Link
              to="/login"
              className="login-link"
            >
              Login
            </Link>


            {/* CREATE ACCOUNT */}

            <Link
              to="/register"
              className="register-btn"
            >
              Create Account
            </Link>
          </>

        )}

      </div>

    </nav>
  );
}

export default Navbar;