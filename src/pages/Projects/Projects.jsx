import React from "react";

const Projects = () => {
  const role =
    localStorage.getItem("selectedRole") ||
    "AI Engineer";

  const projectData = {
    "AI Engineer": [
      {
        title: "AI Resume Analyzer",
        description:
          "Analyze resumes and calculate ATS score using AI.",
      },
      {
        title: "AI Chatbot",
        description:
          "Build a chatbot using NLP and LLM APIs.",
      },
      {
        title: "Face Recognition System",
        description:
          "Recognize faces using Deep Learning.",
      },
      {
        title: "Fake News Detection",
        description:
          "Detect fake news using Machine Learning.",
      },
    ],

    "Machine Learning Engineer": [
      {
        title: "Customer Churn Prediction",
        description:
          "Predict customer churn using ML models.",
      },
      {
        title: "House Price Prediction",
        description:
          "Predict house prices using regression.",
      },
      {
        title: "Recommendation System",
        description:
          "Recommend products using ML.",
      },
      {
        title: "Spam Email Detection",
        description:
          "Classify emails as spam or not spam.",
      },
    ],

    "Data Scientist": [
      {
        title: "Sales Forecasting",
        description:
          "Predict future sales using data analysis.",
      },
      {
        title: "Customer Segmentation",
        description:
          "Group customers based on behavior.",
      },
      {
        title: "Healthcare Analytics",
        description:
          "Analyze healthcare datasets.",
      },
      {
        title: "Stock Market Analysis",
        description:
          "Analyze stock trends using data science.",
      },
    ],

    "Data Analyst": [
      {
        title: "Sales Dashboard",
        description:
          "Create dashboards using Power BI.",
      },
      {
        title: "HR Analytics Dashboard",
        description:
          "Analyze employee data.",
      },
      {
        title: "E-Commerce Analytics",
        description:
          "Track sales and customer metrics.",
      },
      {
        title: "Business Intelligence Report",
        description:
          "Generate insights using SQL.",
      },
    ],

    "Python Developer": [
      {
        title: "Library Management System",
        description:
          "Manage books and users using Python.",
      },
      {
        title: "Expense Tracker",
        description:
          "Track daily expenses.",
      },
      {
        title: "Weather App",
        description:
          "Fetch weather data using APIs.",
      },
      {
        title: "Student Management System",
        description:
          "Manage student records.",
      },
    ],

    "Full Stack Developer": [
      {
        title: "E-Commerce Website",
        description:
          "Build a complete online shopping platform.",
      },
      {
        title: "Job Portal",
        description:
          "Users can apply and post jobs.",
      },
      {
        title: "Social Media App",
        description:
          "Create a social networking platform.",
      },
      {
        title: "Blog Management System",
        description:
          "Create and manage blogs.",
      },
    ],
  };

  const projects =
    projectData[role] ||
    projectData["AI Engineer"];

  return (
    <div style={{ padding: "30px" }}>
      <h1>💻 {role} Projects</h1>

      {projects.map((project, index) => (
        <div
          key={index}
          style={{
            marginTop: "20px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            background: "#fff",
            color: "#000",
          }}
        >
          <h2>{project.title}</h2>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Projects;