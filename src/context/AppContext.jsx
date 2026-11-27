import { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_MATCHES,
  INITIAL_TEAMS,
  INITIAL_TOURNAMENTS,
  INITIAL_USERS,
  ROLES,
} from '../data/seedData';

const AppContext = createContext(null);

// Helper to safely read/seed from localStorage
function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  // Core persisted application state
  const [users, setUsers] = useState(() => loadFromStorage('sms_users', INITIAL_USERS));
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage('sms_current_user', INITIAL_USERS[0])
  );
  const [tournaments, setTournaments] = useState(() =>
    loadFromStorage('sms_tournaments', INITIAL_TOURNAMENTS)
  );
  const [teams, setTeams] = useState(() => loadFromStorage('sms_teams', INITIAL_TEAMS));
  const [matches, setMatches] = useState(() => loadFromStorage('sms_matches', INITIAL_MATCHES));

  // Simple UI navigation & modal state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMatchId, setSelectedMatchId] = useState('m1');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [toast, setToast] = useState(null);

  // Sync changes to localStorage whenever state updates
  useEffect(() => {
    localStorage.setItem('sms_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sms_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sms_tournaments', JSON.stringify(tournaments));
  }, [tournaments]);

  useEffect(() => {
    localStorage.setItem('sms_teams', JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem('sms_matches', JSON.stringify(matches));
  }, [matches]);

  // Show a floating toast notification for 3 seconds
  function showToast(message, type = 'success') {
    setToast({ message, type, id: Date.now() });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Live 1-second match clock for LIVE matches with timerRunning === true
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches((prev) =>
        prev.map((m) => {
          if (m.status !== 'LIVE' || !m.timerRunning) return m;
          const tour = tournaments.find((t) => t.id === m.tournamentId);
          // Countdown for Basketball, count-up for other sports
          if (tour?.sport === 'Basketball') {
            if (m.timerSeconds <= 0) return { ...m, timerRunning: false };
            return { ...m, timerSeconds: m.timerSeconds - 1 };
          }
          return { ...m, timerSeconds: m.timerSeconds + 1 };
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [tournaments]);

  // Role-based access flags
  const role = currentUser?.role || ROLES.VIEWER;
  const isAdmin = role === ROLES.ADMIN;
  const isScorekeeper = role === ROLES.SCOREKEEPER;
  const isTeamManager = role === ROLES.TEAM_MANAGER;

  const canManageTournaments = isAdmin;
  const canManageMatches = isAdmin;
  const canManageTeams = isAdmin || isTeamManager;
  const canControlScoreboard = isAdmin || isScorekeeper;

  // --- Auth Functions ---
  function loginUser(email, password) {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    setCurrentUser(found);
    setShowAuthModal(false);
    showToast(`Logged in as ${found.name} (${found.role})`);
    return { ok: true };
  }

  function registerUser({ name, email, password, role: chosenRole }) {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: chosenRole || ROLES.VIEWER,
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setShowAuthModal(false);
    showToast(`Registered & logged in as ${newUser.name}`);
    return { ok: true };
  }

  function quickSwitchRole(targetRole) {
    const demo = users.find((u) => u.role === targetRole) || INITIAL_USERS[3];
    setCurrentUser(demo);
    setShowAuthModal(false);
    showToast(`Switched role to ${demo.role}`, 'info');
  }

  function logoutUser() {
    setCurrentUser({
      id: 'guest',
      name: 'Guest Student',
      email: 'guest@abesec.ac.in',
      role: ROLES.VIEWER,
    });
    showToast('Logged out (switched to Viewer mode)', 'info');
  }

  // --- Tournament & Team Functions ---
  function addTournament({ name, sport, startDate, endDate, status }) {
    if (!canManageTournaments) return;
    const newT = {
      id: `t-${Date.now()}`,
      name: name.trim(),
      sport,
      startDate,
      endDate,
      status,
    };
    setTournaments([newT, ...tournaments]);
    showToast(`Tournament "${newT.name}" created`);
  }

  function deleteTournament(id) {
    if (!canManageTournaments) return;
    setTournaments(tournaments.filter((t) => t.id !== id));
    setTeams(teams.filter((tm) => tm.tournamentId !== id));
    setMatches(matches.filter((m) => m.tournamentId !== id));
    showToast('Tournament deleted', 'info');
  }

  function addTeam({ tournamentId, name, shortCode }) {
    if (!canManageTeams) return;
    const cleanName = name.trim();
    const code =
      shortCode.trim().toUpperCase() ||
      cleanName
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 3)
        .toUpperCase();

    const newTeam = {
      id: `team-${Date.now()}`,
      tournamentId,
      name: cleanName,
      shortCode: code,
      players: [],
    };
    setTeams([...teams, newTeam]);
    showToast(`Team "${newTeam.name}" added`);
  }

  function deleteTeam(teamId) {
    if (!canManageTeams) return;
    const usedInMatch = matches.some((m) => m.teamAId === teamId || m.teamBId === teamId);
    if (usedInMatch) {
      showToast('Cannot delete a team assigned to a match', 'error');
      return;
    }
    setTeams(teams.filter((t) => t.id !== teamId));
    showToast('Team removed', 'info');
  }

  function addPlayer(teamId, { name, jerseyNumber, position }) {
    if (!canManageTeams) return;
    const newPlayer = {
      id: `p-${Date.now()}`,
      name: name.trim(),
      jerseyNumber: Number(jerseyNumber),
      position: position.trim() || 'Player',
    };
    setTeams(
      teams.map((t) => (t.id === teamId ? { ...t, players: [...t.players, newPlayer] } : t))
    );
    showToast(`Added ${newPlayer.name} (#${newPlayer.jerseyNumber})`);
  }

  function removePlayer(teamId, playerId) {
    if (!canManageTeams) return;
    setTeams(
      teams.map((t) =>
        t.id === teamId ? { ...t, players: t.players.filter((p) => p.id !== playerId) } : t
      )
    );
    showToast('Player removed from roster', 'info');
  }

  // --- Match & Live Scoreboard Functions ---
  function scheduleMatch({ tournamentId, teamAId, teamBId, date, venue }) {
    if (!canManageMatches) return;
    if (teamAId === teamBId) {
      showToast('Please select two different teams', 'error');
      return;
    }
    const tour = tournaments.find((t) => t.id === tournamentId);
    const isBasketball = tour?.sport === 'Basketball';
    const newMatch = {
      id: `m-${Date.now()}`,
      tournamentId,
      teamAId,
      teamBId,
      scoreA: 0,
      scoreB: 0,
      foulsA: 0,
      foulsB: 0,
      status: 'SCHEDULED',
      period: isBasketball ? 'Q1' : tour?.sport === 'Cricket' ? '1st Innings' : '1st Half',
      timerSeconds: isBasketball ? 600 : 0,
      timerRunning: false,
      date: date || '2026-11-29',
      venue: venue.trim() || 'ABESEC Sports Complex',
      logs: [
        {
          id: `l-${Date.now()}`,
          time: 'Scheduled',
          period: 'Pre-Match',
          teamSide: 'A',
          teamName: 'Match Desk',
          playerName: 'Admin',
          type: 'STATUS',
          points: 0,
          text: 'Match fixture scheduled',
        },
      ],
    };
    setMatches([newMatch, ...matches]);
    setSelectedMatchId(newMatch.id);
    showToast('Match scheduled successfully');
  }

  function updateMatchStatus(matchId, status, timerRunning, period) {
    if (!canControlScoreboard) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMatches((prev) =>
      prev.map((m) => {
        if (m.id !== matchId) return m;
        const nextPeriod = period || (status === 'COMPLETED' ? 'Final' : m.period);
        const log = {
          id: `l-${Date.now()}`,
          time: now,
          period: nextPeriod,
          teamSide: 'A',
          teamName: 'Official',
          playerName: currentUser.name,
          type: 'STATUS',
          points: 0,
          text:
            status === 'COMPLETED'
              ? `Match ended (Final: ${m.scoreA} - ${m.scoreB})`
              : timerRunning
              ? 'Match clock running (LIVE)'
              : 'Match clock paused',
        };
        return {
          ...m,
          status,
          period: nextPeriod,
          timerRunning,
          logs: [...m.logs, log],
        };
      })
    );
    showToast(
      status === 'COMPLETED'
        ? 'Match completed! Leaderboard updated.'
        : timerRunning
        ? 'Match is LIVE!'
        : 'Match paused',
      'info'
    );
  }

  function changeMatchPeriod(matchId, period) {
    if (!canControlScoreboard) return;
    setMatches((prev) => prev.map((m) => (m.id === matchId ? { ...m, period } : m)));
    showToast(`Period set to ${period}`, 'info');
  }

  function addScoreOrFoul(matchId, { teamSide, type, points = 0, playerId = '' }) {
    if (!canControlScoreboard) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const match = matches.find((m) => m.id === matchId);
    if (!match || match.status === 'COMPLETED') return;

    const teamId = teamSide === 'A' ? match.teamAId : match.teamBId;
    const team = teams.find((t) => t.id === teamId);
    const player = team?.players.find((p) => p.id === playerId);
    const playerLabel = player ? `${player.name} (#${player.jerseyNumber})` : 'Team Action';

    const newLog = {
      id: `l-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      time: now,
      period: match.period,
      teamSide,
      teamName: team?.name || `Team ${teamSide}`,
      playerName: playerLabel,
      type,
      points: type === 'SCORE' ? points : 0,
      text: type === 'FOUL' ? 'Foul / Penalty recorded' : `Scored +${points} pts`,
    };

    setMatches((prev) =>
      prev.map((m) => {
        if (m.id !== matchId) return m;
        return {
          ...m,
          status: m.status === 'SCHEDULED' ? 'LIVE' : m.status,
          scoreA: type === 'SCORE' && teamSide === 'A' ? m.scoreA + points : m.scoreA,
          scoreB: type === 'SCORE' && teamSide === 'B' ? m.scoreB + points : m.scoreB,
          foulsA: type === 'FOUL' && teamSide === 'A' ? m.foulsA + 1 : m.foulsA,
          foulsB: type === 'FOUL' && teamSide === 'B' ? m.foulsB + 1 : m.foulsB,
          logs: [...m.logs, newLog],
        };
      })
    );

    showToast(
      type === 'FOUL'
        ? `Foul recorded for ${team?.name}`
        : `+${points} pts for ${team?.name}`,
      type === 'FOUL' ? 'info' : 'success'
    );
  }

  function undoLastAction(matchId) {
    if (!canControlScoreboard) return;
    const match = matches.find((m) => m.id === matchId);
    if (!match) return;

    // Find the most recent SCORE or FOUL entry
    let lastIdx = -1;
    for (let i = match.logs.length - 1; i >= 0; i--) {
      if (match.logs[i].type === 'SCORE' || match.logs[i].type === 'FOUL') {
        lastIdx = i;
        break;
      }
    }
    if (lastIdx === -1) {
      showToast('Nothing to undo', 'info');
      return;
    }

    const removed = match.logs[lastIdx];
    setMatches((prev) =>
      prev.map((m) => {
        if (m.id !== matchId) return m;
        return {
          ...m,
          scoreA:
            removed.type === 'SCORE' && removed.teamSide === 'A'
              ? Math.max(0, m.scoreA - removed.points)
              : m.scoreA,
          scoreB:
            removed.type === 'SCORE' && removed.teamSide === 'B'
              ? Math.max(0, m.scoreB - removed.points)
              : m.scoreB,
          foulsA:
            removed.type === 'FOUL' && removed.teamSide === 'A'
              ? Math.max(0, m.foulsA - 1)
              : m.foulsA,
          foulsB:
            removed.type === 'FOUL' && removed.teamSide === 'B'
              ? Math.max(0, m.foulsB - 1)
              : m.foulsB,
          logs: m.logs.filter((_, idx) => idx !== lastIdx),
        };
      })
    );
    showToast(`Undid: ${removed.text} (${removed.teamName})`, 'info');
  }

  // --- Reset Demo Data ---
  function resetDemoData() {
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setTournaments(INITIAL_TOURNAMENTS);
    setTeams(INITIAL_TEAMS);
    setMatches(INITIAL_MATCHES);
    setSelectedMatchId('m1');
    showToast('Demo data reset to defaults', 'info');
  }

  return (
    <AppContext.Provider
      value={{
        users,
        currentUser,
        tournaments,
        teams,
        matches,
        activeTab,
        setActiveTab,
        selectedMatchId,
        setSelectedMatchId,
        showAuthModal,
        setShowAuthModal,
        toast,
        showToast,
        canManageTournaments,
        canManageMatches,
        canManageTeams,
        canControlScoreboard,
        loginUser,
        registerUser,
        quickSwitchRole,
        logoutUser,
        addTournament,
        deleteTournament,
        addTeam,
        deleteTeam,
        addPlayer,
        removePlayer,
        scheduleMatch,
        updateMatchStatus,
        changeMatchPeriod,
        addScoreOrFoul,
        undoLastAction,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
