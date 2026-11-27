import { useState } from 'react';
import {
  AlertTriangle,
  CheckSquare,
  Clock,
  Lock,
  Pause,
  Play,
  Undo2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

function formatClock(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const SPORT_PERIODS = {
  Basketball: ['Q1', 'Q2', 'Q3', 'Q4', 'OT'],
  Cricket: ['1st Innings', '2nd Innings', 'Super Over'],
  Football: ['1st Half', '2nd Half', 'Extra Time'],
  Volleyball: ['Set 1', 'Set 2', 'Set 3'],
  Badminton: ['Game 1', 'Game 2', 'Game 3'],
};

// Broadcast scoreboard with timer, chronological log, and Scorekeeper control panel
export default function LiveScoreboard() {
  const {
    matches,
    teams,
    tournaments,
    canControlScoreboard,
    selectedMatchId,
    setSelectedMatchId,
    updateMatchStatus,
    changeMatchPeriod,
    addScoreOrFoul,
    undoLastAction,
  } = useApp();

  const [playerAId, setPlayerAId] = useState('');
  const [playerBId, setPlayerBId] = useState('');

  const activeMatch = matches.find((m) => m.id === selectedMatchId) || matches[0];
  const teamA = teams.find((t) => t.id === activeMatch?.teamAId);
  const teamB = teams.find((t) => t.id === activeMatch?.teamBId);
  const tournament = tournaments.find((t) => t.id === activeMatch?.tournamentId);

  if (!activeMatch) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-sm text-slate-400">
        No matches found. Schedule one in the Tournaments tab.
      </div>
    );
  }

  const periods = SPORT_PERIODS[tournament?.sport] || SPORT_PERIODS.Basketball;
  const isLive = activeMatch.status === 'LIVE';
  const isScheduled = activeMatch.status === 'SCHEDULED';
  const isCompleted = activeMatch.status === 'COMPLETED';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Live Scoreboard</h2>
        <p className="text-sm text-slate-400">
          Select a match to view live scores, match clock, and play-by-play logs.
        </p>
      </div>

      {/* Match Switcher Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {matches.map((m) => {
          const tA = teams.find((t) => t.id === m.teamAId);
          const tB = teams.find((t) => t.id === m.teamBId);
          const selected = m.id === activeMatch.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setSelectedMatchId(m.id);
                setPlayerAId('');
                setPlayerBId('');
              }}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                selected
                  ? 'border-emerald-500 bg-slate-800 text-white'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {m.status === 'LIVE' && (
                <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              )}
              <span>
                {tA?.shortCode} vs {tB?.shortCode}
              </span>
              <span className="font-mono">
                {m.scoreA}-{m.scoreB}
              </span>
              <span className="rounded bg-slate-950 px-1.5 py-0.5 text-[10px]">{m.status}</span>
            </button>
          );
        })}
      </div>

      {/* Broadcast Scoreboard Card */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-bold uppercase text-emerald-400">{tournament?.sport}</p>
            <h3 className="text-sm font-semibold text-white">{tournament?.name}</h3>
            <p className="text-xs text-slate-400">
              {activeMatch.venue} • {activeMatch.date}
            </p>
          </div>

          {isLive && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-400">
              <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
              LIVE
            </span>
          )}
          {isScheduled && (
            <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
              SCHEDULED
            </span>
          )}
          {isCompleted && (
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
              COMPLETED
            </span>
          )}
        </div>

        {/* Team A vs Clock vs Team B */}
        <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-3 text-center">
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
            <span className="inline-block rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
              {teamA?.shortCode}
            </span>
            <h4 className="mt-2 text-lg font-bold text-white">{teamA?.name}</h4>
            <p className="mt-3 text-6xl font-extrabold tabular-nums text-white">
              {activeMatch.scoreA}
            </p>
            <p className="mt-2 text-xs text-amber-300">Fouls: {activeMatch.foulsA}</p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <span className="rounded-full border border-slate-700 bg-slate-950 px-4 py-1 text-xs font-bold text-emerald-400">
              {activeMatch.period}
            </span>
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950 px-5 py-3 font-mono text-3xl font-bold text-white">
              <Clock className="h-5 w-5 text-emerald-400" />
              {formatClock(activeMatch.timerSeconds)}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {isCompleted
                ? 'Final Score'
                : activeMatch.timerRunning
                ? 'Clock Running'
                : 'Clock Paused'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
            <span className="inline-block rounded-lg bg-sky-500/20 px-2.5 py-1 text-xs font-bold text-sky-300">
              {teamB?.shortCode}
            </span>
            <h4 className="mt-2 text-lg font-bold text-white">{teamB?.name}</h4>
            <p className="mt-3 text-6xl font-extrabold tabular-nums text-white">
              {activeMatch.scoreB}
            </p>
            <p className="mt-2 text-xs text-amber-300">Fouls: {activeMatch.foulsB}</p>
          </div>
        </div>
      </section>

      {/* Scorekeeper Panel (visible only to Admin & Scorekeeper) */}
      {canControlScoreboard ? (
        <section className="rounded-2xl border border-emerald-500/30 bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white">Scorekeeper Control Panel</h3>

            <div className="flex flex-wrap items-center gap-2">
              {isScheduled && (
                <button
                  type="button"
                  onClick={() => updateMatchStatus(activeMatch.id, 'LIVE', true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  <Play className="h-3.5 w-3.5" />
                  Start Match
                </button>
              )}

              {isLive && (
                <>
                  {activeMatch.timerRunning ? (
                    <button
                      type="button"
                      onClick={() => updateMatchStatus(activeMatch.id, 'LIVE', false)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/20 px-3.5 py-2 text-xs font-bold text-amber-300 border border-amber-500/40"
                    >
                      <Pause className="h-3.5 w-3.5" />
                      Pause
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateMatchStatus(activeMatch.id, 'LIVE', true)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Resume
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => updateMatchStatus(activeMatch.id, 'COMPLETED', false, 'Final')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500/20 px-3.5 py-2 text-xs font-bold text-rose-300 border border-rose-500/40"
                  >
                    <CheckSquare className="h-3.5 w-3.5" />
                    End Match
                  </button>
                </>
              )}

              <button
                type="button"
                disabled={isCompleted}
                onClick={() => undoLastAction(activeMatch.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
              >
                <Undo2 className="h-3.5 w-3.5" />
                Undo Last Action
              </button>
            </div>
          </div>

          {!isCompleted && (
            <>
              {/* Period Switcher */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-400">Period:</span>
                {periods.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => changeMatchPeriod(activeMatch.id, p)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                      activeMatch.period === p
                        ? 'bg-emerald-500 text-slate-950'
                        : 'border border-slate-800 bg-slate-950 text-slate-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Team A & Team B Score Buttons */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {[
                  { side: 'A', team: teamA, playerId: playerAId, setPlayerId: setPlayerAId },
                  { side: 'B', team: teamB, playerId: playerBId, setPlayerId: setPlayerBId },
                ].map(({ side, team, playerId, setPlayerId }) => (
                  <div
                    key={side}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3"
                  >
                    <h4 className="text-sm font-bold text-white">{team?.name}</h4>

                    <select
                      aria-label={`Select player for ${team?.name}`}
                      value={playerId}
                      onChange={(e) => setPlayerId(e.target.value)}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
                    >
                      <option value="">Team Score (No specific player)</option>
                      {team?.players.map((p) => (
                        <option key={p.id} value={p.id}>
                          #{p.jerseyNumber} {p.name} ({p.position})
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-4 gap-2">
                      {[1, 2, 3].map((pts) => (
                        <button
                          key={pts}
                          type="button"
                          onClick={() =>
                            addScoreOrFoul(activeMatch.id, {
                              teamSide: side,
                              type: 'SCORE',
                              points: pts,
                              playerId,
                            })
                          }
                          className="rounded-xl border border-emerald-500/30 bg-emerald-500/15 py-2 text-sm font-bold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950"
                        >
                          +{pts}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          addScoreOrFoul(activeMatch.id, {
                            teamSide: side,
                            type: 'FOUL',
                            points: 0,
                            playerId,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-amber-500/30 bg-amber-500/15 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-slate-950"
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Foul
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs text-slate-400">
          <Lock className="h-4 w-4 text-slate-500" />
          Read-Only View: Switch to Scorekeeper or Admin to control the live scoreboard.
        </div>
      )}

      {/* Chronological Score Log */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <h3 className="mb-3 border-b border-slate-800 pb-2 text-sm font-bold text-white">
          Chronological Score Log
        </h3>
        <div className="max-h-72 space-y-2 overflow-y-auto">
          {activeMatch.logs.map((log) => (
            <div
              key={log.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-xs"
            >
              <div>
                <span className="mr-2 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {log.period}
                </span>
                <strong className="text-white">{log.teamName}</strong> —{' '}
                <span className="text-slate-400">{log.playerName}:</span>{' '}
                <span className="text-slate-300">{log.text}</span>
              </div>
              <span className="shrink-0 text-[11px] text-slate-500">{log.time}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
