import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL, useAuth } from "../context/AuthContext";
import topGroupImg from "../assets/Group 218.png";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      return setError("Parolele nu coincid.");
    }

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message || "Eroare la înregistrare.");

      login(data.token, data.user);
      navigate("/profile");
    } catch {
      setError("Nu s-a putut conecta la server.");
    }
  };

  return (
    <div className="bg-illustrations-wrapper">
      <img src={topGroupImg} alt="" className="bg-illustrations-img" />

      <div className="page-content-z">
        <form className="figma-auth-card" onSubmit={handleSubmit}>
          <h2 style={{ textAlign: "center", fontSize: "1.45rem", fontWeight: 700, marginBottom: "6px" }}>
            Pregatit sa devii influencer IT?
          </h2>

          {error && <div className="error-box">{error}</div>}

          <div className="input-icon-row">
            <span>👤</span>
            <input
              name="name"
              placeholder="Full name"
              className="figma-line-input"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-row">
            <span>📞</span>
            <input
              name="phone"
              placeholder="Telephone"
              className="figma-line-input"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-row">
            <span>✉️</span>
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              className="figma-line-input"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-row">
            <span>🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="figma-line-input"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-icon-row">
            <span>🔒</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="figma-line-input"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ textAlign: "center", marginTop: "12px" }}>
            <button type="submit" className="btn-figma-dark" style={{ minWidth: "180px" }}>
              Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}