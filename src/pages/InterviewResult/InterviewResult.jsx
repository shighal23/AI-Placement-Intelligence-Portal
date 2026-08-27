import React, { useState } from "react";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  Bot,
  History,
  User,
  Settings,
  LogOut,
  Download,
  Target,
  CheckCircle2,
  Briefcase,
  RefreshCw,
  BarChart3,
  ChevronRight,
  MessageCircle,
  FileCheck2,
  Code2,
  Trophy,
  Medal,
  Brain,
} from "lucide-react";

import "./InterviewResult.css";

const InterviewResult = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ==========================================
  // RESULT DATA
  // ==========================================

  const result =
    location.state?.result || {};

  const role =
    result.role ||
    location.state?.role ||
    "AI/ML Engineer";

  const experience =
    result.experience ||
    result.level ||
    location.state?.experience ||
    "Fresher";

  const totalQuestions =
    Number(
      result.total_questions ??
        result.totalQuestions
    ) ||
    location.state?.questions?.length ||
    10;

  const answeredQuestions =
    Number(
      result.answered_questions ??
        result.answeredQuestions
    ) ||
    location.state?.answers?.length ||
    0;

  const completion =
    Number(result.completion) ||
    Number(result.score) ||
    Math.round(
      (answeredQuestions /
        Math.max(totalQuestions, 1)) *
        100
    );

  const overallScore =
    Number(
      result.overall_score ??
        result.overallScore
    ) ||
    Number(result.score) ||
    86;

  const technicalScore =
    Number(result.technical_score) || 88;

  const problemSolvingScore =
    Number(result.problem_solving_score) ||
    85;

  const communicationScore =
    Number(result.communication_score) ||
    84;

  const roleKnowledgeScore =
    Number(result.role_knowledge_score) ||
    87;

  // ==========================================
  // STRENGTHS
  // ==========================================

  const strengths =
    Array.isArray(result.strengths) &&
    result.strengths.length
      ? result.strengths
      : [
          "Strong Technical Understanding",
          "Good Problem Solving Ability",
          "Consistent Interview Performance",
        ];

  // ==========================================
  // IMPROVEMENTS
  // ==========================================

  const improvements =
    Array.isArray(result.improvements) &&
    result.improvements.length
      ? result.improvements
      : [
          {
            title:
              "Clarity in Communication",

            description:
              "Express your thoughts in a clear and concise manner. Avoid unnecessary filler words and focus on delivering direct answers.",

            priority: "High Priority",

            icon: "communication",
          },

          {
            title:
              "Structured Answers",

            description:
              "Organize your responses logically. Using frameworks such as STAR can make your answers easier to understand.",

            priority: "High Priority",

            icon: "structured",
          },

          {
            title:
              "Practical Examples",

            description:
              "Support your technical answers with real-world projects, implementation details and practical examples.",

            priority: "Medium Priority",

            icon: "practical",
          },
        ];

  const feedback =
    result.feedback ||
    "You demonstrated a good understanding of the interview topics and completed the interview successfully. Continue practicing to improve confidence, clarity and practical communication.";

  // ==========================================
  // ACTIONS
  // ==========================================

  const handleDownloadReport = () => {
    window.print();
  };

  const handleRetake = () => {
    navigate("/interview");
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="result-page">

      {/* ======================================
          SIDEBAR
      ====================================== */}

      <aside className="result-sidebar">

        <div className="result-logo">
          <div>
            AI Placement
          </div>

          <span>
            Portal
          </span>
        </div>

        <nav className="result-menu">

          <button
            onClick={() =>
              navigate("/dashboard")
            }
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() =>
              navigate("/resume-analyzer")
            }
          >
            <FileText size={19} />
            <span>
              Resume Analyzer
            </span>
          </button>

          <button
            onClick={() =>
              navigate("/jobs")
            }
          >
            <BriefcaseBusiness
              size={19}
            />
            <span>Live Jobs</span>
          </button>

          <button
            className="active"
            onClick={() =>
              navigate("/interview")
            }
          >
            <Bot size={19} />
            <span>AI Interview</span>
          </button>

          <button
            onClick={() =>
              navigate("/history")
            }
          >
            <History size={19} />
            <span>History</span>
          </button>

          <button
            onClick={() =>
              navigate("/profile")
            }
          >
            <User size={19} />
            <span>Profile</span>
          </button>

          <button
            onClick={() =>
              navigate("/settings")
            }
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <button
            onClick={() =>
              navigate("/")
            }
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>

        </nav>

        <div className="practice-card">

          <div className="practice-icon">
            <Trophy size={26} />
          </div>

          <h3>
            Keep Practicing!
          </h3>

          <p>
            Consistent practice is the key
            to cracking your dream job
            interview.
          </p>

          <button
            onClick={handleRetake}
          >
            Start New Interview
          </button>

        </div>

      </aside>

      {/* ======================================
          MAIN
      ====================================== */}

      <main className="result-main">

        {/* HEADER */}

        <header className="result-header">

          <div className="result-title-area">

            <div className="result-title-icon">
              <BarChart3 size={25} />
            </div>

            <div>

              <h1>
                Interview Result
              </h1>

              <p>
                Here's your AI-powered
                interview performance
                analysis
              </p>

            </div>

          </div>

          <button
            className="download-btn"
            onClick={
              handleDownloadReport
            }
          >
            <Download size={17} />
            Download Report
          </button>

        </header>

        {/* ======================================
            STAT CARDS
        ====================================== */}

        <section className="result-stat-grid">

          <div className="result-stat-card">

            <div className="stat-icon purple">
              <Target size={26} />
            </div>

            <div className="stat-content">

              <div className="stat-number-row">

                <strong>
                  {totalQuestions}
                </strong>

                <span className="stat-out-of">
                  Questions
                </span>

              </div>

              <h4>
                Total Questions
              </h4>

            </div>

          </div>

          <div className="result-stat-card">

            <div className="stat-icon green">
              <CheckCircle2 size={26} />
            </div>

            <div className="stat-content">

              <div className="stat-number-row">

                <strong className="green-text">
                  {answeredQuestions}
                </strong>

                <span className="stat-out-of">
                  Answered
                </span>

              </div>

              <h4>
                Answered Questions
              </h4>

            </div>

          </div>

          <div className="result-stat-card">

            <div className="stat-icon orange">
              <Briefcase size={26} />
            </div>

            <div className="stat-content">

              <strong className="role-name">
                {role}
              </strong>

              <h4>
                Target Role
              </h4>

            </div>

          </div>

        </section>

        {/* FEEDBACK TITLE */}

        <div className="feedback-section-title">

          <BarChart3 size={23} />

          <h2>
            Interview Feedback
          </h2>

          <span>
            💪
          </span>

        </div>

        {/* ======================================
            FEEDBACK LAYOUT
        ====================================== */}

        <section className="feedback-layout">

          {/* STRENGTH */}

          <div className="strength-card">

            <div className="feedback-card-heading green-heading">

              <div className="small-feedback-icon green-bg">
                <CheckCircle2
                  size={19}
                />
              </div>

              <h2>
                Your Strengths
              </h2>

            </div>

            <p className="strength-description">
              {feedback}
            </p>

            <div className="strength-list">

              {strengths
                .slice(0, 3)
                .map(
                  (
                    strength,
                    index
                  ) => (
                    <div
                      className="strength-item"
                      key={index}
                    >

                      <CheckCircle2
                        size={16}
                      />

                      <span>
                        {typeof strength ===
                        "string"
                          ? strength
                          : strength.title}
                      </span>

                    </div>
                  )
                )}

            </div>

            <div className="strength-medal">
              <Medal size={38} />
            </div>

          </div>

          {/* IMPROVEMENTS */}

          <div className="improvement-card">

            <div className="improvement-header">

              <div className="small-feedback-icon red-bg">

                <Target size={19} />

              </div>

              <div>

                <h2>
                  Areas to Improve
                </h2>

                <p>
                  Focus on these areas to
                  make your interview
                  answers more effective.
                </p>

              </div>

            </div>

            <div className="improvement-list">

              {improvements
                .slice(0, 3)
                .map(
                  (item, index) => (
                    <ImprovementItem
                      key={index}
                      item={
                        typeof item ===
                        "string"
                          ? {
                              title: item,
                              description:
                                "Focus on improving this area during your next interview.",
                              priority:
                                "Medium Priority",
                              icon:
                                "practical",
                            }
                          : item
                      }
                    />
                  )
                )}

            </div>

          </div>

          {/* RIGHT */}

          <div className="right-feedback-column">

            {/* QUICK ACTIONS */}

            <div className="quick-actions-card">

              <div className="side-card-title">
                <span>
                  🚀
                </span>

                <h3>
                  Quick Actions
                </h3>
              </div>

              <button
                className="quick-action purple-action"
                onClick={
                  handleRetake
                }
              >

                <div>

                  <RefreshCw
                    size={17}
                  />

                  <span>
                    Retake Interview
                  </span>

                </div>

                <ChevronRight
                  size={17}
                />

              </button>

              <button
                className="quick-action green-action"
                onClick={
                  handleDashboard
                }
              >

                <div>

                  <LayoutDashboard
                    size={17}
                  />

                  <span>
                    Go to Dashboard
                  </span>

                </div>

                <ChevronRight
                  size={17}
                />

              </button>

            </div>

            {/* PRO TIP */}

            <div className="pro-tip-card">

              <div className="side-card-title">

                <span>
                  💡
                </span>

                <h3>
                  Pro Tip
                </h3>

              </div>

              <p>
                Practice your answers aloud
                and use real project examples.
                This improves confidence and
                makes your responses more
                convincing.
              </p>

            </div>

          </div>

        </section>

        {/* ======================================
            PERFORMANCE
        ====================================== */}

        <section className="score-details-card">

          <div className="score-details-header">

            <div>

              <span>
                AI EVALUATION
              </span>

              <h2>
                Performance Overview
              </h2>

            </div>

            <div className="overall-score">

              {overallScore}

              <small>
                /100
              </small>

            </div>

          </div>

          <ScoreRow
            icon={
              <Code2 size={18} />
            }
            title="Technical Knowledge"
            score={technicalScore}
            type="purple"
          />

          <ScoreRow
            icon={
              <Brain size={18} />
            }
            title="Problem Solving"
            score={
              problemSolvingScore
            }
            type="green"
          />

          <ScoreRow
            icon={
              <MessageCircle
                size={18}
              />
            }
            title="Communication"
            score={
              communicationScore
            }
            type="blue"
          />

          <ScoreRow
            icon={
              <Briefcase
                size={18}
              />
            }
            title="Role Knowledge"
            score={
              roleKnowledgeScore
            }
            type="orange"
          />

        </section>

        {/* ======================================
            HISTORY
        ====================================== */}

        <section className="history-card">

          <div className="history-heading">

            <span>
              YOUR PROGRESS
            </span>

            <h2>
              Interview History
            </h2>

          </div>

          <HistoryRow
            role={role}
            experience={experience}
            date={
              result.date ||
              new Date()
            }
            progress={completion}
          />

          <HistoryRow
            role="Frontend Developer"
            experience="Fresher"
            date={
              new Date(
                Date.now() -
                  86400000
              )
            }
            progress={100}
          />

          <HistoryRow
            role="AI/ML Engineer"
            experience="Fresher"
            date={
              new Date(
                Date.now() -
                  2 * 86400000
              )
            }
            progress={100}
          />

        </section>

        {/* ======================================
            ACTIONS
        ====================================== */}

        <div className="result-actions">

          <button
            className="retake-button"
            onClick={
              handleRetake
            }
          >
            <RefreshCw size={17} />
            Retake Interview
          </button>

          <button
            className="dashboard-button"
            onClick={
              handleDashboard
            }
          >
            <LayoutDashboard
              size={17}
            />
            Go to Dashboard
          </button>

        </div>

      </main>

    </div>
  );
};

// ==========================================
// IMPROVEMENT ITEM
// ==========================================

const ImprovementItem = ({
  item,
}) => {
  const [open, setOpen] =
    useState(false);

  const getIcon = () => {
    if (
      item.icon ===
      "communication"
    ) {
      return (
        <MessageCircle
          size={20}
        />
      );
    }

    if (
      item.icon ===
      "structured"
    ) {
      return (
        <FileCheck2
          size={20}
        />
      );
    }

    return (
      <Code2 size={20} />
    );
  };

  const priorityClass =
    item.priority ===
    "High Priority"
      ? "high-priority"
      : "medium-priority";

  return (
    <div
      className={`improvement-item ${
        open
          ? "expanded"
          : ""
      }`}
      onClick={() =>
        setOpen(!open)
      }
    >

      <div className="improvement-icon">
        {getIcon()}
      </div>

      <div className="improvement-content">

        <div className="improvement-title-row">

          <h3>
            {item.title}
          </h3>

          <span
            className={
              priorityClass
            }
          >
            {item.priority}
          </span>

        </div>

        <p
          className={
            open
              ? "show-description"
              : ""
          }
        >
          {item.description}
        </p>

      </div>

      <ChevronRight
        size={18}
        className={`improvement-chevron ${
          open
            ? "rotate"
            : ""
        }`}
      />

    </div>
  );
};

// ==========================================
// SCORE ROW
// ==========================================

const ScoreRow = ({
  icon,
  title,
  score,
  type,
}) => {
  const safeScore = Math.min(
    Math.max(
      Number(score) || 0,
      0
    ),
    100
  );

  return (
    <div className="score-row">

      <div
        className={`score-row-icon ${type}`}
      >
        {icon}
      </div>

      <div className="score-row-content">

        <div className="score-row-title">

          <span>
            {title}
          </span>

          <strong>
            {safeScore}/100
          </strong>

        </div>

        <div className="score-bar">

          <div
            className={`score-bar-fill ${type}`}
            style={{
              width: `${safeScore}%`,
            }}
          />

        </div>

      </div>

    </div>
  );
};

// ==========================================
// HISTORY ROW
// ==========================================

const HistoryRow = ({
  role,
  experience,
  date,
  progress,
}) => {
  let formattedDate = "";

  try {
    formattedDate =
      new Date(
        date
      ).toLocaleDateString(
        "en-US",
        {
          month: "numeric",
          day: "numeric",
          year: "numeric",
        }
      );
  } catch {
    formattedDate =
      String(date);
  }

  const safeProgress =
    Math.min(
      Math.max(
        Number(progress) || 0,
        0
      ),
      100
    );

  return (
    <div className="history-row">

      <div className="history-role">

        <strong>
          {role}
        </strong>

        <span className="experience-badge">
          {experience}
        </span>

        <span className="history-dot">
          •
        </span>

        <span className="history-date">
          {formattedDate}
        </span>

      </div>

      <div className="history-progress-area">

        <strong>
          {safeProgress}%
        </strong>

        <div className="history-progress">

          <div
            style={{
              width: `${safeProgress}%`,
            }}
          />

        </div>

        <ChevronRight
          size={17}
        />

      </div>

    </div>
  );
};

export default InterviewResult;