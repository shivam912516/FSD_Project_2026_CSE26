import { Calendar, CheckCircle2, Clock, Radio, Trophy, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Helper to format seconds into MM:SS
function formatClock(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Overview page showing 4 summary cards plus LIVE and SCHEDULED match previews
export default function Dashboard() {
  const { tournaments, teams, matches, currentUser, setActiveTab, setSelectedMatchId } = useApp();

  const liveMatches = matches.filter((m) => m.status === 'LIVE');
  const scheduledMatches = matches.filter((m) => m.status === 'SCHEDULED');
  const completedMatches = matches.filter((m) => m.status === 'COMPLETED');

  function openMatch(matchId) {
    setSelectedMatchId(matchId);
    setActiveTab('live');
  }

  const summaryCards = [
    {
      label: 'Total Tournaments',
      value: tournaments.length,
      icon: Trophy,
      color: 'text-amber-400',
    },
    {
      label: 'Live Matches',
      value: liveMatches.length,
      icon: Radio,
      color: 'text-rose-400',
    },
    {
      label: 'Registered Teams',
      value: teams.length,
      icon: Users,
      color: 'text-sky-400',
    },
    {
      label: 'Completed Matches',
      value: completedMatches.length,
      icon: CheckCircle2,
      color: 'text-emerald-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Campus Sports Dashboard</h2>
            <p className="mt-1 text-sm text-slate-400">
              Welcome, <span className="font-semibold text-emerald-400">{currentUser?.name}</span>{' '}
              ({currentUser?.role}) — Manage live matches, teams, and standings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('live')}
            className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 self-start sm:self-auto"
          >
            Go to Live Scoreboard
          </button>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase text-slate-400">{card.label}</p>
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <p className="mt-3 text-3xl font-extrabold tabular-nums text-white">{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Preview: LIVE & SCHEDULED Matches */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* LIVE Matches Preview */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              Live Matches
            </h3>
            <button
              type="button"
              onClick={() => setActiveTab('live')}
              className="text-xs font-medium text-emerald-400 hover:underline"
            >
              Open Scoreboard
            </button>
          </div>

          {liveMatches.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">No matches are live right now.</p>
          ) : (
            <div className="space-y-3">
              {liveMatches.map((m) => {
                const teamA = teams.find((t) => t.id === m.teamAId);
                const teamB = teams.find((t) => t.id === m.teamBId);
                const tour = tournaments.find((t) => t.id === m.tournamentId);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => openMatch(m.id)}
                    className="w-full rounded-xl border border-emerald-500/30 bg-slate-950 p-4 text-left hover:border-emerald-400 transition"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-emerald-400 truncate">{tour?.name}</span>
                      <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-400">
                        LIVE • {m.period}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{teamA?.name}</span>
                      <span className="font-mono text-xl font-extrabold text-white">
                        {m.scoreA} - {m.scoreB}
                      </span>
                      <span className="text-sm font-bold text-white">{teamB?.name}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                      <span>{m.venue}</span>
                      <span className="flex items-center gap-1 font-mono text-emerald-300">
                        <Clock className="h-3 w-3" />
                        {formatClock(m.timerSeconds)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* SCHEDULED Matches Preview */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <Calendar className="h-4 w-4 text-sky-400" />
              Scheduled Matches
            </h3>
            <button
              type="button"
              onClick={() => setActiveTab('tournaments')}
              className="text-xs font-medium text-sky-400 hover:underline"
            >
              Manage Fixtures
            </button>
          </div>

          {scheduledMatches.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">No upcoming scheduled matches.</p>
          ) : (
            <div className="space-y-3">
              {scheduledMatches.map((m) => {
                const teamA = teams.find((t) => t.id === m.teamAId);
                const teamB = teams.find((t) => t.id === m.teamBId);
                const tour = tournaments.find((t) => t.id === m.tournamentId);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => openMatch(m.id)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 p-4 text-left hover:border-slate-700 transition"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-sky-400 truncate">{tour?.name}</span>
                      <span className="rounded bg-sky-500/15 px-2 py-0.5 text-[10px] font-bold text-sky-300">
                        SCHEDULED
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-white">
                      {teamA?.name} <span className="text-slate-500">vs</span> {teamB?.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {m.date} • {m.venue}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
