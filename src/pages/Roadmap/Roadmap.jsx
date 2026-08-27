import React from "react";

const Roadmap = () => {
  const role =
    localStorage.getItem("selectedRole") ||
    "AI Engineer";

  const roadmaps = {
    "AI Engineer": [
      "Python",
      "NumPy & Pandas",
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "MLOps",
      "Deployment",
    ],

    "Machine Learning Engineer" : [
      "Python",
      "Statistics",
      "Machine Learning",
      "Scikit-Learn",
      "TensorFlow / PyTorch",
      "Model Depolyment",
      "MLOps",
    ],

    "Data Scientist": [
      "Python",
      "SQL",
      "Statistics",
      "Data Visualization",
      "Machine Learning",
      "Business Analytics",
    ],

    "Full Stack Developer": [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "Deployment",
    ],

    "Data Analyst": [
      "Excel",
      "SQL",
      "Power BI",
      "Tableau",
      "Python",
    ],

    "Python Developer": [
      "Python Basics",
      "OOP",
      "File Handling",
      "APIs",
      "FastAPI",
      "Database",
    ],
  };

  const roadmap =
    roadmaps[role] ||
    roadmaps["AI Engineer"];

  return (
    <div style={{ padding: "30px" }}>
      <h1>🗺️ {role} Roadmap</h1>

      {roadmap.map((step, index) => (
        <div
          key={index}
          style={{
            marginTop: "15px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <h3>
            Step {index + 1}: {step}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default Roadmap;