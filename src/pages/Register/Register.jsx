import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  // ==========================================
  // REGISTER
  // ==========================================

  const handleRegister = (e) => {
    e.preventDefault();

    setError("");


    // ==========================================
    // CHECK EMPTY FIELDS
    // ==========================================

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }


    // ==========================================
    // CHECK NAME
    // ==========================================

    if (name.trim().length < 2) {
      setError("Please enter a valid full name.");
      return;
    }


    // ==========================================
    // CHECK PASSWORD
    // ==========================================

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );
      return;
    }


    // ==========================================
    // CHECK PASSWORD MATCH
    // ==========================================

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }


    // ==========================================
    // CHECK EMAIL
    // ==========================================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }


    // ==========================================
    // CHECK EXISTING ACCOUNT
    // ==========================================

    const existingUser =
      localStorage.getItem("placementUser");

    if (existingUser) {
      try {
        const user = JSON.parse(existingUser);

        if (
          user.email.toLowerCase() ===
          email.trim().toLowerCase()
        ) {
          setError(
            "An account with this email already exists. Please login."
          );
          return;
        }

      } catch (error) {
        console.log("Existing user data is invalid.");
      }
    }


    // ==========================================
    // CREATE USER
    // ==========================================

    const user = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
    };


    setLoading(true);


    try {

      // Save account
      localStorage.setItem(
        "placementUser",
        JSON.stringify(user)
      );


      // Make sure user is logged out
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("currentUser");


      alert(
        "🎉 Account created successfully!"
      );


      // Redirect to Login
      navigate("/login");

    } catch (error) {

      console.error(
        "Registration Error:",
        error
      );

      setError(
        "Unable to create account. Please try again."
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
            Create Account 🚀
          </h1>

          <p>
            Create your account and start your
            placement journey.
          </p>

        </div>


        {/* ==================================
            REGISTER FORM
        ================================== */}

        <form onSubmit={handleRegister}>


          {/* FULL NAME */}

          <div className="auth-group">

            <label>
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              autoComplete="name"
            />

          </div>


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
              placeholder="Create a password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="new-password"
            />

          </div>


          {/* CONFIRM PASSWORD */}

          <div className="auth-group">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setError("");
              }}
              autoComplete="new-password"
            />

          </div>


          {/* ERROR */}

          {error && (
            <div className="auth-error">
              ⚠️ {error}
            </div>
          )}


          {/* CREATE ACCOUNT BUTTON */}

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >

            {loading
              ? "⏳ Creating Account..."
              : "🚀 Create Account"}

          </button>

        </form>


        {/* ==================================
            LOGIN LINK
        ================================== */}

        <div className="auth-footer">

          <span>
            Already have an account?
          </span>

          <Link
            to="/login"
            className="create-account-link"
          >
            Login
          </Link>

        </div>


        {/* ==================================
            BACK HOME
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

export default Register;