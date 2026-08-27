import React from "react";

const Projects = () => {
    const projects = [
        {
            title: "AI Resume Analyzer",
            description: "Analyze resumes and provide ATS score."
        },
        {
            title: "Job Recommendation System",
            description: "Recommend jobs based on user skills."
        },
        {
            title: "AI Interview Assistant",
            description: "Generate Intervire questions using AI."
        },
        {
            title: "Fake News Detection",
            description: "Recognize faces using Deep Learning."
        }
    ];

    return (
        <div style={{ padding: "30px" }}>
            <h1>💻 Recommended Projects</h1>

            {projects.map((project, index) => (
                <div
                  key={index}
                  style={{
                    marginTop: "20px",
                    padding: "15px",
                    border: "1px solid #ddd",
                    borderRadius: "10px"
                  }}
                >
                    <h3>{project.title}</h3>  
                    <p>{project.description}</p>
                </div>    
            ))}
        </div>
    );
};

export default Projects;