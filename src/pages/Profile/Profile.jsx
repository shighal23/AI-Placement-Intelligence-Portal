import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(
    localStorage.getItem("currentUser") ||
      localStorage.getItem("placementUser") ||
      "null"
  );

  const [user, setUser] = useState({
    name: savedUser?.name || "Student",
    email: savedUser?.email || "student@example.com",
    role: savedUser?.role || "AI / ML Engineer",
    education: savedUser?.education || "MCA (AI & ML)",
    skills:
      savedUser?.skills ||
      "Python, Machine Learning, React, SQL",
  });

  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState(user);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setUser(formData);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(formData)
    );

    localStorage.setItem(
      "placementUser",
      JSON.stringify(formData)
    );

    setEditing(false);

    alert("✅ Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");

    alert("👋 You have been logged out.");

    navigate("/login");
  };

  const firstLetter =
    user.name?.charAt(0).toUpperCase() || "S";

  return (
    <div className="profile-page">

      {/* ==================================
          HEADER
      ================================== */}

      <header className="profile-header">

        <Link
          to="/dashboard"
          className="back-dashboard"
        >
          ← Back to Dashboard
        </Link>

        <div className="profile-header-title">
          <p>ACCOUNT</p>
          <h1>My Profile</h1>
        </div>

      </header>


      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <main className="profile-container">

        {/* ==================================
            PROFILE HERO
        ================================== */}

        <section className="profile-hero">

          <div className="profile-identity">

            <div className="large-avatar">
              {firstLetter}
            </div>

            <div className="identity-info">

              <h2>
                {user.name}
              </h2>

              <p>
                {user.email}
              </p>

              <div className="profile-badges">

                <span className="student-badge">
                  🎓 Student
                </span>

                <span className="active-badge">
                  ● Active
                </span>

              </div>

            </div>

          </div>


          <button
            className="edit-profile-btn"
            onClick={() => {
              setFormData(user);
              setEditing(true);
            }}
          >
            ✏️ Edit Profile
          </button>

        </section>


        {/* ==================================
            PROFILE COMPLETION
        ================================== */}

        <section className="completion-card">

          <div className="completion-info">

            <div>

              <p className="section-label">
                PROFILE COMPLETION
              </p>

              <h2>
                80%
              </h2>

              <p>
                Complete your profile to improve your
                placement opportunities.
              </p>

            </div>

            <div className="completion-circle">
              <strong>80%</strong>
            </div>

          </div>

          <div className="completion-bar">

            <div
              className="completion-progress"
              style={{
                width: "80%",
              }}
            />

          </div>

          <div className="completion-tip">
            💡 Add your skills and education details
            to reach 100%.
          </div>

        </section>


        {/* ==================================
            STATISTICS
        ================================== */}

        <section className="profile-stats">

          <div className="profile-stat-card">

            <span className="stat-icon">
              📄
            </span>

            <div>
              <p>ATS Score</p>
              <h3>
                82<span>/100</span>
              </h3>
            </div>

          </div>


          <div className="profile-stat-card">

            <span className="stat-icon">
              🤖
            </span>

            <div>
              <p>Interview Score</p>
              <h3>
                80<span>%</span>
              </h3>
            </div>

          </div>


          <div className="profile-stat-card">

            <span className="stat-icon">
              🧠
            </span>

            <div>
              <p>Skills Score</p>
              <h3>
                76<span>%</span>
              </h3>
            </div>

          </div>


          <div className="profile-stat-card">

            <span className="stat-icon">
              💼
            </span>

            <div>
              <p>Job Matches</p>
              <h3>
                24
              </h3>
            </div>

          </div>

        </section>


        {/* ==================================
            INFORMATION GRID
        ================================== */}

        <section className="profile-grid">

          {/* PERSONAL INFORMATION */}

          <div className="profile-card">

            <div className="card-heading">

              <div>
                <p>PERSONAL INFORMATION</p>
                <h2>Basic Details</h2>
              </div>

              <span>
                👤
              </span>

            </div>


            <div className="info-list">

              <div className="info-row">

                <span>
                  Full Name
                </span>

                <strong>
                  {user.name}
                </strong>

              </div>


              <div className="info-row">

                <span>
                  Email Address
                </span>

                <strong>
                  {user.email}
                </strong>

              </div>


              <div className="info-row">

                <span>
                  Account Type
                </span>

                <strong>
                  Student
                </strong>

              </div>

            </div>

          </div>


          {/* CAREER INFORMATION */}

          <div className="profile-card">

            <div className="card-heading">

              <div>
                <p>CAREER INFORMATION</p>
                <h2>Professional Details</h2>
              </div>

              <span>
                🚀
              </span>

            </div>


            <div className="info-list">

              <div className="info-row">

                <span>
                  Target Role
                </span>

                <strong>
                  {user.role}
                </strong>

              </div>


              <div className="info-row">

                <span>
                  Education
                </span>

                <strong>
                  {user.education}
                </strong>

              </div>


              <div className="info-row">

                <span>
                  Experience
                </span>

                <strong>
                  Fresher
                </strong>

              </div>

            </div>

          </div>


          {/* SKILLS */}

          <div className="profile-card skills-card">

            <div className="card-heading">

              <div>
                <p>TECHNICAL SKILLS</p>
                <h2>Your Skills</h2>
              </div>

              <span>
                💻
              </span>

            </div>


            <div className="skills-container">

              {user.skills
                .split(",")
                .map((skill, index) => (

                  <span
                    key={index}
                    className="skill-tag"
                  >
                    {skill.trim()}
                  </span>

                ))}

            </div>

          </div>


          {/* ACCOUNT SETTINGS */}

          <div className="profile-card">

            <div className="card-heading">

              <div>
                <p>ACCOUNT</p>
                <h2>Account Settings</h2>
              </div>

              <span>
                ⚙️
              </span>

            </div>


            <div className="settings-list">

              <button>
                🔔
                <span>
                  Notifications
                  <small>
                    Manage placement alerts
                  </small>
                </span>
                →
              </button>


              <button>
                🔐
                <span>
                  Security
                  <small>
                    Manage your account security
                  </small>
                </span>
                →
              </button>


              <button
                className="logout-button"
                onClick={handleLogout}
              >
                🚪
                <span>
                  Logout
                  <small>
                    Sign out from your account
                  </small>
                </span>
                →
              </button>

            </div>

          </div>

        </section>

      </main>


      {/* ==================================
          EDIT PROFILE MODAL
      ================================== */}

      {editing && (

        <div className="modal-overlay">

          <div className="edit-modal">

            <div className="modal-header">

              <div>

                <p>PROFILE SETTINGS</p>

                <h2>
                  Edit Profile
                </h2>

              </div>

              <button
                onClick={() => setEditing(false)}
              >
                ✕
              </button>

            </div>


            <div className="edit-form">

              <label>
                Full Name
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
              />


              <label>
                Email Address
              </label>

              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />


              <label>
                Target Role
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >

                <option>
                  AI / ML Engineer
                </option>

                <option>
                  Software Developer
                </option>

                <option>
                  Data Scientist
                </option>

                <option>
                  Frontend Developer
                </option>

                <option>
                  Backend Developer
                </option>

              </select>


              <label>
                Education
              </label>

              <input
                name="education"
                value={formData.education}
                onChange={handleChange}
              />


              <label>
                Skills
              </label>

              <input
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Python, SQL, React..."
              />


              <div className="modal-actions">

                <button
                  className="cancel-btn"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>

                <button
                  className="save-btn"
                  onClick={handleSave}
                >
                  ✓ Save Changes
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default Profile;