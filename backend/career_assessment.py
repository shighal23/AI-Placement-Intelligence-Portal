ROLE_SKILLS = {
    "AI Engineer": [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "PyTorch",
        "SQL",
        "Docker",
        "FastAPI",
        "NLP"
    ],
    "Software Engineer": [
        "Python",
        "DSA",
        "SQL",
        "Git",
        "OOP",
        "System Design"
    ],
    "Data Scientist": [
        "Python",
        "Pandas",
        "Numpy",
        "SQL",
        "Machine Learning",
        "Statistics"
    ]
}

def assess_career(role, skills_text):
    user_skills = [
        s.strip()
        for s in skills_text.split(",")
        if s.strip()
    ]

    required = ROLE_SKILLS.get(role, [])

    matched = []
    missing = []

    for skill in required:
        if skill.lower() in [
            x.lower() for x in user_skills
        ]:
            matched.append(skill)
        else:
            missing.append(skill)

    score = int(
        (len(matched) / len(required)) * 100
    ) if required else 0

    return {
        "score": score,
        "matched": matched,
        "missing": missing
    }           