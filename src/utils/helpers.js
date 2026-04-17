export const formatTime = (seconds) => {
	return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
};

export const calculateProgress = (remaining, duration) => {
	return (remaining / (duration * 60)) * 100;
};
