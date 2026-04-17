import { useNavigate, useParams } from 'react-router-dom';
import { ENVIRONMENTS, AFFIRMATIONS, DURATIONS } from '../utils/constants';
import { formatTime, calculateProgress } from '../utils/helpers';
import { useState, useEffect, useRef, useCallback } from 'react';
import 'aframe';

export default function Session() {
  const navigate = useNavigate();
  const { envKey } = useParams();
  const env = ENVIRONMENTS[envKey];

  const [duration, setDuration] = useState(5);
  const [remaining, setRemaining] = useState(5 * 60);
  const [breathIn, setBreathIn] = useState(true);
  const [affirmIdx, setAffirmIdx] = useState(0);
  const [affirmVisible, setAffirmVisible] = useState(true);
  const [orbScale, setOrbScale] = useState(1);
  const [done, setDone] = useState(false);
  const [paused, setPaused] = useState(false);

  const timerRef = useRef(null);
  const breathRef = useRef(null);
  const affirmRef = useRef(null);
  const audioRef = useRef(null);
  const pausedRef = useRef(false);
  const sceneRef = useRef(null);

  pausedRef.current = paused;

  const stopAll = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(breathRef.current);
    clearInterval(affirmRef.current);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  useEffect(() => {
    setRemaining(duration * 60);
  }, [duration]);

  useEffect(() => {
    if (paused) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      clearInterval(timerRef.current);
      clearInterval(breathRef.current);
      clearInterval(affirmRef.current);
      return;
    }
    if (done) return;

    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }

    timerRef.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) { setDone(true); return 0; }
        return r - 1;
      });
    }, 1000);

    let phase = true;
    const runBreath = () => {
      setBreathIn(phase);
      setOrbScale(phase ? 1.7 : 1);
      phase = !phase;
    };
    runBreath();
    breathRef.current = setInterval(runBreath, 4000);

    affirmRef.current = setInterval(() => {
      setAffirmVisible(false);
      setTimeout(() => {
        setAffirmIdx(i => (i + 1) % AFFIRMATIONS.length);
        setAffirmVisible(true);
      }, 1000);
    }, 8000);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(breathRef.current);
      clearInterval(affirmRef.current);
    };
  }, [paused, done]);

  if (!env) {
    return <div style={{ color: 'white' }}>Environment not found</div>;
  }

  const pct = calculateProgress(remaining, duration);

  if (done) {
    return (
      <div style={{
        minHeight: "100vh", background: "#0d1117",
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: "1.5rem",
      }}>
        <div style={{ fontSize: 64 }}>🔔</div>
        <h2 style={{ color: "#e0e0e0", margin: 0 }}>Session Complete</h2>
        <p style={{ color: "#888", margin: 0 }}>Well done. Take a moment to return slowly.</p>
        <button onClick={() => navigate('/')} style={{
          padding: "12px 32px", borderRadius: 50,
          background: env.accent, border: "none",
          color: "#000", fontWeight: 700, cursor: "pointer", fontSize: "0.95rem",
        }}>Return Home</button>
      </div>
    );
  }

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
      overflow: "hidden",
    }}>
      {/* A-Frame 360 Scene */}
      <a-scene
        ref={sceneRef}
        style={{ width: "100%", height: "100%" }}
        cursor="rayOrigin:mouse"
        vr-mode-ui="enabled:false"
      >
        <a-assets>
          <img id="pano-img" src={env.sky} alt="panoramic background" crossOrigin="anonymous" />
        </a-assets>

        {/* 360 Panoramic Sky */}
        <a-sky id="scene-sky" src="#pano-img"></a-sky>

        {/* Floating ambient particles */}
        <a-entity
          geometry="primitive:sphere;radius:0.08"
          material={`color:${env.orbColor[1]};emissive:${env.orbColor[1]};emissiveIntensity:0.8`}
          position="2 1.5 -3"
          animation="property:position;to:2 2.4 -3;dir:alternate;dur:3500;loop:true;easing:easeInOutSine"
        />
        <a-entity
          geometry="primitive:sphere;radius:0.06"
          material={`color:${env.orbColor[0]};emissive:${env.orbColor[0]};emissiveIntensity:0.8`}
          position="-2 1.8 -4"
          animation="property:position;to:-2 2.6 -4;dir:alternate;dur:4000;loop:true;easing:easeInOutSine"
        />
        <a-entity
          geometry="primitive:sphere;radius:0.07"
          material="color:#ffffff;emissive:#ffffff;emissiveIntensity:0.5"
          position="1.5 2.2 -3.5"
          animation="property:position;to:1.5 3 -3.5;dir:alternate;dur:3800;loop:true;easing:easeInOutSine"
        />

        {/* Lighting */}
        <a-light type="ambient" color="#ffffff" intensity="0.6"></a-light>

        {/* Camera with look controls for mouse movement */}
        <a-entity id="rig" position="0 0 0">
          <a-camera
            look-controls="enabled:true;pointerLockEnabled:false"
            wasd-controls="enabled:false"
            position="0 1.6 0"
          >
            <a-cursor color="white" fuse="false"></a-cursor>
          </a-camera>
        </a-entity>
      </a-scene>

      {/* Audio element */}
      <audio ref={audioRef} src={env.audio} loop style={{ display: 'none' }} />

      {/* UI Overlay - Affirmation */}
      <div style={{
        position: "fixed", top: 60, left: "50%",
        transform: "translateX(-50%)",
        textAlign: "center", zIndex: 100,
        opacity: affirmVisible ? 1 : 0,
        transition: "opacity 1s ease",
        color: "rgba(255,255,255,0.95)",
        fontSize: "1.05rem", fontStyle: "italic",
        maxWidth: 340, textShadow: "0 2px 10px rgba(0,0,0,0.8)",
        fontFamily: "'Segoe UI', sans-serif",
      }}>
        "{AFFIRMATIONS[affirmIdx]}"
      </div>

      {/* UI Overlay - Timer ring */}
      <div style={{
        position: "fixed", top: 20, right: 20,
        display: "flex", flexDirection: "column", alignItems: "center",
        zIndex: 100,
      }}>
        <svg width={60} height={60}>
          <circle cx={30} cy={30} r={24} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={3} />
          <circle
            cx={30} cy={30} r={24} fill="none"
            stroke={env.accent} strokeWidth={3}
            strokeDasharray={`${2 * Math.PI * 24}`}
            strokeDashoffset={`${2 * Math.PI * 24 * (1 - pct / 100)}`}
            strokeLinecap="round"
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 1s linear" }}
          />
          <text x={30} y={35} textAnchor="middle" fill="white" fontSize={11} fontWeight="600">
            {formatTime(remaining)}
          </text>
        </svg>
      </div>

      {/* UI Overlay - Duration picker */}
      <div style={{
        position: "fixed", top: 20, left: 20,
        display: "flex", gap: 6, zIndex: 100,
      }}>
        {DURATIONS.map(d => (
          <button key={d} onClick={() => setDuration(d)} style={{
            padding: "5px 12px", borderRadius: 20, fontSize: "0.75rem",
            background: duration === d ? env.accent : "rgba(0,0,0,0.3)",
            color: duration === d ? "#000" : "rgba(255,255,255,0.7)",
            border: "none", cursor: "pointer", fontWeight: duration === d ? 700 : 400,
            transition: "all 0.2s",
          }}>
            {d}m
          </button>
        ))}
      </div>

      {/* UI Overlay - Central orb + breathing */}
      <div style={{
        position: "fixed", bottom: 100, left: "50%",
        transform: "translateX(-50%)",
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: 16, zIndex: 100,
      }}>
        <div style={{
          width: 90, height: 90, borderRadius: "50%",
          background: `radial-gradient(circle, ${env.orbColor[1]}, ${env.orbColor[0]})`,
          boxShadow: `0 0 40px ${env.glow}, 0 0 80px ${env.glow}`,
          transform: `scale(${orbScale})`,
          transition: "transform 4s ease-in-out",
        }} />
        <div style={{
          color: "rgba(255,255,255,0.9)", fontSize: "1rem",
          fontWeight: 500, letterSpacing: "0.05em",
          textShadow: "0 1px 6px rgba(0,0,0,0.6)",
        }}>
          {breathIn ? "Breathe In..." : "Breathe Out..."}
        </div>
      </div>

      {/* UI Overlay - Controls */}
      <div style={{
        position: "fixed", bottom: 24, left: "50%",
        transform: "translateX(-50%)",
        display: "flex", gap: 12, zIndex: 100,
      }}>
        <button onClick={() => setPaused(p => !p)} style={{
          padding: "10px 24px", borderRadius: 30,
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.3)",
          color: "white", cursor: "pointer", fontSize: "0.85rem",
          backdropFilter: "blur(10px)",
        }}>
          {paused ? "▶ Resume" : "⏸ Pause"}
        </button>
        <button onClick={() => {
          stopAll();
          navigate('/');
        }} style={{
          padding: "10px 24px", borderRadius: 30,
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: "0.85rem",
        }}>
          ✕ Exit
        </button>
      </div>

      {/* Help text */}
      <div style={{
        position: "fixed", bottom: 70, right: 20,
        zIndex: 100,
        color: "rgba(255,255,255,0.6)",
        fontSize: "0.75rem",
        textAlign: "right",
      }}>
        🖱️ Drag to look around
      </div>
    </div>
  );
}
