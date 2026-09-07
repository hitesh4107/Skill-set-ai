# SkillSetAi

AI-powered resume analysis platform that turns your resume into a personalized career plan. Upload a PDF, get a placement-readiness score, skill-gap analysis, resume improvements, a 30/60/90-day roadmap, DSA recommendations, and interview prep — all generated with Google Gemini.

## Features

- **Resume Upload** — drag & drop PDF upload with live progress, validation (PDF only, up to 10 MB), and a success animation
- **Resume Summary** — concise professional summary extracted from your resume
- **Placement Readiness** — score out of 100 with a detailed breakdown across skills, experience, education, and projects
- **Skill Gap Analysis** — missing skills compared against industry trends, with resources to bridge the gap
- **Resume Improvements** — actionable, prioritized suggestions for each section
- **Career Roadmap** — personalized 30/60/90-day plan with weekly focus areas, actions, and outcomes
- **Interview Prep** — categorized interview questions with expected answers and prep tips
- **DSA Recommendations** — curated data structures & algorithms topics, practice plans, and learning resources
- **Projects & Certifications** — personalized recommendations relevant to your career goals
- **Authentication** — email/password and Google sign-in via Firebase
- **Cloud Persistence** — resumes are uploaded to Firebase Storage with metadata and parsed text saved per user in Firestore (auto-loads your last resume when you return)

## Tech Stack

- [React](https://react.dev) 19 + [Vite](https://vite.dev) 8
- [Tailwind CSS](https://tailwindcss.com) v4 (dark-first design system)
- [React Router](https://reactrouter.com) v7
- [Firebase](https://firebase.google.com) — Auth, Storage, Firestore
- [Google Gemini](https://ai.google.dev) for all AI analysis, with a free-tier model fallback chain: `gemini-3.1-flash-lite` → `gemini-3.5-flash-lite` → `gemini-3.6-flash` → `gemini-3.5-flash` → `gemini-2.5-flash`
- [pdfjs-dist](https://www.npmjs.com/package/pdfjs-dist) for client-side PDF text extraction

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A [Firebase](https://console.firebase.google.com) project (Authentication, Storage, and Firestore enabled)
- A [Google AI Studio](https://aistudio.google.com) API key

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root (see `.env.example`):

```bash
# Firebase
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id

# Google Gemini
VITE_GEMINI_API_KEY=your-gemini-api-key
# Primary model override (optional). Defaults to gemini-3.1-flash-lite.
# On failure it auto-falls back through: gemini-3.5-flash-lite, gemini-3.6-flash,
# gemini-3.5-flash, gemini-2.5-flash
VITE_GEMINI_MODEL=gemini-3.1-flash-lite
```

> If Firebase variables are missing, the app runs in **demo mode**: auth is skipped and resume uploads fall back to local browser storage, so you can still try the UI.

### Firebase Setup

1. Enable **Email/Password** and **Google** providers in Firebase Authentication.
2. Enable **Firestore** and **Storage** in your project.
3. Add Storage security rules to allow authenticated uploads:

```
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    match /resumes/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null
        && request.auth.uid == userId;
    }
  }
}
```

### Run

```bash
npm run dev       # start dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## Project Structure

```
src/
├── components/          # UI components
│   ├── upload/          # Upload flow (dropzone, progress, success, info card)
│   ├── Skeleton.jsx     # Reusable loading skeletons
│   └── DashboardHeader.jsx
├── config/              # Firebase & AI configuration
├── context/             # AuthContext (Firebase auth state)
├── hooks/               # useGemini hook
├── pages/               # Landing, Login, Signup, Upload, App dashboard
├── services/
│   ├── auth.js          # Firebase authentication
│   ├── gemini.js        # Gemini AI service
│   ├── resumeStorage.js # Local-first storage facade with background cloud sync
│   ├── resumeSync.js    # Background Firebase Storage/Firestore upload queue
│   ├── pdfStorage.js    # IndexedDB PDF/parsed-text persistence
│   └── fileParser.js    # PDF text extraction (pdfjs-dist, lazy-loaded)
└── main.jsx             # App entry point
```

## How It Works

1. **Upload** — drop your resume PDF at `/upload`; it is validated, saved instantly to IndexedDB, and parsed (no waiting on the network)
2. **Background sync** — when signed in, the PDF is uploaded to Firebase Storage + Firestore in the background with offline/retry handling
2. **Analyze** — parsed text is sent to Gemini across 10+ analysis dimensions
3. **Insights** — structured reports show scores, gaps, improvements, and recommendations
4. **Act** — follow your roadmap, practice interview questions, and close skill gaps

## License

This project is for educational purposes.
