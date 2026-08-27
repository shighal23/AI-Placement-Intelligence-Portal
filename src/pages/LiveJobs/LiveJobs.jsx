import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./LiveJobs.css";

function LiveJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/jobs"
      );

      const data = await response.json();

      if (response.ok) {
        setJobs(data.jobs || []);
      }
    } catch (error) {
      console.error("Jobs error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">

      {/* Sidebar */}

      <aside className="jobs-sidebar">

        <div className="jobs-logo">
          AI<span>Placement</span>
        </div>

        <nav className="jobs-menu">

          <Link to="/dashboard">
            🏠 Dashboard
          </Link>

          <Link to="/resume-analyzer">
            📄 Resume Analyzer
          </Link>

          <Link
            to="/jobs"
            className="active"
          >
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


      {/* Main */}

      <main className="jobs-main">

        <div className="jobs-header">

          <p>LIVE JOBS</p>

          <h1>
            Find Your Next Opportunity
          </h1>

          <span>
            Discover relevant job opportunities
            based on your skills and career goals.
          </span>

        </div>


        {/* Search */}

        <div className="jobs-search">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search jobs, companies or locations..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        {/* Jobs */}

        {loading ? (

          <div className="jobs-loading">
            ⏳ Loading latest jobs...
          </div>

        ) : filteredJobs.length === 0 ? (

          <div className="no-jobs">
            <div>🔍</div>

            <h2>
              No jobs found
            </h2>

            <p>
              Try searching for another role,
              company or location.
            </p>
          </div>

        ) : (

          <div className="jobs-list">

            {filteredJobs.map((job, index) => (

              <div
                className="job-card"
                key={job.id || index}
              >

                <div className="job-top">

                  <div className="company-icon">
                    🏢
                  </div>

                  <div className="job-info">

                    <h2>
                      {job.title}
                    </h2>

                    <h3>
                      {job.company}
                    </h3>

                  </div>

                </div>


                <div className="job-details">

                  <span>
                    📍 {job.location}
                  </span>

                  <span>
                    💼 {job.type || "Full Time"}
                  </span>

                </div>


                {job.description && (
                  <p className="job-description">
                    {job.description}
                  </p>
                )}


                <div className="job-bottom">

                  <span className="job-source">
                    🌐 Live Job
                  </span>

                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apply-btn"
                  >
                    Apply Now →
                  </a>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default LiveJobs;