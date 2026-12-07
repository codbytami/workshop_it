import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL, useAuth } from "../context/AuthContext";
import topGroupImg from "../assets/Group 218.png";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message || "Eroare la autentificare.");

      login(data.token, data.user);
      navigate("/vlogs");
    } catch {
      setError("Nu s-a putut conecta la server.");
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message || "Eroare la resetare.");

      setMessage(data.message);
      setForgotMode(false);
      setNewPassword("");
    } catch {
      setError("Nu s-a putut conecta la server.");
    }
  };

  return (
    <div className="bg-illustrations-wrapper">
      <img src={topGroupImg} alt="" className="bg-illustrations-img" />

      <div className="page-content-z">
        {!forgotMode ? (
          <form className="figma-auth-card" onSubmit={handleSubmit}>
            <h2 style={{ textAlign: "center", fontSize: "1.55rem", fontWeight: 700, lineHeight: 1.3 }}>
              Bine ai revenit<br />influencer IT!
            </h2>

            {error && <div className="error-box">{error}</div>}
            {message && <div className="success-box">{message}</div>}

            <div className="input-icon-row">
              <span>✉️</span>
              <input
                type="email"
                placeholder="E-mail"
                className="figma-line-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-icon-row">
              <span>🔒</span>
              <input
                type="password"
                placeholder="Password"
                className="figma-line-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div style={{ textAlign: "center", marginTop: "8px" }}>
              <button type="submit" className="btn-figma-dark" style={{ minWidth: "180px" }}>
                Log in
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setForgotMode(true);
                setError("");
              }}
              style={{
                background: "none",
                border: "none",
                color: "white",
                textDecoration: "underline",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              Forgot password
            </button>

            <p style={{ textAlign: "center", fontSize: "0.82rem" }}>
              No account? Press here to{" "}
              <Link to="/signup" style={{ color: "#93c5fd", fontWeight: 700 }}>
                sign up
              </Link>
              .
            </p>
          </form>
        ) : (
          <form className="figma-auth-card" onSubmit={handleForgot}>
            <h2 style={{ textAlign: "center", fontSize: "1.5rem" }}>Reset Password</h2>
            {error && <div className="error-box">{error}</div>}

            <div className="input-icon-row">
              <span>✉️</span>
              <input
                type="email"
                placeholder="E-mail"
                className="figma-line-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-icon-row">
              <span>🔒</span>
              <input
                type="password"
                placeholder="New Password"
                className="figma-line-input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div style={{ textAlign: "center", marginTop: "8px" }}>
              <button type="submit" className="btn-figma-dark">
                Reset Password
              </button>
            </div>

            <button
              type="button"
              onClick={() => setForgotMode(false)}
              style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: "0.85rem" }}
            >
              Back to Log in
            </button>
          </form>
        )}
      </div>
    </div>
  );
}