import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="hero-tag">
          🚀 AI-POWERED PLACEMENT PLATFORM
        </p>

        <h1>
          Build Your Career
          <span> With AI</span>
        </h1>

        <p className="hero-description">
          Analyze your resume, discover real job opportunities,
          practice AI interviews and become placement ready.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Analyze Resume
          </button>

          <button className="secondary-btn">
            Explore Jobs
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <strong>10K+</strong>
            <small>Students</small>
          </div>

          <div>
            <strong>5K+</strong>
            <small>Live Jobs</small>
          </div>

          <div>
            <strong>95%</strong>
            <small>AI Accuracy</small>
          </div>
        </div>

      </div>

      <div className="hero-card">

        <div className="card-header">
          <span>Placement Readiness</span>
          <span>AI</span>
        </div>

        <div className="score">
          78%
        </div>

        <div className="progress">
          <div></div>
        </div>

        <p>Your profile is getting stronger!</p>

        <div className="mini-stats">
          <div>
            <strong>82</strong>
            <span>ATS Score</span>
          </div>

          <div>
            <strong>76%</strong>
            <span>Skills</span>
          </div>

          <div>
            <strong>80%</strong>
            <span>Interview</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;