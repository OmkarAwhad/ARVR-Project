import { useNavigate } from 'react-router-dom';
import { ENVIRONMENTS } from '../utils/constants';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-overlay" />
      <div className="home-card">
        <div className="home-header">
          <div className="home-logo">🧘</div>
          <h1>SerenityVR</h1>
          <p>Your immersive mental wellness space</p>
        </div>

        <div className="home-mood-section">
          <p className="home-mood-title">How are you feeling right now?</p>

          {Object.entries(ENVIRONMENTS).map(([key, env]) => (
            <button
              key={key}
              onClick={() => navigate(`/mood/${key}`)}
              className="home-env-btn"
              style={{
                "--env-accent": env.accent,
                "--env-accent-soft": `${env.accent}22`,
              }}
            >
              <span className="home-env-emoji">{env.emoji}</span>
              <div>
                <div className="home-env-mood">😔 {env.mood}</div>
                <div className="home-env-name">→ {env.name}</div>
              </div>
              <span className="home-env-arrow">›</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate('/environments')}
          className="home-browse-btn"
        >
          Browse all environments
        </button>
      </div>
    </div>
  );
}
