import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL, BASE_URL, useAuth } from "../context/AuthContext";
import topGroupImg from "../assets/Group 218.png";

export default function Profile() {
  const { token, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [profileUser, setProfileUser] = useState(null);
  const [myVlogs, setMyVlogs] = useState([]);
  const [allTags, setAllTags] = useState([]);
  const [newTagName, setNewTagName] = useState("");

  // Modal Create Post
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);
  const [error, setError] = useState("");

  // Modal Inspect / Delete Video (click pe ⋮)
  const [selectedVlogModal, setSelectedVlogModal] = useState(null);

  const fetchProfile = async () => {
    const res = await fetch(`${API_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setProfileUser(data.user);
      setMyVlogs(data.vlogs);
    }
  };

  const fetchTags = async () => {
    const res = await fetch(`${API_URL}/tags`);
    if (res.ok) setAllTags(await res.json());
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/signin");
      return;
    }
    fetchProfile();
    fetchTags();
  }, [isAuthenticated]);

  const handleCreateTag = async () => {
    if (!newTagName.trim()) return;
    const res = await fetch(`${API_URL}/tags`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newTagName.trim() }),
    });
    if (res.ok) {
      const created = await res.json();
      setAllTags((prev) => [...prev, created]);
      setSelectedTags((prev) => [...prev, created._id]);
      setNewTagName("");
    }
  };

  const toggleTag = (id) => {
    setSelectedTags((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  const handlePostVlog = async (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("tags", JSON.stringify(selectedTags));
    if (videoFile) formData.append("video", videoFile);
    if (thumbFile) formData.append("thumbnail", thumbFile);

    const res = await fetch(`${API_URL}/vlogs`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!res.ok) {
      const d = await res.json();
      return setError(d.message || "Eroare la postare.");
    }

    setShowCreateModal(false);
    setTitle("");
    setDescription("");
    setSelectedTags([]);
    setVideoFile(null);
    setThumbFile(null);
    fetchProfile();
  };

  const handleDeleteVlog = async (id) => {
    const res = await fetch(`${API_URL}/vlogs/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setSelectedVlogModal(null);
      fetchProfile();
    }
  };

  const resolveMedia = (url) => (!url ? "" : url.startsWith("http") ? url : `${BASE_URL}${url}`);

  return (
    <div className="bg-illustrations-wrapper" style={{ justifyContent: "flex-start" }}>
      <img src={topGroupImg} alt="" className="bg-illustrations-img" />

      <div className="page-content-z" style={{ maxWidth: "960px" }}>
        <div
          style={{
            width: "100%",
            background: "#2148c0",
            color: "#ffffff",
            borderRadius: "16px",
            padding: "32px 36px",
            boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
          }}
        >
          {/* HEADER PROFIL */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap", paddingBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.4)" }}>
            <div
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "50%",
                background: "#d9d9d9",
                color: "#222",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2rem",
              }}
            >
              📷
            </div>

            <div>
              <h1 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "8px" }}>
                {profileUser?.name}
              </h1>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.9rem" }}>{profileUser?.email}</span>
                <button
                  onClick={() => {
                    setError("");
                    setShowCreateModal(true);
                  }}
                  className="btn-figma-sm"
                >
                  Create Post
                </button>
              </div>
            </div>
          </div>

          {/* BARA MY VLOGS */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "20px 0 24px" }}>
            <button
              onClick={() => {
                setError("");
                setShowCreateModal(true);
              }}
              className="btn-figma-sm"
            >
              Create Post
            </button>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>My Vlogs</h2>
            <span style={{ fontSize: "0.85rem", opacity: 0.85 }}>{myVlogs.length} vloguri</span>
          </div>

          {/* GRID VLOGURI */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "24px" }}>
            {myVlogs.map((vlog) => (
              <div key={vlog._id} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <Link to={`/vlogs/${vlog._id}`}>
                  <div
                    style={{
                      width: "100%",
                      height: "135px",
                      background: "#d9d9d9",
                      borderRadius: "10px",
                      overflow: "hidden",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {vlog.thumbnailUrl ? (
                      <img src={resolveMedia(vlog.thumbnailUrl)} alt={vlog.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : null}
                    <span style={{ position: "absolute", color: "#111", fontSize: "1.6rem" }}>▷</span>
                  </div>
                </Link>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase" }}>
                    {vlog.title}
                  </span>
                  <button
                    onClick={() => setSelectedVlogModal(vlog)}
                    style={{ background: "none", border: "none", color: "white", fontSize: "1.2rem", cursor: "pointer", padding: "0 6px" }}
                  >
                    ⋮
                  </button>
                </div>

                <span style={{ fontSize: "0.75rem", opacity: 0.85 }}>▶ {vlog.views} • 🥕 {vlog.likesCount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL 1: CREATE POST (EXACT CA ÎN FIGMA) */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handlePostVlog}
            style={{
              background: "#2148c0",
              color: "#ffffff",
              width: "100%",
              maxWidth: "740px",
              borderRadius: "16px",
              padding: "28px",
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1.1fr",
              gap: "24px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
            }}
          >
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              style={{ position: "absolute", top: "14px", right: "18px", background: "none", border: "none", color: "#111", fontSize: "1.3rem", fontWeight: 700, cursor: "pointer" }}
            >
              ✕
            </button>

            {/* Stânga: Zona albastră deschisă Upload video */}
            <div
              style={{
                background: "#335ef7",
                borderRadius: "14px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "14px",
                minHeight: "260px",
                boxShadow: "inset 0 0 12px rgba(0,0,0,0.12)",
              }}
            >
              <label
                style={{
                  border: "1.5px solid rgba(255,255,255,0.8)",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                📎 {videoFile ? videoFile.name : "Upload video"}
                <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files[0])} style={{ display: "none" }} />
              </label>

              <label
                style={{
                  border: "1.5px dashed rgba(255,255,255,0.65)",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "0.8rem",
                }}
              >
                🖼️ {thumbFile ? thumbFile.name : "Upload thumbnail"}
                <input type="file" accept="image/*" onChange={(e) => setThumbFile(e.target.files[0])} style={{ display: "none" }} />
              </label>
            </div>

            {/* Dreapta: Câmpuri cu linie albă */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", justifyContent: "center" }}>
              {error && <div className="error-box">{error}</div>}

              <input
                placeholder="Video name:"
                className="figma-line-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <input
                placeholder="Description:"
                className="figma-line-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <div>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "8px" }}>
                  {allTags.map((tag) => (
                    <button
                      type="button"
                      key={tag._id}
                      onClick={() => toggleTag(tag._id)}
                      className={`figma-tag-pill ${selectedTags.includes(tag._id) ? "active" : ""}`}
                    >
                      {tag.name}
                    </button>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    placeholder="Tags: (adaugă tag nou)"
                    className="figma-line-input"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                  />
                  <button type="button" onClick={handleCreateTag} className="btn-figma-sm">
                    +
                  </button>
                </div>
              </div>

              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <button type="submit" className="btn-figma-dark">
                  Post vlog
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 2: DELETE VIDEO (LA CLICK PE ⋮) */}
      {selectedVlogModal && (
        <div className="modal-overlay" onClick={() => setSelectedVlogModal(null)}>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#2148c0",
              color: "#ffffff",
              width: "100%",
              maxWidth: "700px",
              borderRadius: "16px",
              padding: "28px",
              position: "relative",
              boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
            }}
          >
            <button
              onClick={() => setSelectedVlogModal(null)}
              style={{ position: "absolute", top: "14px", right: "18px", background: "none", border: "none", color: "#111", fontSize: "1.3rem", fontWeight: 700, cursor: "pointer" }}
            >
              ✕
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "24px", alignItems: "center" }}>
              <div
                style={{
                  background: "#335ef7",
                  borderRadius: "14px",
                  height: "210px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2rem",
                  overflow: "hidden",
                }}
              >
                {selectedVlogModal.thumbnailUrl ? (
                  <img src={resolveMedia(selectedVlogModal.thumbnailUrl)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  "▷"
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="figma-line-input">
                  Video name: <strong>{selectedVlogModal.title}</strong>
                </p>
                <p className="figma-line-input">
                  Description: {selectedVlogModal.description}
                </p>
                <p className="figma-line-input">
                  Tags:{" "}
                  {selectedVlogModal.tags?.length > 0
                    ? selectedVlogModal.tags.map((t) => t.name).join(", ")
                    : "NONE"}
                </p>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "22px" }}>
              <button onClick={() => handleDeleteVlog(selectedVlogModal._id)} className="btn-figma-dark">
                Delete video
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}