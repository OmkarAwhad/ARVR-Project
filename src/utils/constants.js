import ForestPano from "../assets/forest_pano.jpg";
import MountainPano from "../assets/ocean_pano.jpg";
import SpacePano from "../assets/space_pano.jpg";
import ForestAudio from "../assets/forest_amb.mp3";
import MountainAudio from "../assets/ocean_amb.mp3";
import SpaceAudio from "../assets/space_amb.mp3";

export const ENVIRONMENTS = {
	forest: {
		name: "Forest at Dawn",
		emoji: "🌲",
		sky: ForestPano,
		bg: "linear-gradient(135deg, #1a3a2a 0%, #2d6a4f 50%, #1b4332 100%)",
		accent: "#52b788",
		glow: "rgba(82,183,136,0.35)",
		orbColor: ["#52b788", "#95d5b2"],
		desc: "Calming forest sounds with soft morning light",
		mood: "Stressed",
		audio: ForestAudio,
	},
	mountain: {
		name: "Mountain Sunrise",
		emoji: "⛰️",
		sky: MountainPano,
		bg: "linear-gradient(135deg, #3b4d3f 0%, #6b7d57 50%, #a3b18a 100%)",
		accent: "#a3b18a",
		glow: "rgba(163,177,138,0.35)",
		orbColor: ["#a3b18a", "#dad7cd"],
		desc: "Crisp mountain air and peaceful valley echoes",
		mood: "Tired",
		audio: MountainAudio,
	},
	space: {
		name: "Deep Space",
		emoji: "✨",
		sky: SpacePano,
		bg: "linear-gradient(135deg, #03045e 0%, #1a1a2e 50%, #16213e 100%)",
		accent: "#c77dff",
		glow: "rgba(199,125,255,0.35)",
		orbColor: ["#c77dff", "#e0aaff"],
		desc: "Cosmic silence and floating tranquility",
		mood: "Anxious",
		audio: SpaceAudio,
	},
};

export const AFFIRMATIONS = [
	"You are safe. You are calm.",
	"This moment is yours.",
	"Breathe in peace. Breathe out tension.",
	"You are enough, just as you are.",
	"Let go of what you cannot control.",
	"You are stronger than you think.",
	"Peace begins with a single breath.",
	"You deserve rest and kindness.",
	"One breath at a time.",
	"You are exactly where you need to be.",
];

export const DURATIONS = [5, 10, 15];
