import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Environments from './components/Environments';
import MoodConfirm from './components/MoodConfirm';
import Session from './components/Session';
import './App.css';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/environments" element={<Environments />} />
        <Route path="/mood/:envKey" element={<MoodConfirm />} />
        <Route path="/session/:envKey" element={<Session />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}