# PrepAI - AI-Powered Interview Preparation Platform

PrepAI is a modern, responsive web application designed to help candidates prepare for technical and non-technical job interviews. Using glassmorphic design paradigms, real-time Web Speech synthesizers and transcribers, applicant tracking system (ATS) resume analyzers, and custom mock suites, the platform enables users to perform full mock sessions and receive instant feedback.

---

## Technical Stack
- **Frontend Core**: HTML5, Vanilla CSS3 (custom HSL variables, responsive grids, dark/light themes), ES6+ JavaScript modules.
- **Data Charts**: [Chart.js](https://www.chartjs.org/) CDN.
- **Icon Assets**: [FontAwesome](https://fontawesome.com/) Icons CDN.
- **Audio Engines**: Web Speech API (`SpeechSynthesis` for text-to-speech, `SpeechRecognition` for voice-to-text transcription).
- **Backend Database**: JSON Server (local database served on port 3000).
- **Communication Layer**: Async/Await fetch requests.

---

## Directory Structure

```
AI-Interview-Preparation-Platform/ (Workspace Root)
├── backend/
│   ├── db.json          # Pre-populated questions database and user collections
│   └── package.json     # Node script configuration for json-server
├── frontend/
│   ├── index.html       # Single Page Application (SPA) structure
│   ├── style.css        # Glassmorphic style configurations and theme layouts
│   └── script.js        # Web Speech wrappers, scoring algorithm, and charts
└── README.md            # Installation & run instruction manuals
```

---

## Core Features & Operations

1. **AI Mock Interview**: Select a category and difficulty level. Conduct voice or written interviews. Speak into the mic and get speech transcribed in real-time. Turn on speech synthesis for audible questions.
2. **Dashboard & Performance Analytics**: Monitor circular targets, streaks, and focus metrics. Check score progression over time with Line, Bar, Doughnut, and Radar charts.
3. **ATS Resume Analyzer**: Paste resume contents or upload a file. The engine checks text density, highlights missing target keywords, scores ATS alignment, and lists actionable format improvements.
4. **Question Bank CRUD**: Full Create, Read, Update, and Delete modal manager to expand categories and update ideal answers.
5. **Interview History Report**: Review detailed summaries of past attempts, read question-by-question response logs, and print/export scorecards to PDF.
6. **Career Guidance**: Evaluates average mock scores to assign a readiness tier (Novice/Intermediate/Production Ready), maps milestoned learning roadmaps, and lists matching job titles.
7. **Practice Suites**: Coding sandbox simulator with test checks, Aptitude and MCQ practices, and company-specific selection filters (Google, Amazon, TCS, etc.)
8. **Toast Notifications & Themes**: Informative slide-in notices for database changes. Dark and light toggle modes with locally saved configurations.

---

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Step 1: Start the Backend Database
Navigate to the `backend` folder in your terminal, install dependencies, and start the JSON Server:

```bash
cd backend
npm install
npm start
```

*This will start a local REST API endpoint on [http://localhost:3000](http://localhost:3000).*

### Step 2: Open the Frontend App
Open the `frontend/index.html` file directly in any modern web browser (Google Chrome, Microsoft Edge, or Safari are recommended for full Web Speech API compatibility).

```bash
# Example using Windows start command:
start ../frontend/index.html
```

---

## Resiliency and Offline Mode
PrepAI features a **localStorage synchronization engine**. If the JSON Server backend fails to connect or is not running, the application will automatically transition to an **Offline Backup Mode** to read and write profile information, mock questions, and interview scorecards locally in the browser. 

*Note: Web Speech synthesis and recognition require microphone permissions. Ensure you allow permissions on browser request.*
