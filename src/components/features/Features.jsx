import "./Features.css";

function Features() {
  const features = [
    {
      icon: "📄",
      title: "AI Resume Analyzer",
      text: "Analyze your resume and get an intelligent ATS score."
    },
    {
      icon: "💼",
      title: "Live Jobs",
      text: "Discover real job opportunities based on your skills."
    },
    {
      icon: "🤖",
      title: "AI Mock Interview",
      text: "Practice interviews and receive AI-powered feedback."
    },
    {
      icon: "🧠",
      title: "Career Coach",
      text: "Identify skill gaps and get a personalized career roadmap."
    }
  ];

  return (
    <section className="features" id="features">
      <div className="section-heading">
        <p>SMART FEATURES</p>
        <h2>Everything You Need to Get Placed</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.text}</p>

            <button>Explore →</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;