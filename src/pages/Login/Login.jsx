import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ==========================================
  // LOGIN
  // ==========================================

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      // Get registered account
      const savedUser = localStorage.getItem("placementUser");

      // Account doesn't exist
      if (!savedUser) {
        setError(
          "Account not found. Please create an account first."
        );
        setLoading(false);
        return;
      }

      // Convert saved data into object
      const user = JSON.parse(savedUser);

      // Check email and password
      if (
        email.trim().toLowerCase() !==
          user.email.trim().toLowerCase() ||
        password !== user.password
      ) {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }

      // ==========================================
      // LOGIN SUCCESS
      // ==========================================

      localStorage.setItem("isLoggedIn", "true");

      // Save current user
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          name: user.name,
          email: user.email,
        })
      );

      alert("🎉 Login successful!");

      // Go to dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error("Login Error:", error);

      setError(
        "Something went wrong. Please create your account again."
      );

      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* ==================================
            LOGO
        ================================== */}

        <div className="auth-logo">
          AI<span>Placement</span>
        </div>


        {/* ==================================
            HEADING
        ================================== */}

        <div className="auth-heading">

          <h1>
            Welcome Back 👋
          </h1>

          <p>
            Login to continue your placement journey.
          </p>

        </div>


        {/* ==================================
            LOGIN FORM
        ================================== */}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}

          <div className="auth-group">

            <label>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="email"
            />

          </div>


          {/* PASSWORD */}

          <div className="auth-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
            />

          </div>


          {/* ERROR */}

          {error && (
            <div className="auth-error">
              ⚠️ {error}
            </div>
          )}


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >

            {loading
              ? "⏳ Logging in..."
              : "🔐 Login"}

          </button>

        </form>


        {/* ==================================
            CREATE ACCOUNT
        ================================== */}

        <div className="auth-footer">

          <span>
            Don't have an account?
          </span>

          <Link
            to="/register"
            className="create-account-link"
          >
            Create Account
          </Link>

        </div>


        {/* ==================================
            BACK TO HOME
        ================================== */}

        <div className="back-home">

          <Link to="/">
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;