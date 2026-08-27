import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  // ==========================================
  // GET CURRENT USER
  // ==========================================

  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!savedUser || loggedIn !== "true") {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
    } catch (error) {
      console.error("User data error:", error);

      localStorage.removeItem("currentUser");
      localStorage.removeItem("isLoggedIn");

      navigate("/login");
    }
  }, [navigate]);


  // ==========================================
  // USER INFORMATION
  // ==========================================

  const userName = user?.name || "Student";

  const userEmail =
    user?.email || "student@example.com";

  const firstLetter = userName
    .charAt(0)
    .toUpperCase();


  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");

    alert("You have been logged out successfully.");

    navigate("/login");
  };


  // ==========================================
  // LOADING
  // ==========================================

  if (!user) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>

        <p>
          Loading your dashboard...
        </p>
      </div>
    );
  }


  return (
    <div className="dashboard">

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="dashboard-logo">
          AI<span>Placement</span>
        </div>


        {/* MENU */}

        <div className="sidebar-menu">

          <Link
            to="/dashboard"
            className="menu-item active"
          >
            <span className="menu-icon">
              🏠
            </span>

            <span>
              Dashboard
            </span>
          </Link>


          <Link
            to="/resume-analyzer"
            className="menu-item"
          >
            <span className="menu-icon">
              📄
            </span>

            <span>
              Resume Analyzer
            </span>
          </Link>


          <Link
            to="/jobs"
            className="menu-item"
          >
            <span className="menu-icon">
              💼
            </span>

            <span>
              Live Jobs
            </span>
          </Link>


          <Link
            to="/interview"
            className="menu-item"
          >
            <span className="menu-icon">
              🤖
            </span>

            <span>
              AI Interview
            </span>
          </Link>


          <Link
            to="/career-coach"
            className="menu-item"
          >
            <span className="menu-icon">
              🧠
            </span>

            <span>
              Career Coach
            </span>
          </Link>


          <Link
            to="/analytics"
            className="menu-item"
          >
            <span className="menu-icon">
              📈
            </span>

            <span>
              Analytics
            </span>
          </Link>

        </div>


        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <Link
            to="/"
            className="menu-item"
          >
            <span className="menu-icon">
              🏠
            </span>

            <span>
              Back to Home
            </span>
          </Link>


          <button
            className="menu-item logout-sidebar"
            onClick={handleLogout}
          >
            <span className="menu-icon">
              🚪
            </span>

            <span>
              Logout
            </span>
          </button>

        </div>

      </aside>


      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main className="dashboard-main">


        {/* =================================================
            HEADER
        ================================================= */}

        <header className="dashboard-header">

          {/* LEFT */}

          <div className="dashboard-heading">

            <p className="welcome-text">
              STUDENT DASHBOARD
            </p>


            <h1>
              Welcome Back, {userName} 👋
            </h1>


            <p className="header-description">
              Track your placement readiness and
              improve your career profile.
            </p>

          </div>


          {/* RIGHT */}

          <div className="dashboard-header-right">


            {/* NOTIFICATION */}

            <button
              className="header-icon-btn"
              title="Notifications"
              onClick={() => {
                alert(
                  "🔔 No new notifications right now."
                );
              }}
            >
              🔔

              <span className="notification-dot">
              </span>

            </button>


            {/* SETTINGS */}

            <button
              className="header-icon-btn"
              title="Settings"
              onClick={() => {
                alert(
                  "⚙️ Settings feature coming soon."
                );
              }}
            >
              ⚙️
            </button>


            {/* PROFILE */}

            <div className="profile-wrapper">

              <button
                className="profile-button"
                onClick={() =>
                  setShowMenu(!showMenu)
                }
              >

                <div className="profile-circle">
                  {firstLetter}
                </div>


                <div className="profile-user-info">

                  <strong>
                    {userName}
                  </strong>

                  <span>
                    Student
                  </span>

                </div>


                <span className="profile-arrow">
                  ▾
                </span>

              </button>


              {/* PROFILE DROPDOWN */}

              {showMenu && (

                <div className="profile-dropdown">

                  <div className="dropdown-user">

                    <div className="dropdown-avatar">
                      {firstLetter}
                    </div>

                    <div>

                      <strong>
                        {userName}
                      </strong>

                      <span>
                        {userEmail}
                      </span>

                    </div>

                  </div>


                  <div className="dropdown-divider">
                  </div>


                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() =>
                      setShowMenu(false)
                    }
                  >
                    👤
                    <span>
                      My Profile
                    </span>
                  </Link>


                  <button
                    className="dropdown-item"
                    onClick={() => {
                      setShowMenu(false);

                      alert(
                        "⚙️ Settings feature coming soon."
                      );
                    }}
                  >
                    ⚙️
                    <span>
                      Settings
                    </span>
                  </button>


                  <div className="dropdown-divider">
                  </div>


                  <button
                    className="dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    🚪
                    <span>
                      Logout
                    </span>
                  </button>

                </div>

              )}

            </div>

          </div>

        </header>


        {/* =================================================
            PLACEMENT READINESS
        ================================================= */}

        <section className="readiness-card">

          <div className="readiness-info">

            <p className="card-label">
              YOUR PLACEMENT READINESS
            </p>


            <h2>
              78%
            </h2>


            <p>
              You're making good progress! Keep
              improving your skills to increase your
              placement chances.
            </p>


            <Link
              to="/analytics"
              className="view-progress"
            >
              View Detailed Analytics →
            </Link>

          </div>


          <div className="readiness-circle">

            <div>

              <strong>
                78%
              </strong>

              <span>
                Ready
              </span>

            </div>

          </div>

        </section>


        {/* =================================================
            STATS
        ================================================= */}

        <section className="stats-grid">


          {/* ATS */}

          <div className="stat-card">

            <div className="stat-icon">
              📄
            </div>

            <div>

              <p>
                ATS Score
              </p>

              <h3>
                82<span>/100</span>
              </h3>

            </div>

          </div>


          {/* SKILLS */}

          <div className="stat-card">

            <div className="stat-icon">
              🧠
            </div>

            <div>

              <p>
                Skills Score
              </p>

              <h3>
                76<span>%</span>
              </h3>

            </div>

          </div>


          {/* INTERVIEW */}

          <div className="stat-card">

            <div className="stat-icon">
              🤖
            </div>

            <div>

              <p>
                Interview Score
              </p>

              <h3>
                80<span>%</span>
              </h3>

            </div>

          </div>


          {/* JOBS */}

          <div className="stat-card">

            <div className="stat-icon">
              💼
            </div>

            <div>

              <p>
                Job Matches
              </p>

              <h3>
                24
              </h3>

            </div>

          </div>

        </section>


        {/* =================================================
            BOTTOM SECTION
        ================================================= */}

        <section className="dashboard-grid">


          {/* =================================================
              RECOMMENDED JOBS
          ================================================= */}

          <div className="jobs-card">

            <div className="section-title">

              <div>

                <p>
                  AI RECOMMENDATIONS
                </p>

                <h2>
                  Recommended Jobs
                </h2>

              </div>


              <Link to="/jobs">
                View All
              </Link>

            </div>


            {/* JOB 1 */}

            <div className="job-item">

              <div className="company-logo">
                M
              </div>

              <div className="job-info">

                <h3>
                  Machine Learning Engineer
                </h3>

                <p>
                  Technology Company
                </p>

                <span>
                  📍 Gurgaon • Full Time
                </span>

              </div>


              <div className="match">

                <strong>
                  92%
                </strong>

                <small>
                  AI Match
                </small>

              </div>

            </div>


            {/* JOB 2 */}

            <div className="job-item">

              <div className="company-logo">
                P
              </div>

              <div className="job-info">

                <h3>
                  Python Developer
                </h3>

                <p>
                  Software Company
                </p>

                <span>
                  📍 Noida • Full Time
                </span>

              </div>


              <div className="match">

                <strong>
                  88%
                </strong>

                <small>
                  AI Match
                </small>

              </div>

            </div>


            {/* JOB 3 */}

            <div className="job-item">

              <div className="company-logo">
                D
              </div>

              <div className="job-info">

                <h3>
                  Data Analyst
                </h3>

                <p>
                  Analytics Company
                </p>

                <span>
                  📍 Delhi • Full Time
                </span>

              </div>


              <div className="match">

                <strong>
                  84%
                </strong>

                <small>
                  AI Match
                </small>

              </div>

            </div>

          </div>


          {/* =================================================
              QUICK ACTIONS
          ================================================= */}

          <div className="actions-card">

            <div className="section-title">

              <div>

                <p>
                  GET STARTED
                </p>

                <h2>
                  Quick Actions
                </h2>

              </div>

            </div>


            <Link
              to="/resume-analyzer"
              className="action-item"
            >

              <span>
                📄
              </span>

              <div>

                <strong>
                  Analyze Resume
                </strong>

                <small>
                  Improve your ATS score
                </small>

              </div>

              <b>
                →
              </b>

            </Link>


            <Link
              to="/jobs"
              className="action-item"
            >

              <span>
                💼
              </span>

              <div>

                <strong>
                  Find Jobs
                </strong>

                <small>
                  Explore live opportunities
                </small>

              </div>

              <b>
                →
              </b>

            </Link>


            <Link
              to="/interview"
              className="action-item"
            >

              <span>
                🤖
              </span>

              <div>

                <strong>
                  Practice Interview
                </strong>

                <small>
                  Improve your interview skills
                </small>

              </div>

              <b>
                →
              </b>

            </Link>


            <Link
              to="/career-coach"
              className="action-item"
            >

              <span>
                🧠
              </span>

              <div>

                <strong>
                  Ask AI Coach
                </strong>

                <small>
                  Get career guidance
                </small>

              </div>

              <b>
                →
              </b>

            </Link>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;