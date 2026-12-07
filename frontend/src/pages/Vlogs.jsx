import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL, BASE_URL, useAuth } from "../context/AuthContext";
import topGroupImg from "../assets/Group 218.png";

export default function Vlogs() {
  const [vlogs, setVlogs] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const { user, token } = useAuth();

  const fetchLeaderboard = async () => {
    const res = await fetch(`${API_URL}/vlogs/leaderboard`);
    if (res.ok) setLeaderboard(await res.json());
  };

  const fetchTags = async () => {
    const res = await fetch(`${API_URL}/tags`);
    if (res.ok) setTags(await res.json());
  };

  const fetchVlogs = async (tagIds = []) => {
    const query = tagIds.length > 0 ? `?tags=${tagIds.join(",")}` : "";
    const res = await fetch(`${API_URL}/vlogs${query}`);
    if (res.ok) setVlogs(await res.json());
  };

  useEffect(() => {
    fetchLeaderboard();
    fetchTags();
    fetchVlogs();
  }, []);

  const toggleTagFilter = (tagId) => {
    const updated = selectedTags.includes(tagId)
      ? selectedTags.filter((id) => id !== tagId)
      : [...selectedTags, tagId];
    setSelectedTags(updated);
    fetchVlogs(updated);
  };

  const handleDeleteAdmin = async (vlogId) => {
    if (!window.confirm("Sigur vrei să ștergi acest vlog?")) return;
    const res = await fetch(`${API_URL}/vlogs/${vlogId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      fetchVlogs(selectedTags);
      fetchLeaderboard();
    }
  };

  const filteredVlogs = vlogs.filter((v) =>
    v.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const resolveMedia = (url) => (!url ? "" : url.startsWith("http") ? url : `${BASE_URL}${url}`);

  return (
    <div className="bg-illustrations-wrapper" style={{ justifyContent: "flex-start" }}>
      <img src={topGroupImg} alt="" className="bg-illustrations-img" />

      <div className="page-content-z" style={{ maxWidth: "1220px", gap: "24px" }}>
        {/* BARA DE SEARCH SUS */}
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            background: "#e5e7eb",
            border: "1.5px solid #6b7280",
            borderRadius: "999px",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <input
            type="text"
            placeholder="Search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              width: "100%",
              fontSize: "1rem",
              fontWeight: 500,
            }}
          />
          <span>🔍</span>
        </div>

        {/* DOUĂ COLOANE: VLOGURI IT (STÂNGA) & MOST LIKED (DREAPTA) */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(280px, 1fr)",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* PANOU STÂNGA: VLOGURI IT */}
          <div
            style={{
              background: "#2148c0",
              color: "#ffffff",
              borderRadius: "24px",
              padding: "28px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
            }}
          >
            <h2 style={{ textAlign: "center", fontSize: "1.7rem", fontWeight: 800, marginBottom: "14px" }}>
              VLOGURI IT
            </h2>

            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
              <button onClick={() => setShowFilters(!showFilters)} className="btn-figma-sm">
                <span>▼</span> Filters {selectedTags.length > 0 ? `(${selectedTags.length})` : ""}
              </button>
            </div>

            {showFilters && (
              <div
                style={{
                  background: "rgba(0,0,0,0.2)",
                  padding: "14px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  display: "flex",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                {tags.map((tag) => (
                  <button
                    key={tag._id}
                    onClick={() => toggleTagFilter(tag._id)}
                    className={`figma-tag-pill ${selectedTags.includes(tag._id) ? "active" : ""}`}
                  >
                    {tag.name}
                  </button>
                ))}
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => {
                      setSelectedTags([]);
                      fetchVlogs([]);
                    }}
                    className="figma-tag-pill"
                    style={{ background: "#dc2626" }}
                  >
                    Clear
                  </button>
                )}
              </div>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: "20px",
              }}
            >
              {filteredVlogs.map((vlog) => (
                <div key={vlog._id} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <Link to={`/vlogs/${vlog._id}`}>
                    <div
                      style={{
                        width: "100%",
                        height: "150px",
                        borderRadius: "12px",
                        overflow: "hidden",
                        background: "#d9d9d9",
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {vlog.thumbnailUrl ? (
                        <img
                          src={resolveMedia(vlog.thumbnailUrl)}
                          alt={vlog.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : null}
                      <span
                        style={{
                          position: "absolute",
                          fontSize: "2rem",
                          color: "#111",
                          background: "rgba(255,255,255,0.65)",
                          borderRadius: "50%",
                          width: "44px",
                          height: "44px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ▶
                      </span>
                    </div>
                  </Link>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                    <Link to={`/vlogs/${vlog._id}`}>
                      <h3 style={{ fontSize: "0.95rem", fontWeight: 700, textTransform: "uppercase" }}>
                        {vlog.title}
                      </h3>
                    </Link>
                    <span style={{ fontWeight: 700, whiteSpace: "nowrap" }}>🥕 {vlog.likesCount}</span>
                  </div>

                  <p style={{ fontSize: "0.75rem", opacity: 0.85 }}>{vlog.views} views</p>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.75rem" }}>Tags:</span>
                    {vlog.tags?.map((t) => (
                      <span key={t._id} className="figma-tag-pill">
                        {t.name}
                      </span>
                    ))}
                  </div>

                  {user?.role === "admin" && (
                    <button
                      onClick={() => handleDeleteAdmin(vlog._id)}
                      className="btn-figma-sm"
                      style={{ background: "#dc2626", width: "fit-content" }}
                    >
                      Delete (Admin)
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* PANOU DREAPTA: MOST LIKED (LEADERBOARD) */}
          <div
            style={{
              background: "#0b467a",
              color: "#ffffff",
              borderRadius: "24px",
              padding: "24px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h2 style={{ textAlign: "center", fontSize: "1.35rem", fontWeight: 800 }}>
              MOST LIKED
            </h2>

            {leaderboard.map((vlog) => (
              <div key={vlog._id} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <Link to={`/vlogs/${vlog._id}`}>
                  <div
                    style={{
                      width: "100%",
                      height: "155px",
                      borderRadius: "12px",
                      overflow: "hidden",
                      background: "#d9d9d9",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {vlog.thumbnailUrl ? (
                      <img
                        src={resolveMedia(vlog.thumbnailUrl)}
                        alt={vlog.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : null}
                    <span style={{ position: "absolute", fontSize: "2rem", color: "#111" }}>▶</span>
                  </div>
                </Link>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                  <Link to={`/vlogs/${vlog._id}`}>
                    <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase" }}>
                      {vlog.title}
                    </h4>
                  </Link>
                  <span style={{ fontWeight: 700, whiteSpace: "nowrap" }}>🥕 {vlog.likesCount}</span>
                </div>

                <p style={{ fontSize: "0.75rem", opacity: 0.85 }}>{vlog.views} views</p>

                <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.75rem" }}>Tags:</span>
                  {vlog.tags?.map((t) => (
                    <span key={t._id} className="figma-tag-pill">
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}