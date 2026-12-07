import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logoSvg from "../assets/logo.svg";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <span>Vlog</span>
        <img
          src={logoSvg}
          alt="IT"
          style={{
            height: "32px",
            background: "#ffffff",
            padding: "3px 6px",
            borderRadius: "6px",
          }}
        />
      </Link>

      <div className="navbar-links">
        <NavLink to="/vlogs">Search</NavLink>

        {isAuthenticated ? (
          <>
            <NavLink to="/profile">Profil</NavLink>
            <button
              onClick={handleLogout}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                fontWeight: 600,
                fontSize: "0.95rem",
                cursor: "pointer",
              }}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/signin">Login</NavLink>
            <NavLink to="/signup">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}