import fitz


SKILLS = [
    "python",
    "java",
    "c++",
    "javascript",
    "react",
    "node.js",
    "html",
    "css",
    "sql",
    "mysql",
    "mongodb",
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "nlp",
    "tensorflow",
    "pytorch",
    "scikit-learn",
    "pandas",
    "numpy",
    "git",
    "github",
    "docker",
    "aws",
]


def extract_text_from_pdf(file_path):
    document = fitz.open(file_path)

    text = ""

    for page in document:
        text += page.get_text()

    document.close()

    return text


def analyze_resume(text):

    text_lower = text.lower()

    detected_skills = []

    for skill in SKILLS:
        if skill.lower() in text_lower:
            detected_skills.append(skill)

    skill_score = min(
        int((len(detected_skills) / 10) * 100),
        100
    )

    sections = {
        "education": "education" in text_lower,
        "experience": "experience" in text_lower,
        "projects": "projects" in text_lower,
        "skills": "skills" in text_lower,
        "contact": any(
            word in text_lower
            for word in ["email", "phone", "linkedin"]
        ),
    }

    section_score = (
        sum(sections.values()) / len(sections)
    ) * 100

    ats_score = round(
        (skill_score * 0.6) +
        (section_score * 0.4)
    )

    suggestions = []

    if not sections["projects"]:
        suggestions.append(
            "Add a Projects section to highlight your practical work."
        )

    if not sections["experience"]:
        suggestions.append(
            "Add internship, training or experience details."
        )

    if not sections["education"]:
        suggestions.append(
            "Add a clear Education section."
        )

    if len(detected_skills) < 5:
        suggestions.append(
            "Add more relevant technical skills to your resume."
        )

    if not suggestions:
        suggestions.append(
            "Your resume has a good structure. Keep improving your skills and achievements."
        )

    return {
        "ats_score": ats_score,
        "skills": detected_skills,
        "skill_count": len(detected_skills),
        "sections": sections,
        "suggestions": suggestions,
    }