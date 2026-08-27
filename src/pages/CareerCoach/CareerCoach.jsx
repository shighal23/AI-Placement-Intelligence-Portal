import React, { useState } from "react";
import "./CareerCoach.css";
import { Link } from "react-router-dom";

const CareerCoach = () => {
  const [formData, setFormData] = useState({
    role: "",
    experience: "",
    skills: "",
    goal: "",
  });

  const [result, setResult] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const generateCareerPlan = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);
    setAssessment(null);

    if (!formData.role || !formData.experience || !formData.goal) {
      setError("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://127.0.0.1:8000/career-coach",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to generate career plan.");
      }

      setResult(data.data);
      localStorage.setItem(
        "selectedRole",
        formData.role
      );

      try {
        const assessmentResponse = await fetch(
          "http://127.0.0.1:8000/career-assessment",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              role: formData.role,
              skills: formData.skills,
            }),
          }
        );

        const assessmentData = await assessmentResponse.json();

        if (assessmentData.success) {
          setAssessment(assessmentData.data);
        }
      } catch (assessmentError) {
        console.log("Assessment API not available");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="career-coach-page">

      <aside className="sidebar">

        <div className="logo">
          <span>🤖</span>
          <h2>Career Coach</h2>
        </div>

        <ul>

          <li className="active">
            <Link to="/career-coach">
              <span className="menu-icon">🏠</span>
              Career Coach
            </Link>
          </li>

          <li>
            <Link to="/roadmap">
              <span className="menu-icon">🗺️</span>
              Roadmap
            </Link>
          </li>

          <li>
            <Link to="/projects">
              <span className="menu-icon">📁</span>
              Projects
            </Link>
          </li>

          <li>
            <Link to="/tips">
              <span className="menu-icon">💡</span>
              Tips
            </Link>
          </li>

          <li>
            <Link to="/profile">
              <span className="menu-icon">👤</span>
              Profile
            </Link>
          </li>

        </ul>

      </aside>

      <div className="career-coach-container">

        <div className="dashboard-header">

          <div>
            <h1>AI Career Coach ✨</h1>
            <p>Your Personalized career roadmap to success</p>
          </div>

          <button className="download-btn">
            Download Plan
          </button>

        </div>

        <div className="career-card">
          <h2>Tell us about yourself</h2>

          <form onSubmit={generateCareerPlan}>

            <div className="form-group">
              <label>Target Role *</label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="">Select Role</option>
                <option value="AI Engineer">AI Engineer</option>
                <option value="Machine Learning Engineer">
                  Machine Learning Engineer
                </option>
                <option value="Data Scientist">
                  Data Scientist
                </option>
                <option value="Data Analyst">
                  Data Analyst
                </option>
                <option value="Python Developer">
                  Python Developer
                </option>
                <option value="Full Stack Developer">
                  Full Stack Developer
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Experience *</label>

              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
              >
                <option value="">Select Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-1 years">0-1 Years</option>
                <option value="1-3 years">1-3 Years</option>
                <option value="3-5 years">3-5 Years</option>
              </select>
            </div>

            <div className="form-group">
              <label>Current Skills</label>

              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                rows="4"
                placeholder="Python, SQL, React, Machine Learning..."
              />
            </div>

            <div className="form-group">
              <label>Career Goal *</label>

              <textarea
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                rows="4"
                placeholder="I want to become an AI Engineer..."
              />
            </div>

            {error && (
              <div className="career-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="generate-career-btn"
              disabled={loading}
            >
              {loading
                ? "Generating..."
                : "✨ Generate My Career Plan"}
            </button>

          </form>
        </div>

        {result && (
          <div className="career-result">

            {result.summary && (
              <div className="analysis">

                <div classname="analysis-content">
                  <h2>🎯 Career Analysis</h2>
                  <p>{result.summary}</p>
                </div>

                <div className="robot-image">
                  🤖 
                </div>  
              </div>  
            )} 

          <div className="top-grid">   

            {assessment && (
              <div className="result-card score-card">

                <div className="result-title">
                  <span>📊</span>
                  <h2>Career Readiness Score</h2>
                </div>

                <div className="score-circle">
                  {assessment?.score || 0}%
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${assessment?.score || 0}%`
                    }}
                  ></div>
                </div>

              </div> 
            )}     
            {assessment && (
              <div className="result-card">
                <h2>🎯 Skill Gap Analysis</h2>

                <div className="skill-gap-grid">

                  <div>
                    <h3>Your Skills</h3>

                    {assessment.matched?.map((skill, index) => (
                      <p key={index}>✅ {skill}</p>
                    ))}
                  </div>

                  <div>
                    <h3>Missing Skills</h3>

                    {assessment.missing?.map((skill, index) => (
                      <p key={index}>⚠️ {skill}</p>
                    ))}
                  </div>

                </div>
              </div>
            )}

          </div>  

            {result.skills?.length > 0 && (
              <div className="result-card">
                <h2>🧠 Skills To Learn</h2>

                <div className="skills-grid">
                  {result.skills.map((skill, index) => (
                    <div key={index} className="skill-item">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.projects?.length > 0 && (
              <div className="result-card">
                <h2>💻 Recommended Projects</h2>

                {result.projects.map((project, index) => (
                  <div key={index} className="project-item">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                ))}
              </div>
            )}

            {result.tips?.length > 0 && (
              <div className="result-card">
                <h2>💡 Career Tips</h2>

                <ul>
                  {result.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default CareerCoach;