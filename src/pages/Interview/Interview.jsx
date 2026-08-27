import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Interview.css";

function Interview() {
  // ==========================================
  // STATE
  // ==========================================

  const [role, setRole] = useState("");
  const [level, setLevel] = useState("Fresher");

  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);

  const [error, setError] = useState("");

  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const [history, setHistory] = useState([]);

  // ==========================================
  // LOAD INTERVIEW HISTORY
  // ==========================================

  useEffect(() => {
    const savedHistory = localStorage.getItem("interviewHistory");

    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);

        if (Array.isArray(parsedHistory)) {
          setHistory(parsedHistory);
        }
      } catch (err) {
        console.error("Interview history error:", err);
        localStorage.removeItem("interviewHistory");
      }
    }
  }, []);

  // ==========================================
  // START INTERVIEW
  // ==========================================

  const startInterview = async () => {
    if (!role) {
      setError("Please select a target role.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-interview",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role,
            level,
          }),
        }
      );

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "Invalid response received from the backend."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to generate interview questions."
        );
      }

      if (
        !Array.isArray(data.questions) ||
        data.questions.length === 0
      ) {
        throw new Error(
          "AI did not return any interview questions."
        );
      }

      setQuestions(data.questions);
      setCurrentQuestion(0);
      setAnswers([]);
      setAnswer("");
      setShowResult(false);
      setResult(null);
      setStarted(true);
    } catch (err) {
      console.error("Interview generation error:", err);

      if (err.name === "TypeError") {
        setError(
          "Backend se connection nahi ho pa raha. Make sure your backend is running on http://127.0.0.1:8000."
        );
      } else {
        setError(
          err.message ||
            "Unable to start the interview."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // SUBMIT ANSWER
  // ==========================================

  const submitAnswer = () => {
    if (!answer.trim()) {
      setError(
        "Please write an answer before continuing."
      );
      return;
    }

    if (
      !questions.length ||
      !questions[currentQuestion]
    ) {
      setError(
        "Question not found. Please restart the interview."
      );
      return;
    }

    setError("");

    const newAnswer = {
      question: questions[currentQuestion],
      answer: answer.trim(),
    };

    const updatedAnswers = [
      ...answers,
      newAnswer,
    ];

    setAnswers(updatedAnswers);
    setAnswer("");

    // ========================================
    // NEXT QUESTION
    // ========================================

    if (
      currentQuestion <
      questions.length - 1
    ) {
      setCurrentQuestion(
        (previousQuestion) =>
          previousQuestion + 1
      );
    } else {
      // ======================================
      // LAST QUESTION
      // ======================================

      finishInterview(updatedAnswers);
    }
  };

  // ==========================================
  // FINISH INTERVIEW
  // ==========================================

  const finishInterview = (finalAnswers) => {
    const totalQuestions =
      questions.length;

    const answeredQuestions =
      finalAnswers.length;

    const completionScore =
      totalQuestions > 0
        ? Math.round(
            (answeredQuestions /
              totalQuestions) *
              100
          )
        : 0;

    const interviewResult = {
      id: Date.now(),
      role,
      level,
      score: completionScore,
      totalQuestions,
      answeredQuestions,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };

    // ========================================
    // SAVE HISTORY
    // ========================================

    const updatedHistory = [
      interviewResult,
      ...history,
    ];

    localStorage.setItem(
      "interviewHistory",
      JSON.stringify(updatedHistory)
    );

    // ========================================
    // SAVE LATEST SCORE
    // ========================================

    localStorage.setItem(
      "latestInterviewScore",
      completionScore.toString()
    );

    // ========================================
    // UPDATE STATE
    // ========================================

    setHistory(updatedHistory);
    setResult(interviewResult);

    setStarted(false);
    setShowResult(true);
  };

  // ==========================================
  // RETAKE INTERVIEW
  // ==========================================

  const retakeInterview = () => {
    setShowResult(false);
    setResult(null);

    setQuestions([]);
    setCurrentQuestion(0);

    setAnswers([]);
    setAnswer("");

    setError("");
    setStarted(false);
  };

  // ==========================================
  // RESET / EXIT INTERVIEW
  // ==========================================

  const resetInterview = () => {
    setStarted(false);
    setShowResult(false);

    setQuestions([]);
    setCurrentQuestion(0);

    setAnswer("");
    setAnswers([]);

    setResult(null);
    setError("");
  };

  // ==========================================
  // SIDEBAR
  // ==========================================

  const Sidebar = () => (
    <aside className="interview-sidebar">
      <div className="interview-logo">
        AI<span>Placement</span>
      </div>

      <nav className="interview-menu">
        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

        <Link to="/resume-analyzer">
          📄 Resume Analyzer
        </Link>

        <Link to="/jobs">
          💼 Live Jobs
        </Link>

        <Link
          to="/interview"
          className="active"
        >
          🤖 AI Interview
        </Link>

        <Link to="/career-coach">
          🧠 Career Coach
        </Link>

        <Link to="/analytics">
          📈 Analytics
        </Link>
      </nav>

      <div className="interview-sidebar-bottom">
        <Link to="/">
          🏠 Back to Home
        </Link>
      </div>
    </aside>
  );

  // ==========================================
  // RESULT SCREEN
  // ==========================================

  if (showResult && result) {
    return (
      <div className="interview-page">
        <Sidebar />

        <main className="interview-main">
          <section className="interview-result">

            {/* SUCCESS */}

            <div className="result-success-icon">
              🎉
            </div>

            <p className="result-label">
              INTERVIEW COMPLETED
            </p>

            <h1>
              Great Job!
            </h1>

            <p className="result-subtitle">
              You have successfully completed
              your AI mock interview.
            </p>

            {/* SCORE */}

            <div className="score-card">

              <div className="score-circle">
                <strong>
                  {result.score}%
                </strong>

                <span>
                  Score
                </span>
              </div>

              <div className="score-details">
                <p>
                  TARGET ROLE
                </p>

                <h3>
                  {result.role}
                </h3>

                <p>
                  EXPERIENCE LEVEL
                </p>

                <h3>
                  {result.level}
                </h3>
              </div>

            </div>

            {/* PERFORMANCE */}

            <div className="performance-card">

              <div className="performance-icon">
                {result.score >= 80
                  ? "🏆"
                  : result.score >= 60
                  ? "👍"
                  : "💪"}
              </div>

              <div>
                <p>
                  PERFORMANCE
                </p>

                <h2>
                  {result.score >= 80
                    ? "Excellent Performance"
                    : result.score >= 60
                    ? "Good Performance"
                    : "Keep Practicing"}
                </h2>

                <span>
                  {result.score >= 80
                    ? "You are showing strong interview preparation."
                    : result.score >= 60
                    ? "You have a good foundation. Keep practicing."
                    : "Regular practice will help improve your confidence."}
                </span>
              </div>

            </div>

            {/* RESULT STATS */}

            <div className="result-stats">

              <div className="result-stat">
                <strong>
                  {result.totalQuestions}
                </strong>

                <span>
                  🎯 Total Questions
                </span>
              </div>

              <div className="result-stat">
                <strong>
                  {result.answeredQuestions}
                </strong>

                <span>
                  ✅ Questions Answered
                </span>
              </div>

              <div className="result-stat">
                <strong>
                  {result.score}%
                </strong>

                <span>
                  📊 Completion Score
                </span>
              </div>

            </div>

            {/* ANNOUNCEMENT */}

            <div className="announcement-card">

              <span>
                💡
              </span>

              <div>
                <h3>
                  Keep Improving
                </h3>

                <p>
                  Practice regularly and focus on
                  giving clear, structured and
                  practical answers during real
                  interviews.
                </p>
              </div>

            </div>

            {/* ACTION BUTTONS */}

            <div className="result-buttons">

              <button
                type="button"
                className="retake-btn"
                onClick={retakeInterview}
              >
                🔄 Retake Interview
              </button>

              <Link
                to="/dashboard"
                className="dashboard-btn"
              >
                📊 Go to Dashboard
              </Link>

            </div>

            {/* ANSWER SUMMARY */}

            <div className="answer-summary">

              <h2>
                Answer Summary
              </h2>

              <p>
                Review the answers you provided
                during this interview.
              </p>

              {answers.length === 0 ? (
                <p>
                  No answer summary available.
                </p>
              ) : (
                answers.map(
                  (item, index) => (
                    <div
                      className="summary-item"
                      key={`${result.id}-${index}`}
                    >

                      <div className="summary-question">

                        <strong>
                          Question {index + 1}
                        </strong>

                        <span className="answer-correct">
                          ✓ Answered
                        </span>

                      </div>

                      <p>
                        {item.question}
                      </p>

                      <div className="user-answer">

                        <strong>
                          Your Answer
                        </strong>

                        <span>
                          {item.answer}
                        </span>

                      </div>

                    </div>
                  )
                )
              )}

            </div>

            {/* HISTORY */}

            <div className="history-section">

              <div className="history-heading">

                <div>
                  <p>
                    YOUR PROGRESS
                  </p>

                  <h2>
                    Interview History
                  </h2>
                </div>

              </div>

              {history.length === 0 ? (
                <p className="no-history">
                  No previous interviews found.
                </p>
              ) : (
                <div className="history-list">

                  {history
                    .slice(0, 5)
                    .map((item) => (
                      <div
                        className="history-item"
                        key={item.id}
                      >

                        <div>
                          <strong>
                            {item.role}
                          </strong>

                          <small>
                            {item.level} •{" "}
                            {item.date}
                          </small>
                        </div>

                        <div className="history-score">
                          {item.score}%
                        </div>

                      </div>
                    ))}

                </div>
              )}

            </div>

          </section>
        </main>
      </div>
    );
  }

  // ==========================================
  // NORMAL INTERVIEW PAGE
  // ==========================================

  return (
    <div className="interview-page">

      <Sidebar />

      <main className="interview-main">

        {!started ? (
          <>
            {/* HEADER */}

            <div className="interview-header">

              <p>
                AI INTERVIEW PREPARATION
              </p>

              <h1>
                Practice Your Interview
              </h1>

              <span>
                Get personalized interview
                questions generated by AI
                for your target role.
              </span>

            </div>

            {/* START CARD */}

            <section className="interview-start-card">

              <div className="interview-icon">
                🤖
              </div>

              <h2>
                Start AI Mock Interview
              </h2>

              <p>
                Select your target role and
                experience level. Our AI will
                generate personalized interview
                questions for you.
              </p>

              {/* ROLE */}

              <div className="form-group">

                <label htmlFor="target-role">
                  Target Role
                </label>

                <select
                  id="target-role"
                  value={role}
                  onChange={(e) => {
                    setRole(e.target.value);
                    setError("");
                  }}
                  disabled={loading}
                >

                  <option value="">
                    Select your role
                  </option>

                  <option value="AI/ML Engineer">
                    AI / ML Engineer
                  </option>

                  <option value="Software Developer">
                    Software Developer
                  </option>

                  <option value="Data Scientist">
                    Data Scientist
                  </option>

                  <option value="Frontend Developer">
                    Frontend Developer
                  </option>

                  <option value="Backend Developer">
                    Backend Developer
                  </option>

                </select>

              </div>

              {/* EXPERIENCE */}

              <div className="form-group">

                <label htmlFor="experience-level">
                  Experience Level
                </label>

                <select
                  id="experience-level"
                  value={level}
                  onChange={(e) =>
                    setLevel(e.target.value)
                  }
                  disabled={loading}
                >

                  <option value="Fresher">
                    Fresher
                  </option>

                  <option value="Intermediate">
                    Intermediate
                  </option>

                  <option value="Experienced">
                    Experienced
                  </option>

                </select>

              </div>

              {/* ERROR */}

              {error && (
                <div className="interview-error">
                  ⚠️ {error}
                </div>
              )}

              {/* START BUTTON */}

              <button
                type="button"
                className="start-btn"
                disabled={!role || loading}
                onClick={startInterview}
              >
                {loading
                  ? "⏳ AI is generating questions..."
                  : "🤖 Start AI Interview"}
              </button>

            </section>
          </>
        ) : (
          /* QUESTION CARD */

          <section className="question-card">

            {/* QUESTION TOP */}

            <div className="question-top">

              <span>
                QUESTION{" "}
                {currentQuestion + 1}{" "}
                /{" "}
                {questions.length}
              </span>

              <span>
                {level}
              </span>

            </div>

            {/* PROGRESS */}

            <div className="progress">

              <div
                className="progress-inner"
                style={{
                  width: `${
                    ((currentQuestion + 1) /
                      questions.length) *
                    100
                  }%`,
                }}
              />

            </div>

            {/* AI BADGE */}

            <div className="ai-question-badge">
              🤖 AI GENERATED QUESTION
            </div>

            {/* QUESTION */}

            <h1>
              {questions[currentQuestion]}
            </h1>

            {/* ANSWER */}

            <textarea
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setError("");
              }}
              placeholder="Type your answer here..."
              aria-label="Interview answer"
            />

            {/* ERROR */}

            {error && (
              <div className="interview-error">
                ⚠️ {error}
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="button"
              className="submit-answer-btn"
              onClick={submitAnswer}
            >
              {currentQuestion ===
              questions.length - 1
                ? "Finish Interview"
                : "Submit & Next →"}
            </button>

            {/* EXIT */}

            <button
              type="button"
              className="exit-interview-btn"
              onClick={resetInterview}
            >
              Exit Interview
            </button>

          </section>
        )}

      </main>
    </div>
  );
}

export default Interview;