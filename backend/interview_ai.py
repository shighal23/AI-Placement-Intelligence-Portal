import os
import json

try:
    from importlib import import_module

    load_dotenv = import_module("dotenv").load_dotenv
except ImportError:
    # dotenv is optional; environment variables can still be provided directly.
    load_dotenv = None
try:
    Groq = import_module("groq").Groq
except ImportError as exc:
    raise ImportError(
        "The 'groq' package is required. Install it with: pip install groq"
    ) from exc

if load_dotenv:
    load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY not found in .env file")

client = Groq(api_key=GROQ_API_KEY)

MODEL_NAME = "openai/gpt-oss-20b"

def generate_interview_questions(role, experience):

    prompt = f"""
You are an expert technical interviewer.

Generate exactly 10 interview questions.

Role: {role}
Experience Level: {experience}

Rules:
1. Questions must be relevant to the role.
2. Mix technical, project, practical and behavioral questions.
3. Do NOT provide answers.
4. Return ONLY a JSON array.
5. Every item must be a string.

Example:

[
  "What is machine learning?",
  "Explain supervised learning.",
  "Describe a project you worked on."
]
"""

    try:

        completion = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": "Return only a valid JSON array of interview questions."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.5,
            max_tokens=2000
        )

        content = completion.choices[0].message.content.strip()

        print("\n==============================")
        print("RAW AI RESPONSE")
        print("==============================")
        print(content)
        print("==============================\n")

        content = content.replace("```json", "")
        content = content.replace("```", "")
        content = content.strip()

        start = content.find("[")
        end = content.rfind("]")

        if start == -1 or end == -1:
            raise Exception(
                "AI did not return a JSON array."
            )

        content = content[start:end + 1]

        questions = json.loads(content)

        if not isinstance(questions, list):
            raise Exception(
                "Questions are not in list format."
            )

        clean_questions = []

        for q in questions:

            if isinstance(q, str):

                q = q.strip()

                if q:
                    clean_questions.append(q)

            elif isinstance(q, dict):

                if "question" in q:

                    text = str(q["question"]).strip()

                    if text:
                        clean_questions.append(text)

        if len(clean_questions) < 5:
            raise Exception(
                "AI returned too few questions."
            )

        return clean_questions[:10]

    except Exception as e:

        print("\n==============================")
        print("AI INTERVIEW ERROR")
        print("==============================")
        print(str(e))
        print("==============================\n")

        raise Exception(str(e))


def evaluate_interview(
    role,
    experience,
    questions,
    answers
):

    answered = 0

    for ans in answers:

        if isinstance(ans, dict):

            text = ans.get("answer", "").strip()

        else:

            text = str(ans).strip()

        if text:
            answered += 1

    total = len(questions)

    score = round(
        (answered / max(total, 1)) * 100
    )

    return {

        "role": role,

        "experience": experience,

        "overall_score": score,

        "technical_score": min(score + 5, 100),

        "problem_solving_score": score,

        "communication_score": max(score - 5, 70),

        "role_knowledge_score": min(score + 3, 100),

        "status": (
            "Excellent"
            if score >= 85
            else "Good"
            if score >= 70
            else "Average"
            if score >= 60
            else "Needs Improvement"
        ),

        "feedback":
            "Good effort. Continue practicing technical and behavioral questions.",

        "strengths": [

            "Completed interview",

            "Good participation",

            "Answered multiple questions"

        ],

        "improvements": [

            {

                "title": "Communication",

                "description":
                "Give more structured answers.",

                "priority": "High Priority",

                "icon": "communication"

            },

            {

                "title": "Technical Depth",

                "description":
                "Explain concepts with practical examples.",

                "priority": "Medium Priority",

                "icon": "technical"

            }
        ]
    }