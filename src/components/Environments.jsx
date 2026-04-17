import { useNavigate } from 'react-router-dom';
import { ENVIRONMENTS } from '../utils/constants';

export default function Environments() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh", background: "#0d1117",
      fontFamily: "'Segoe UI', sans-serif", padding: "2rem",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <button onClick={() => navigate('/')} style={{
          background: "rgba(255,255,255,0.06)", border: "1px solid #333",
          borderRadius: 10, color: "#aaa", padding: "8px 14px", cursor: "pointer", fontSize: "0.85rem",
        }}>← Back</button>
        <h2 style={{ color: "#e0e0e0", margin: 0, fontWeight: 600 }}>Choose Environment</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.2rem" }}>
        {Object.entries(ENVIRONMENTS).map(([key, env]) => (
          <div
            key={key}
            onClick={() => navigate(`/session/${key}`)}
            style={{
              borderRadius: 20, overflow: "hidden", cursor: "pointer",
              border: `1px solid ${env.accent}33`, transition: "transform 0.2s",
              background: "#111",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            <div style={{
              height: 160, background: env.bg,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56,
            }}>
              {env.emoji}
            </div>
            <div style={{ padding: "1rem 1.2rem" }}>
              <h3 style={{ color: env.accent, margin: "0 0 4px", fontWeight: 600, fontSize: "1rem" }}>
                {env.name}
              </h3>
              <p style={{ color: "#888", margin: 0, fontSize: "0.85rem" }}>{env.desc}</p>
              <div style={{
                marginTop: "0.8rem", display: "inline-block",
                padding: "4px 12px", borderRadius: 20,
                background: `${env.accent}18`, color: env.accent,
                fontSize: "0.78rem", fontWeight: 500,
              }}>
                Good for: {env.mood}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
