import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logoSvg from "../assets/logo.svg";
import vlogsImg from "../assets/VLOGS.png";
import topGroupImg from "../assets/Group 218.png";
import bottomGroupImg from "../assets/Group 209.png";

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflowX: "hidden",
      }}
    >
      {/* SECȚIUNEA DE SUS (Group 218 + Logo IT VLOGS centrat) */}
      <div
        style={{
          position: "relative",
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          padding: "24px 20px 0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={topGroupImg}
          alt="Ilustrații sus"
          style={{ width: "100%", maxWidth: "1050px", display: "block" }}
        />

        {/* Logo central suprapus */}
        <div
          style={{
            position: "absolute",
            top: "38%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            pointerEvents: "none",
          }}
        >
          <img src={logoSvg} alt="IT" style={{ width: "clamp(90px, 12vw, 150px)" }} />
          <img src={vlogsImg} alt="VLOGS" style={{ width: "clamp(140px, 18vw, 230px)" }} />
        </div>
      </div>

      {/* BANDA ALBASTRĂ PE TOATĂ LĂȚIMEA */}
      <div
        style={{
          background: "#1e56d9",
          color: "#ffffff",
          padding: "28px 20px",
          textAlign: "center",
          zIndex: 2,
          boxShadow: "0 4px 16px rgba(30, 86, 217, 0.2)",
        }}
      >
        {isAuthenticated ? (
          <>
            <h2 style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)", fontWeight: 700, marginBottom: "14px" }}>
              Bine ai revenit, {user?.name}!
            </h2>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/vlogs">
                <button className="btn-white">Explorează Vlogurile</button>
              </Link>
              <Link to="/profile">
                <button className="btn-white" style={{ background: "#dbeafe" }}>
                  Profil & Adaugă Vlog
                </button>
              </Link>
            </div>
          </>
        ) : (
          <h2
            style={{
              fontSize: "clamp(1.25rem, 2.5vw, 1.8rem)",
              fontWeight: 700,
              maxWidth: "620px",
              margin: "0 auto",
              lineHeight: 1.35,
            }}
          >
            Bine ai venit la platforma de vloguri a departamentului de IT!
          </h2>
        )}
      </div>

      {/* SECȚIUNEA DE JOS (Group 209 + Social Icons) */}
      <div
        style={{
          position: "relative",
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          padding: "16px 20px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <img
          src={bottomGroupImg}
          alt="Ilustrații jos"
          style={{ width: "100%", maxWidth: "1050px", display: "block" }}
        />

        <div
          style={{
            display: "flex",
            gap: "24px",
            marginTop: "-28px",
            zIndex: 2,
            color: "#1e56d9",
            fontSize: "1.35rem",
          }}
        >
          <a href="#instagram" aria-label="Instagram">📷</a>
          <a href="#facebook" aria-label="Facebook">📘</a>
          <a href="#youtube" aria-label="YouTube">▶️</a>
          <a href="#twitch" aria-label="Twitch">🎮</a>
        </div>
      </div>
    </div>
  );
}