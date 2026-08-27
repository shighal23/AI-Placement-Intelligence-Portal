# pyright: reportMissingImports=false
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from career_coach import generate_career_plan
from career_assessment import assess_career

import os
import uuid
import re

from resume_analyzer import (
    extract_text_from_pdf,
    analyze_resume
)

from jobs import get_jobs

from interview_ai import (
    generate_interview_questions,
    evaluate_interview
)

class CareerCoachRequest(BaseModel):
    role: str
    experience: str
    skills: str
    goal: str

class CareerAssessmentRequest(BaseModel):
    role: str
    skills: str    

# =====================================================
# FASTAPI APP
# =====================================================

app = FastAPI(
    title="AI Placement Intelligence Portal API",
    version="2.0.0"
)


# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)


# =====================================================
# UPLOAD FOLDER
# =====================================================

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


# =====================================================
# HOME API
# =====================================================

@app.get("/")
def home():

    return {
        "success": True,
        "message": (
            "AI Placement Intelligence Portal "
            "Backend is running!"
        ),
        "version": "2.0.0"
    }


# =====================================================
# HEALTH CHECK
# =====================================================

@app.get("/health")
def health_check():

    return {
        "success": True,
        "status": "healthy",
        "message": "Backend is working properly."
    }


# =====================================================
# RESUME ANALYZER API
# =====================================================

@app.post("/analyze-resume")
async def analyze_resume_api(
    file: UploadFile = File(...)
):

    # -----------------------------------------------
    # CHECK FILE
    # -----------------------------------------------

    if not file.filename:

        return {
            "success": False,
            "message": "No file selected."
        }


    # -----------------------------------------------
    # CHECK PDF
    # -----------------------------------------------

    if not file.filename.lower().endswith(".pdf"):

        return {
            "success": False,
            "message": "Only PDF files are supported."
        }


    # -----------------------------------------------
    # READ FILE
    # -----------------------------------------------

    file_content = await file.read()


    # -----------------------------------------------
    # MAXIMUM FILE SIZE = 5 MB
    # -----------------------------------------------

    max_size = 5 * 1024 * 1024

    if len(file_content) > max_size:

        return {
            "success": False,
            "message": "File size should be less than 5 MB."
        }


    # -----------------------------------------------
    # CREATE UNIQUE FILE NAME
    # -----------------------------------------------

    file_id = str(
        uuid.uuid4()
    )

    file_path = os.path.join(
        UPLOAD_FOLDER,
        f"{file_id}.pdf"
    )


    try:

        # -------------------------------------------
        # SAVE PDF
        # -------------------------------------------

        with open(
            file_path,
            "wb"
        ) as buffer:

            buffer.write(
                file_content
            )


        # -------------------------------------------
        # EXTRACT TEXT
        # -------------------------------------------

        text = extract_text_from_pdf(
            file_path
        )


        # -------------------------------------------
        # CHECK EXTRACTED TEXT
        # -------------------------------------------

        if not text or not text.strip():

            return {
                "success": False,
                "message": (
                    "Could not extract text "
                    "from the PDF."
                )
            }


        # -------------------------------------------
        # ANALYZE RESUME
        # -------------------------------------------

        result = analyze_resume(
            text
        )


        # -------------------------------------------
        # RESPONSE
        # -------------------------------------------

        return {

            "success": True,

            "filename": file.filename,

            "analysis": result

        }


    except Exception as error:

        print(
            "\nRESUME ANALYZER ERROR:"
        )

        print(
            str(error)
        )

        return {

            "success": False,

            "message": str(error)

        }


    finally:

        # -------------------------------------------
        # DELETE TEMPORARY PDF
        # -------------------------------------------

        if os.path.exists(
            file_path
        ):

            os.remove(
                file_path
            )


# =====================================================
# LIVE JOBS API
# =====================================================

@app.get("/jobs")
def jobs_api():

    try:

        jobs = get_jobs()


        return {

            "success": True,

            "count": len(jobs),

            "jobs": jobs

        }


    except Exception as error:

        print(
            "\nJOBS API ERROR:"
        )

        print(
            str(error)
        )


        return {

            "success": False,

            "count": 0,

            "jobs": [],

            "message": str(error)

        }


# =====================================================
# AI INTERVIEW - GENERATE QUESTIONS
# =====================================================

@app.post("/generate-interview")
async def generate_interview_api(
    data: dict
):

    try:

        print(
            "\n=============================="
        )

        print(
            "AI INTERVIEW REQUEST"
        )

        print(
            "=============================="
        )


        # -------------------------------------------
        # GET ROLE
        # -------------------------------------------

        role = data.get(
            "role"
        )


        # -------------------------------------------
        # GET EXPERIENCE
        # -------------------------------------------

        experience = data.get(
            "experience",
            data.get(
                "level",
                "Fresher"
            )
        )


        print(
            "Role:",
            role
        )

        print(
            "Experience:",
            experience
        )


        # -------------------------------------------
        # VALIDATE ROLE
        # -------------------------------------------

        if not role:

            return {

                "success": False,

                "message": (
                    "Target role is required."
                )

            }


        if not experience:

            experience = "Fresher"


        # -------------------------------------------
        # GENERATE QUESTIONS USING GROQ
        # -------------------------------------------

        result = generate_interview_questions(
            role,
            experience
        )


        if not result:

            return {

                "success": False,

                "message": (
                    "AI did not generate questions."
                )

            }


        # -------------------------------------------
        # CONVERT RESULT TO LIST
        # -------------------------------------------

        if isinstance(
            result,
            str
        ):

            lines = result.splitlines()

            questions = []


            for line in lines:

                line = line.strip()


                if not line:
                    continue


                # Remove numbering
                line = re.sub(
                    r"^\s*\d+\s*[\.\)\-:]\s*",
                    "",
                    line
                ).strip()


                # Remove markdown heading
                if line.startswith("#"):

                    line = (
                        line
                        .lstrip("#")
                        .strip()
                    )


                # Remove bullet
                line = re.sub(
                    r"^[\-\*\•]\s*",
                    "",
                    line
                ).strip()


                if len(line) >= 10:

                    questions.append(
                        line
                    )


        elif isinstance(
            result,
            list
        ):

            questions = result


        else:

            questions = []


        # -------------------------------------------
        # CLEAN QUESTIONS
        # -------------------------------------------

        cleaned_questions = []

        seen_questions = set()


        for question in questions:

            if not isinstance(
                question,
                str
            ):
                continue


            question = question.strip()


            if len(question) < 10:
                continue


            # Remove duplicates
            normalized = (
                question
                .lower()
                .strip()
            )


            if normalized in seen_questions:
                continue


            seen_questions.add(
                normalized
            )


            cleaned_questions.append(
                question
            )


        # -------------------------------------------
        # LIMIT TO 10
        # -------------------------------------------

        cleaned_questions = (
            cleaned_questions[:10]
        )


        # -------------------------------------------
        # VALIDATE
        # -------------------------------------------

        if len(cleaned_questions) == 0:

            return {

                "success": False,

                "message": (
                    "AI did not return valid "
                    "interview questions."
                )

            }


        print(
            f"Questions generated: "
            f"{len(cleaned_questions)}"
        )


        # -------------------------------------------
        # FINAL RESPONSE
        # -------------------------------------------

        return {

            "success": True,

            "role": role,

            "experience": experience,

            "total_questions": (
                len(cleaned_questions)
            ),

            "questions": (
                cleaned_questions
            )

        }


    except Exception as error:

        print(
            "\nAI INTERVIEW ERROR:"
        )

        print(
            str(error)
        )


        return {

            "success": False,

            "message": str(error)

        }


# =====================================================
# INTERVIEW RESULT - AI EVALUATION
# =====================================================

@app.post("/interview-result")
async def interview_result_api(
    data: dict
):

    try:

        print(
            "\n=============================="
        )

        print(
            "AI INTERVIEW EVALUATION"
        )

        print(
            "=============================="
        )


        # -------------------------------------------
        # GET QUESTIONS
        # -------------------------------------------

        questions = data.get(
            "questions",
            []
        )


        # -------------------------------------------
        # GET ANSWERS
        # -------------------------------------------

        answers = data.get(
            "answers",
            []
        )


        # -------------------------------------------
        # GET ROLE
        # -------------------------------------------

        role = data.get(
            "role",
            "Unknown Role"
        )


        # -------------------------------------------
        # GET EXPERIENCE
        # -------------------------------------------

        experience = data.get(
            "experience",
            data.get(
                "level",
                "Fresher"
            )
        )


        print(
            "Role:",
            role
        )

        print(
            "Experience:",
            experience
        )


        # -------------------------------------------
        # VALIDATE QUESTIONS
        # -------------------------------------------

        if not isinstance(
            questions,
            list
        ) or not questions:

            return {

                "success": False,

                "message": (
                    "No interview questions found."
                )

            }


        # -------------------------------------------
        # VALIDATE ANSWERS
        # -------------------------------------------

        if not isinstance(
            answers,
            list
        ):

            return {

                "success": False,

                "message": (
                    "Invalid interview answers."
                )

            }


        # -------------------------------------------
        # CHECK ANSWER COUNT
        # -------------------------------------------

        if len(answers) == 0:

            return {

                "success": False,

                "message": (
                    "Please answer at least "
                    "one interview question."
                )

            }


        # -------------------------------------------
        # LIMIT ANSWERS
        # -------------------------------------------

        answers = answers[:len(questions)]

        # -------------------------------------------
        # DISPLAY ANSWER COUNT
        # -------------------------------------------

        answered_questions = 0


        for answer in answers:

            if isinstance(
                answer,
                dict
            ):

                answer_text = answer.get(
                    "answer",
                    ""
                )

            else:

                answer_text = str(
                    answer
                )


            if answer_text.strip():

                answered_questions += 1


        total_questions = len(
            questions
        )


        print(
            "Total Questions:",
            total_questions
        )

        print(
            "Answered Questions:",
            answered_questions
        )


        # -------------------------------------------
        # AI EVALUATION
        # -------------------------------------------

        evaluation = evaluate_interview(

            role=role,

            experience=experience,

            questions=questions,

            answers=answers

        )


        if not evaluation:

            return {

                "success": False,

                "message": (
                    "AI could not evaluate "
                    "the interview."
                )

            }


        # -------------------------------------------
        # COMPLETION PERCENTAGE
        # -------------------------------------------

        completion_percentage = round(

            (
                answered_questions
                /
                total_questions
            )
            * 100

        )


        # -------------------------------------------
        # PERFORMANCE
        # -------------------------------------------

        overall_score = int(
            evaluation.get(
                "overall_score",
                0
            )
        )


        if overall_score >= 85:

            performance = "Excellent"

            message = (
                "Excellent performance! "
                "You demonstrated strong "
                "technical and communication skills."
            )


            recommendation = (
                "Keep practicing advanced "
                "technical and real-world "
                "problem-solving questions."
            )


        elif overall_score >= 70:

            performance = "Good"

            message = (
                "Good performance! "
                "You have a solid interview foundation."
            )


            recommendation = (
                "Improve technical depth and "
                "practice more role-specific questions."
            )


        elif overall_score >= 60:

            performance = "Average"

            message = (
                "You have a good starting point, "
                "but some areas need improvement."
            )


            recommendation = (
                "Focus on technical concepts, "
                "projects and communication."
            )


        else:

            performance = "Needs Improvement"

            message = (
                "Keep practicing! "
                "Your interview preparation "
                "needs more improvement."
            )


            recommendation = (
                "Start with core concepts and "
                "practice mock interviews regularly."
            )


        # -------------------------------------------
        # FINAL RESULT
        # -------------------------------------------

        final_result = {

            "success": True,

            "role": role,

            "experience": experience,

            "total_questions": total_questions,

            "answered_questions": answered_questions,

            "completion_percentage": (
                completion_percentage
            ),

            # AI SCORES
            "score": overall_score,

            "overall_score": overall_score,

            "technical_score": evaluation.get(
                "technical_score",
                0
            ),

            "problem_solving_score": evaluation.get(
                "problem_solving_score",
                0
            ),

            "communication_score": evaluation.get(
                "communication_score",
                0
            ),

            "role_knowledge_score": evaluation.get(
                "role_knowledge_score",
                0
            ),

            # PERFORMANCE
            "performance": performance,

            "status": evaluation.get(
                "status",
                "Needs Improvement"
            ),

            # AI FEEDBACK
            "strengths": evaluation.get(
                "strengths",
                []
            ),

            "improvements": evaluation.get(
                "improvements",
                []
            ),

            "feedback": evaluation.get(
                "feedback",
                ""
            ),

            "message": message,

            "recommendation": recommendation,

            "interview_status": (
                "Interview Completed Successfully"
            )

        }


        # -------------------------------------------
        # PRINT RESULT
        # -------------------------------------------

        print(
            "\nAI EVALUATION RESULT:"
        )

        print(
            final_result
        )


        # -------------------------------------------
        # RETURN RESULT
        # -------------------------------------------

        return final_result


    except Exception as error:

        print(
            "\nINTERVIEW RESULT ERROR:"
        )

        print(
            str(error)
        )


        return {

            "success": False,

            "message": str(error)

        }

@app.post("/career-coach")
async def career_coach(request: CareerCoachRequest):

    try:
        result = generate_career_plan(
            role=request.role,
            experience=request.experience,
            skills=request.skills,
            goal=request.goal
        )

        return {
            "success": True,
            "data": result
        }

    except Exception as e:
        print("Career Coach Error:", str(e))

        return {
            "success": False,
            "message": str(e)
        }

@app.post("/career-assessment")
async def career_assessment(
    request: CareerAssessmentRequest
):

    result = assess_career(
        request.role,
        request.skills
    ) 

    return {
        "success": True,
        "data": result
    }