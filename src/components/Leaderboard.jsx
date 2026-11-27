import { useState } from 'react';
import { Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';

// Auto-calculated Points Table (Win = 2 pts, Draw = 1 pt, Loss = 0 pts) from COMPLETED matches
export default function Leaderboard() {
  const { tournaments, teams, matches } = useApp();
  const [selectedId, setSelectedId] = useState(tournaments[0]?.id || '');

  const activeTournament =
    tournaments.find((t) => t.id === selectedId) || tournaments[0] || null;

  // Build standings table dynamically from completed matches
  function calculateStandings(tournamentId) {
    const tourTeams = teams.filter((t) => t.tournamentId === tournamentId);
    const doneMatches = matches.filter(
      (m) => m.tournamentId === tournamentId && m.status === 'COMPLETED'
    );

    const rows = tourTeams.map((team) => {
      let played = 0;
      let won = 0;
      let lost = 0;
      let draw = 0;

      doneMatches.forEach((m) => {
        if (m.teamAId !== team.id && m.teamBId !== team.id) return;
        played += 1;
        const myScore = m.teamAId === team.id ? m.scoreA : m.scoreB;
        const oppScore = m.teamAId === team.id ? m.scoreB : m.scoreA;

        if (myScore > oppScore) won += 1;
        else if (myScore < oppScore) lost += 1;
        else draw += 1;
      });

      return {
        teamId: team.id,
        teamName: team.name,
        shortCode: team.shortCode,
        played,
        won,
        lost,
        draw,
        points: won * 2 + draw * 1,
      };
    });

    // Sort highest points first, then most wins
    rows.sort((a, b) => b.points - a.points || b.won - a.won || a.teamName.localeCompare(b.teamName));
    return rows;
  }

  const standings = activeTournament ? calculateStandings(activeTournament.id) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Tournament Leaderboard</h2>
          <p className="text-sm text-slate-400">
            Points Table automatically calculated from completed matches.
          </p>
        </div>

        <select
          aria-label="Select tournament"
          value={activeTournament?.id || ''}
          onChange={(e) => setSelectedId(e.target.value)}
          className="rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white"
        >
          {tournaments.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white">{activeTournament?.name}</h3>
          </div>
          <span className="text-xs text-slate-400">Win = 2 Pts • Draw = 1 Pt • Loss = 0 Pts</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-5 py-3">Rank</th>
                <th className="px-5 py-3">Team Name</th>
                <th className="px-4 py-3 text-center">P</th>
                <th className="px-4 py-3 text-center">W</th>
                <th className="px-4 py-3 text-center">L</th>
                <th className="px-4 py-3 text-center">D</th>
                <th className="px-5 py-3 text-right">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {standings.map((row, index) => (
                <tr key={row.teamId} className="hover:bg-slate-800/40">
                  <td className="px-5 py-3 font-mono font-bold text-amber-300">{index + 1}</td>
                  <td className="px-5 py-3 font-semibold text-white">
                    {row.teamName}{' '}
                    <span className="ml-1 text-xs text-slate-400">({row.shortCode})</span>
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-slate-300">{row.played}</td>
                  <td className="px-4 py-3 text-center font-mono text-emerald-400">{row.won}</td>
                  <td className="px-4 py-3 text-center font-mono text-rose-400">{row.lost}</td>
                  <td className="px-4 py-3 text-center font-mono text-slate-400">{row.draw}</td>
                  <td className="px-5 py-3 text-right font-mono text-base font-bold text-white">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
