import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="about">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>
            AI<span>Placement</span>
          </h2>

          <p>
            An AI-powered platform helping students
            become placement ready and discover
            relevant career opportunities.
          </p>
        </div>

        <div className="footer-column">
          <h3>Platform</h3>
          <a href="/">Home</a>
          <a href="#features">Features</a>
          <a href="#jobs">Jobs</a>
          <a href="/">Dashboard</a>
        </div>

        <div className="footer-column">
          <h3>AI Tools</h3>
          <a href="/">Resume Analyzer</a>
          <a href="/">AI Interview</a>
          <a href="/">Career Coach</a>
          <a href="/">Analytics</a>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <p>📧 support@aiplacement.com</p>
          <p>📍 India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 AI Placement Intelligence Portal.
          All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;