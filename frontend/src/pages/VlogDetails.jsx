import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL, BASE_URL, useAuth } from "../context/AuthContext";
import topGroupImg from "../assets/Group 218.png";

export default function VlogDetails() {
  const { id } = useParams();
  const [vlog, setVlog] = useState(null);
  const { token, user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVlog = async () => {
      const res = await fetch(`${API_URL}/vlogs/${id}`);
      if (res.ok) setVlog(await res.json());
    };
    fetchVlog();
  }, [id]);

  const handleLike = async () => {
    if (!isAuthenticated) return navigate("/signin");

    const res = await fetch(`${API_URL}/vlogs/${id}/like`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setVlog((prev) => ({
        ...prev,
        likesCount: data.likesCount,
        likes: data.likes,
      }));
    }
  };

  if (!vlog) return <div className="bg-illustrations-wrapper">Se încarcă...</div>;

  const isLiked = user && vlog.likes?.some((uid) => uid === user.id || uid?._id === user.id);
  const resolveMedia = (url) => (url?.startsWith("http") ? url : `${BASE_URL}${url}`);

  return (
    <div className="bg-illustrations-wrapper">
      <img src={topGroupImg} alt="" className="bg-illustrations-img" />

      <div className="page-content-z">
        <div
          style={{
            background: "#2148c0",
            color: "#ffffff",
            width: "100%",
            maxWidth: "880px",
            borderRadius: "24px",
            padding: "28px",
            position: "relative",
            boxShadow: "0 18px 40px rgba(0,0,0,0.3)",
          }}
        >
          {/* Buton X închidere */}
          <button
            onClick={() => navigate("/vlogs")}
            style={{
              position: "absolute",
              top: "14px",
              right: "18px",
              background: "transparent",
              border: "none",
              color: "#111",
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            ✕
          </button>

          {/* Video / Thumbnail */}
          <div style={{ borderRadius: "16px", overflow: "hidden", background: "#000", marginBottom: "18px" }}>
            {vlog.videoUrl ? (
              <video
                controls
                poster={vlog.thumbnailUrl ? resolveMedia(vlog.thumbnailUrl) : undefined}
                src={resolveMedia(vlog.videoUrl)}
                style={{ width: "100%", maxHeight: "440px", display: "block" }}
              />
            ) : vlog.thumbnailUrl ? (
              <img
                src={resolveMedia(vlog.thumbnailUrl)}
                alt={vlog.title}
                style={{ width: "100%", maxHeight: "420px", objectFit: "cover", display: "block" }}
              />
            ) : (
              <div style={{ height: "280px", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                Fără fișier video
              </div>
            )}
          </div>

          {/* Titlu + Morcov Like */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 800, textTransform: "uppercase" }}>
              {vlog.title}
            </h1>

            <button
              onClick={handleLike}
              style={{
                background: isLiked ? "rgba(255,255,255,0.2)" : "transparent",
                border: "1.5px solid rgba(255,255,255,0.5)",
                borderRadius: "12px",
                padding: "6px 14px",
                color: "#ffffff",
                fontSize: "1.35rem",
                fontWeight: 800,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>🥕</span>
              <span>{vlog.likesCount}</span>
            </button>
          </div>

          {/* Views + Autor + Tags */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", margin: "10px 0 16px", fontSize: "0.82rem" }}>
            <span>{vlog.views} views</span>
            <span>• by {vlog.author?.name}</span>
            <span>Tags:</span>
            {vlog.tags?.map((t) => (
              <span key={t._id} className="figma-tag-pill">
                {t.name}
              </span>
            ))}
          </div>

          {/* Descriere */}
          <p style={{ fontSize: "0.95rem", lineHeight: 1.55, opacity: 0.95 }}>
            {vlog.description}
          </p>
        </div>
      </div>
    </div>
  );
}