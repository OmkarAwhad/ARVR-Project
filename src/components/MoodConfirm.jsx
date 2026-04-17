import { useNavigate, useParams } from 'react-router-dom';
import { ENVIRONMENTS, DURATIONS } from '../utils/constants';
import { useState } from 'react';

export default function MoodConfirm() {
  const navigate = useNavigate();
  const { envKey } = useParams();
  const env = ENVIRONMENTS[envKey];

  if (!env) {
    return <div style={{ color: 'white' }}>Environment not found</div>;
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#0d1117",
      fontFamily: "'Segoe UI', sans-serif",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: "2rem",
    }}>
      <div style={{
        width: 110, height: 110, borderRadius: "50%",
        background: env.bg, display: "flex",
        alignItems: "center", justifyContent: "center",
        fontSize: 52, marginBottom: "1.5rem",
        boxShadow: `0 0 40px ${env.glow}`,
      }}>
        {env.emoji}
      </div>
      <h2 style={{ color: "#e0e0e0", margin: "0 0 8px", fontWeight: 700, fontSize: "1.6rem" }}>
        {env.name}
      </h2>
      <p style={{ color: "#888", margin: "0 0 2rem", textAlign: "center", maxWidth: 280 }}>
        {env.desc}
      </p>

      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem" }}>
        {DURATIONS.map(d => (
          <div key={d} style={{
            padding: "8px 18px", borderRadius: 20,
            background: "rgba(255,255,255,0.06)",
            border: `1px solid ${env.accent}44`,
            color: env.accent, fontSize: "0.85rem",
          }}>
            {d} min
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate(`/session/${envKey}`)}
        style={{
          padding: "14px 40px", borderRadius: 50,
          background: env.accent, border: "none", cursor: "pointer",
          color: "#000", fontWeight: 700, fontSize: "1rem",
          boxShadow: `0 0 24px ${env.glow}`,
          transition: "transform 0.15s",
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        Begin Session
      </button>

      <button onClick={() => navigate('/')} style={{
        marginTop: "1rem", background: "transparent",
        border: "none", color: "#555", cursor: "pointer", fontSize: "0.85rem",
      }}>
        ← Back
      </button>
    </div>
  );
}
