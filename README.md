# Scoreboard Management System 🏆

A production-ready, frontend-only **Scoreboard Management System** built for **ABESEC Ghaziabad** as a B.Tech college project.

## 🛠️ Tech Stack
- **React 19** + **Vite 8**
- **Tailwind CSS** (via `@tailwindcss/vite`)
- **lucide-react** (icons)
- **localStorage** for data persistence (no backend required)

## 📁 Project Structure
```
src/
├── data/
│   └── seedData.js          # Initial demo data (tournaments, teams, matches)
├── context/
│   └── AppContext.jsx        # Single React Context + localStorage sync
├── components/
│   ├── Header.jsx            # Branding, nav links, role switcher
│   ├── Footer.jsx            # Credits & copyright
│   ├── AuthModal.jsx         # Login / Register / 4 Quick Demo buttons
│   ├── Dashboard.jsx         # Summary cards + live/scheduled previews
│   ├── TournamentManager.jsx # Create tournaments, teams, players & matches
│   ├── LiveScoreboard.jsx    # Broadcast scoreboard + Scorekeeper panel
│   └── Leaderboard.jsx       # Auto-calculated Points Table
└── App.jsx                   # Tab navigation + toast notification
```

## 🚀 Getting Started
```bash
npm install
npm run dev
```
Open http://localhost:5173

## 👥 Demo Accounts (Quick Login)
| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@abesec.ac.in | password123 |
| **Scorekeeper** | scorekeeper@abesec.ac.in | password123 |
| **Team Manager** | manager@abesec.ac.in | password123 |
| **Viewer / Student** | student@abesec.ac.in | password123 |

> Or use the **Quick Demo Login** buttons in the Auth modal for instant role switching.

## ✨ Features
- **Role-Based Access Control (RBAC):** Admin, Scorekeeper, Team Manager, Viewer
- **Live Scoreboard:** Pulsing LIVE badge, match timer/clock, chronological score log
- **Scorekeeper Panel:** +1/+2/+3, Foul, Undo Last Action, Start/Pause/Resume/End Match
- **Tournament Management:** Create tournaments, add teams, manage player rosters
- **Automated Leaderboard:** Points Table (W=2pts, D=1pt, L=0pts) from completed matches
- **Data Persistence:** All data saved to `localStorage`, persists across page reloads
- **Reset Demo Data:** One-click restore of seed data
- **Toast Notifications:** Floating feedback on every action
- **Responsive Design:** Works on desktop and mobile

## 👨‍💻 Developed By
- **Shivam Kumar Maurya** (CSE - 26)
- **Shivam Kumar Patel** (CSE - 26)

**Full Stack Development Team**
© 2026 ABESEC Ghaziabad. All Rights Reserved.

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
