import os
import json
from importlib import import_module

try:
    load_dotenv = import_module("dotenv").load_dotenv
except ImportError as exc:
    raise ImportError(
        "The 'python-dotenv' package is required. Install it with: pip install python-dotenv"
    ) from exc

try:
    Groq = import_module("groq").Groq
except ImportError as exc:
    raise ImportError(
        "The 'groq' package is required. Install it with: pip install groq"
    ) from exc

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY is missing in .env")

client = Groq(api_key=GROQ_API_KEY)

def generate_career_plan(
    role: str,
    experience: str,
    skills: str,
    goal: str
):
    prompt = f"""
You are an expert AI Career Coach.

Create a personalized career development plan for the user.

Target Role:
{role}

Experience Level:
{experience}

Current Skills:
{skills}

Career Goal:
{goal}

Return ONLY valid JSON.

Use exactly this structure:

{{
    "summary": "A short personalized career analysis",
    "roadmap": [
        {{
            "title": "Step title",
            "description": "Detailed explanation",
            "duration": "Example: 2-3 weeks"
        }}
    ],
    "skills": [
        "Skill 1",
        "Skill 2",
        "Skill 3",
        "Skill 4",
        "Skill 5"
    ],
    "projects": [
        {{
            "title": "Project title",
            "description": "Project explanation",
            "technologies": [
                "Technology 1",
                "Technology 2"
            ]
        }}
    ],
    "interview_prep": [
        "Interview preparation point 1",
        "Interview preparation point 2",
        "Interview preparation point 3",
        "Interview preparation point 4"
    ],
    "tips": [
        "Career tip 1",
        "Career tip 2",
        "Career tip 3",
        "Career tip 4"
    ]
}}

Important:
- Make the roadmap practical.
- Consider the user's current skills.
- Recommend skills relevant to the target role.
- Recommend realistic projects.
- Give useful interview preparation advice.
- Do not include markdown.
- Return only JSON.
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {
                "role": "system",
                "content": "You are a professional AI Career Coach. Return only valid JSON."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.5,
        max_tokens=3000
    )

    content = response.choices[0].message.content.strip()

    # Remove markdown JSON wrapper if model returns it
    if content.startswith("```"):
        content = content.replace("```json", "")
        content = content.replace("```", "")
        content = content.strip()

    return json.loads(content)