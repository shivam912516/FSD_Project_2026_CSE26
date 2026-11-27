# 🏆 Scoreboard Management System

> **Institution:** ABESEC Ghaziabad
> A production-ready, frontend-only **Scoreboard Management System** built as a B.Tech Final Year Project.

---

## 🖥️ Application Layout — Header & Footer Details

### 📌 Header (Displayed on Every Page)

| Field | Value |
|-------|-------|
| **Institution Name** | ABESEC Ghaziabad |
| **Application Title** | Scoreboard Management System |
| **Navigation Links** | Dashboard · Live Matches · Tournaments · Leaderboard |
| **User Controls** | Role Switcher Dropdown · Login / Logout Button |

> The Header (`src/components/Header.jsx`) is sticky at the top of every page and shows the **ABESEC Ghaziabad** branding along with the app title and all navigation links.

---

### 📌 Footer (Displayed on Every Page)

| Field | Value |
|-------|-------|
| **Developed & Maintained By** | Shivam Kumar Maurya · Shivam Kumar Patel |
| **Branch & Section** | CSE — Section 26 |
| **Team Name** | Full Stack Development Team |
| **Copyright** | © 2026 ABESEC Ghaziabad. All Rights Reserved. |

> The Footer (`src/components/Footer.jsx`) is pinned at the bottom of every page with the team credits and copyright notice.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | Frontend UI library |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **lucide-react** | Icon library |
| **localStorage** | Data persistence (no backend needed) |

---

## 📁 Project Structure

```
scoreboard-management/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── App.jsx                        # Tab navigation + toast notification
    ├── index.css                      # Tailwind base styles
    ├── main.jsx                       # React entry point
    ├── data/
    │   └── seedData.js               # Demo data: 2 tournaments, 8 teams, 3 matches
    ├── context/
    │   └── AppContext.jsx            # Global state + localStorage + RBAC + timer
    └── components/
        ├── Header.jsx                # ABESEC Ghaziabad branding + nav + role switcher
        ├── Footer.jsx                # Team credits + copyright
        ├── AuthModal.jsx            # Login / Register / 4 Quick Demo buttons
        ├── Dashboard.jsx            # 4 summary cards + live/scheduled match previews
        ├── TournamentManager.jsx    # Create tournaments, teams, rosters & matches
        ├── LiveScoreboard.jsx       # Broadcast scoreboard + Scorekeeper control panel
        └── Leaderboard.jsx          # Auto-calculated Points Table
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 👥 Demo Accounts (Quick Login)

| Role | Email | Password | Access Level |
|------|-------|----------|-------------|
| **Admin** | admin@abesec.ac.in | password123 | Full access — manage everything |
| **Scorekeeper** | scorekeeper@abesec.ac.in | password123 | Live scoreboard control only |
| **Team Manager** | manager@abesec.ac.in | password123 | Add teams & edit rosters |
| **Viewer / Student** | student@abesec.ac.in | password123 | Read-only access |

> 💡 Use the **Quick Demo Login** buttons inside the Auth modal for instant one-click role switching during demos/viva.

---

## ✨ Core Features

- **Role-Based Access Control (RBAC):** Admin, Scorekeeper, Team Manager, Viewer
- **Live Scoreboard:** Pulsing LIVE badge, real-time match timer/clock, chronological event log
- **Scorekeeper Panel:** `+1` / `+2` / `+3`, Foul, Undo Last Action, Start / Pause / Resume / End Match
- **Tournament Management:** Create tournaments, register teams, manage player rosters
- **Automated Leaderboard:** Points Table auto-calculated from `COMPLETED` matches *(Win = 2pts, Draw = 1pt, Loss = 0pts)*
- **Data Persistence:** All data stored in `localStorage` — persists across page reloads
- **Reset Demo Data:** One-click restore of original seed data
- **Toast Notifications:** Floating feedback message on every user action
- **Responsive Design:** Fully mobile-friendly dark-themed sports dashboard UI

---

## 🌱 Seed Data (Auto-loaded on First Visit)

| Item | Details |
|------|---------|
| **Tournaments** | ABESEC Annual Sports Fest 2026 - Basketball · ABESEC Inter-Department Cricket Cup 2026 |
| **Teams** | 4 teams per tournament (8 total), each with 4–5 players |
| **Matches** | 1 LIVE · 1 COMPLETED · 1 SCHEDULED — with sample score logs |

---

## 👨‍💻 Developed & Maintained By

| # | Name | Branch & Section |
|---|------|-----------------|
| 1 | **Shivam Kumar Maurya** | CSE — Section 26 |
| 2 | **Shivam Kumar Patel** | CSE — Section 26 |

**Full Stack Development Team**
© 2026 ABESEC Ghaziabad. All Rights Reserved.
