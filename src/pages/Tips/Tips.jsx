import React from "react";

const Tips = () => {
  const role =
    localStorage.getItem("selectedRole") ||
    "AI Engineer";
  
    const tipsData = {
      "AI Engineer": [
        "Master Python programming.",
        "Build Machine Learning projects.",
        "Learn Deep Learning and NLP.",
        "Practice coding interviews regularly.",
        "Create a strong Github portfolio."
      ],

      "Machine Learning Engineer": [
        "Focus on Statistics and Mathematics.",
        "Learn Scikit-Learn and TensorFlow.",
        "Work on Ml deployment projects.",
        "Understand MLOps concepts.",
        "Participate in Kaggle competitions."
      ],

      "Data Scientists": [
        "Master SQL and Python.",
        "Learn Statistics thoroughly.",
        "Create data Visualization dashboards.",
        "Work on real-world datasets.",
        "Build a strong projects portfolio."
      ],

      "Data Analyst": [
        "Learn Excel and SQL deeply.",
        "Master Power BI amd Tableau.",
        "Improve communication skills.",
        "Practice data stotytelling.",
        "Buils dashboard projects."
      ],

      "Python Developer": [
        "Strengthen OOP concepts.",
        "Learn FastAPI or Django.",
        "Practice API integration.",
        "Work on automation projects.",
        "Learn database connectivity."
      ],

      "Full Stack Developer": [
        "Master JavaScript fundamentals.",
        "Build React projects.",
        "Learn Node.js and Express.",
        "Work with Mongo",
        "Deploy projects online."
      ]
    };

    const tips =
      tipsData[role] ||
      tipsData["AI Engineer"];

    return (
      <div style={{ padding: "30px" }}>
        <h1>💡 {role} Career Tips</h1>

        {tips.map((tip, index) => (
          <div
            key={index}
            style={{
              marginTop: "15px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              background: "#fff",
              color: "#000"
            }}
          >
            ✅ {tip}  
          </div>  
        ))}
      </div>
    );
};

export default Tips;