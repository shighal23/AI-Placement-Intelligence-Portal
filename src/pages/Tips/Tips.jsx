import React from "react";

const Tips = () => {
    const tips = [
        "Practice coding daily.",
        "Build real-world projects.",
        "Improve your LinkedIn profile.",
        "Learn Git & GitHub.",
        "Participate in hackathons.",
        "practice mock interviews.",
        "Keep updating your resume.",
    ];

    return (
        <div style={{ paddinng: "30px "}}>
            <h1>💡 Career Tips</h1>

            {tips.map((tip, index) => (
              <div
                key={index}
                style={{
                  marginTop: "15px",
                  padding: "15px",
                  boder: "1px solid #ddd",
                  borderradius: "10px"
                }}
              >
                ✅ {tip}
              </div>    
            ))}
        </div>
    );
};

export default Tips;