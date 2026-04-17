# SerenityVR - Properly Structured React Project

## Project Structure

```
src/
├── App.jsx                 # Main app with React Router configuration
├── App.css                 # Global styles
├── main.jsx               # Entry point
├── index.css              # Global CSS
│
├── components/            # Reusable components for each route
│   ├── Home.jsx           # Landing page - mood selection
│   ├── Environments.jsx   # Browse all environments
│   ├── MoodConfirm.jsx    # Confirm mood and view details
│   └── Session.jsx        # Main meditation session visualization
│
└── utils/                 # Utility files
    ├── constants.js       # All constants (ENVIRONMENTS, AFFIRMATIONS, DURATIONS)
    └── helpers.js         # Helper functions (formatTime, calculateProgress)
```

## Routes & Navigation

The app uses **React Router v6** for client-side routing:

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Select mood - entry point showing Forest, Ocean, Space |
| `/environments` | Environments | Browse all available environments in grid view |
| `/mood/:envKey` | MoodConfirm | Confirm selection and view environment details |
| `/session/:envKey` | Session | Main meditation session with breathing orb, timer, affirmations |

## Key Features

✨ **Modular Components**: Each page is an independent component
📁 **Separation of Concerns**: Constants and helpers are centralized
🛣️ **Proper Routing**: Uses React Router for clean URL handling
🎨 **Reusable Assets**: Shared constants across all components
⚡ **Easy to Extend**: Add new environments/components easily

## Components Breakdown

### Home.jsx
- Entry landing page
- Displays quick mood selection buttons for Forest, Ocean, Space
- Link to browse all environments
- Navigates to `/mood/:envKey` on selection

### Environments.jsx
- Grid view of all available environments
- Shows environment details (name, description, mood match)
- Back button to home
- Directly starts session on click

### MoodConfirm.jsx
- Displays selected environment details
- Shows duration options (5min, 10min, 15min)
- "Begin Session" button to start meditation

### Session.jsx
- **Main meditation experience**
- Breathing orb with 4-second inhale/exhale cycle
- Affirmations that change every 8 seconds
- Timer with circular progress indicator
- Duration selection (can change mid-session)
- Pause/Resume and Exit controls
- Floating ambient particles
- Space environment has stars
- Completion screen after session ends

## Utils

### constants.js
Exports:
- `ENVIRONMENTS` - Object with forest, ocean, space config
- `AFFIRMATIONS` - Array of 10 positive affirmations
- `DURATIONS` - Array of session durations [5, 10, 15]

### helpers.js
Exports:
- `formatTime(seconds)` - Converts seconds to MM:SS format
- `calculateProgress(remaining, duration)` - Returns percentage (0-100)

## How to Add New Environments

1. Open `src/utils/constants.js`
2. Add new environment to `ENVIRONMENTS` object:
```javascript
mountain: {
  name: "Mountain Peak",
  emoji: "⛰️",
  sky: "image-url-or-import",
  bg: "linear-gradient(...)",
  accent: "#hexcolor",
  glow: "rgba(...)",
  orbColor: ["#hex1", "#hex2"],
  desc: "Description here",
  mood: "Mood type",
  audio: null,
}
```
3. The new environment automatically appears in all views!

## Running the Project

```bash
npm install          # Install dependencies (already done)
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
```

## Technologies Used

- **React 19** - UI library
- **React Router 6** - Client-side routing
- **Vite** - Build tool
- **CSS-in-JS** - Inline styles for components

## Improvements Made

✅ Converted single-file mess to proper multi-component architecture
✅ Implemented React Router instead of custom routing state
✅ Extracted all constants to separate file for reusability
✅ Created helper functions for common operations
✅ Clean separation between pages and shared utilities
✅ Easy to test and maintain individual components
✅ Scalable structure for adding new features

Your project is now production-ready! 🚀
