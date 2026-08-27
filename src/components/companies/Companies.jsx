import "./Companies.css";

function Companies() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "TCS",
    "Infosys",
    "Accenture"
  ];

  return (
    <section className="companies" id="jobs">
      <p className="companies-subtitle">
        TOP COMPANIES & JOB OPPORTUNITIES
      </p>

      <h2>Discover Opportunities From Leading Companies</h2>

      <div className="company-list">
        {companies.map((company, index) => (
          <div className="company-card" key={index}>
            {company}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Companies;