import { useState } from "react";
import { Link } from "react-router-dom";
import "./ResumeAnalyzer.css";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // ================================
  // FILE UPLOAD
  // ================================

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
      return;
    }

    // Reset previous result/error
    setError("");
    setResult(null);

    // Check PDF
    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please upload a PDF file only.");
      setFile(null);
      return;
    }

    // Check file size
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size should be less than 5 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);

    console.log("Selected Resume:", selectedFile.name);
  };

  // ================================
  // REMOVE FILE
  // ================================

  const removeFile = () => {
    setFile(null);
    setResult(null);
    setError("");

    console.log("Resume removed");
  };

  // ================================
  // ANALYZE RESUME
  // ================================

  const analyzeResume = async () => {
    console.log("ANALYZE BUTTON CLICKED");

    if (!file) {
      setError("Please select a resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();

    formData.append("file", file);

    try {
      console.log("Sending resume to backend...");

      const response = await fetch(
        "http://127.0.0.1:8000/analyze-resume",
        {
          method: "POST",
          body: formData,
        }
      );

      console.log("Backend Status:", response.status);

      const data = await response.json();

      // IMPORTANT:
      // This will show backend response in browser console
      console.log("BACKEND RESPONSE:", data);

      // Check backend response
      if (!response.ok) {
        throw new Error(
          data.message || "Server error occurred."
        );
      }

      if (!data.success) {
        throw new Error(
          data.message || "Resume analysis failed."
        );
      }

      if (!data.analysis) {
        throw new Error(
          "Backend response does not contain analysis data."
        );
      }

      console.log(
        "Resume analysis completed successfully."
      );

      // Store result
      setResult(data.analysis);

      // Scroll to result after small delay
      setTimeout(() => {
        const resultElement =
          document.getElementById("resume-result");

        if (resultElement) {
          resultElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 300);

    } catch (err) {
      console.error("RESUME ANALYSIS ERROR:", err);

      setError(
        err.message ||
          "Unable to analyze resume. Please check the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-page">

      {/* ================================
          SIDEBAR
      ================================= */}

      <aside className="resume-sidebar">

        <div className="resume-logo">
          AI<span>Placement</span>
        </div>

        <nav className="resume-menu">

          <Link to="/dashboard">
            🏠 Dashboard
          </Link>

          <Link
            to="/resume-analyzer"
            className="active"
          >
            📄 Resume Analyzer
          </Link>

          <Link to="/jobs">
            💼 Live Jobs
          </Link>

          <Link to="/interview">
            🤖 AI Interview
          </Link>

          <Link to="/career-coach">
            🧠 Career Coach
          </Link>

          <Link to="/analytics">
            📈 Analytics
          </Link>

        </nav>

      </aside>


      {/* ================================
          MAIN CONTENT
      ================================= */}

      <main className="resume-main">

        {/* Header */}

        <div className="resume-header">

          <div>

            <p>AI RESUME ANALYZER</p>

            <h1>
              Make Your Resume Job-Ready
            </h1>

            <span>
              Upload your resume and let AI analyze
              your skills, experience and ATS
              compatibility.
            </span>

          </div>

        </div>


        {/* ================================
            UPLOAD CARD
        ================================= */}

        <section className="upload-card">

          <div className="upload-icon">
            📄
          </div>

          <h2>
            Upload Your Resume
          </h2>

          <p>
            Upload your latest resume in PDF format
          </p>


          {/* Upload Area */}

          <label className="upload-box">

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleFileChange}
            />

            <div className="upload-content">

              <div className="cloud-icon">
                ☁️
              </div>

              <h3>
                {file
                  ? file.name
                  : "Drag & Drop your resume here"}
              </h3>

              <span>
                {file
                  ? `${(
                      file.size /
                      1024 /
                      1024
                    ).toFixed(2)} MB`
                  : "or click to browse from your computer"}
              </span>

            </div>

          </label>


          {/* Error */}

          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}


          {/* Selected File */}

          {file && (

            <div className="selected-file">

              <div>

                <strong>
                  📄 {file.name}
                </strong>

                <span>
                  Resume selected successfully
                </span>

              </div>

              <button
                type="button"
                onClick={removeFile}
              >
                Remove
              </button>

            </div>

          )}


          {/* Analyze Button */}

          <button
            type="button"
            className="analyze-btn"
            disabled={!file || loading}
            onClick={analyzeResume}
          >

            {loading
              ? "⏳ Analyzing Resume..."
              : "🤖 Analyze Resume with AI"}

          </button>


          <small className="file-note">
            Supported format: PDF • Maximum size: 5 MB
          </small>

        </section>


        {/* ================================
            WHAT AI ANALYZES
        ================================= */}

        {!result && !loading && (

          <section className="analysis-section">

            <div className="analysis-heading">

              <p>
                AI ANALYSIS
              </p>

              <h2>
                What will our AI analyze?
              </h2>

            </div>


            <div className="analysis-grid">

              <div className="analysis-card">

                <span>🎯</span>

                <h3>
                  ATS Score
                </h3>

                <p>
                  Check how well your resume matches
                  modern Applicant Tracking Systems.
                </p>

              </div>


              <div className="analysis-card">

                <span>🧠</span>

                <h3>
                  Skills Detection
                </h3>

                <p>
                  Automatically identify your technical
                  and professional skills.
                </p>

              </div>


              <div className="analysis-card">

                <span>🔍</span>

                <h3>
                  Missing Keywords
                </h3>

                <p>
                  Find important keywords and skills
                  missing from your resume.
                </p>

              </div>


              <div className="analysis-card">

                <span>💡</span>

                <h3>
                  AI Suggestions
                </h3>

                <p>
                  Get personalized recommendations
                  to improve your resume.
                </p>

              </div>

            </div>

          </section>

        )}


        {/* ================================
            LOADING
        ================================= */}

        {loading && (

          <div className="analysis-loading">

            <div className="loading-spinner">
              ⏳
            </div>

            <h2>
              Analyzing Your Resume...
            </h2>

            <p>
              Our AI is checking your skills,
              resume structure and ATS compatibility.
            </p>

          </div>

        )}


        {/* ================================
            RESULTS
        ================================= */}

        {result && (

          <section
            className="result-section"
            id="resume-result"
          >

            <div className="result-heading">

              <p>
                ANALYSIS COMPLETE
              </p>

              <h2>
                Your Resume Analysis
              </h2>

              <span>
                Here is what our AI found in your resume.
              </span>

            </div>


            {/* Result Cards */}

            <div className="result-grid">

              {/* ATS SCORE */}

              <div className="result-card">

                <span className="result-icon">
                  🎯
                </span>

                <p>
                  ATS SCORE
                </p>

                <h3>
                  {result.ats_score}
                  <span>
                    /100
                  </span>
                </h3>

                <div className="progress-bar">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${result.ats_score}%`,
                    }}
                  ></div>

                </div>

              </div>


              {/* SKILLS */}

              <div className="result-card">

                <span className="result-icon">
                  🧠
                </span>

                <p>
                  SKILLS DETECTED
                </p>

                <h3>
                  {result.skill_count}
                </h3>


                <div className="skills-list">

                  {result.skills &&
                  result.skills.length > 0 ? (

                    result.skills.map(
                      (skill, index) => (

                        <span key={index}>
                          {skill}
                        </span>

                      )
                    )

                  ) : (

                    <span>
                      No skills detected
                    </span>

                  )}

                </div>

              </div>

            </div>


            {/* ================================
                AI RECOMMENDATIONS
            ================================= */}

            <div className="suggestions-card">

              <p>
                AI RECOMMENDATIONS
              </p>

              <h2>
                How Can You Improve?
              </h2>


              <div className="suggestions-list">

                {result.suggestions &&
                result.suggestions.length > 0 ? (

                  result.suggestions.map(
                    (suggestion, index) => (

                      <div
                        className="suggestion-item"
                        key={index}
                      >

                        <span>
                          💡
                        </span>

                        <p>
                          {suggestion}
                        </p>

                      </div>

                    )
                  )

                ) : (

                  <div className="suggestion-item">

                    <span>
                      ✅
                    </span>

                    <p>
                      Your resume looks good!
                    </p>

                  </div>

                )}

              </div>

            </div>

          </section>

        )}

      </main>

    </div>
  );
}

export default ResumeAnalyzer;