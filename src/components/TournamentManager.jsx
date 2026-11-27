import { useState } from 'react';
import { Calendar, Filter, Lock, Plus, Trash2, UserPlus, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPORTS } from '../data/seedData';

// Manages tournaments, teams, player rosters, and match scheduling
export default function TournamentManager() {
  const {
    tournaments,
    teams,
    matches,
    canManageTournaments,
    canManageTeams,
    canManageMatches,
    addTournament,
    deleteTournament,
    addTeam,
    deleteTeam,
    addPlayer,
    removePlayer,
    scheduleMatch,
    setSelectedMatchId,
    setActiveTab,
  } = useApp();

  const [sportFilter, setSportFilter] = useState('All');
  const [selectedTournamentId, setSelectedTournamentId] = useState(tournaments[0]?.id || '');

  // New Tournament Form State
  const [tourName, setTourName] = useState('');
  const [tourSport, setTourSport] = useState('Basketball');
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-10');
  const [tourStatus, setTourStatus] = useState('Upcoming');

  // New Team Form State
  const [teamName, setTeamName] = useState('');
  const [teamCode, setTeamCode] = useState('');

  // Roster Form State
  const [openTeamId, setOpenTeamId] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [playerJersey, setPlayerJersey] = useState('');
  const [playerPosition, setPlayerPosition] = useState('');

  // Match Schedule Form State
  const [teamAId, setTeamAId] = useState('');
  const [teamBId, setTeamBId] = useState('');
  const [matchDate, setMatchDate] = useState('2026-11-29');
  const [matchVenue, setMatchVenue] = useState('ABESEC Sports Complex');

  const filteredTournaments =
    sportFilter === 'All'
      ? tournaments
      : tournaments.filter((t) => t.sport === sportFilter);

  const activeTournament =
    filteredTournaments.find((t) => t.id === selectedTournamentId) ||
    filteredTournaments[0] ||
    null;

  const tournamentTeams = activeTournament
    ? teams.filter((t) => t.tournamentId === activeTournament.id)
    : [];

  const tournamentMatches = activeTournament
    ? matches.filter((m) => m.tournamentId === activeTournament.id)
    : [];

  function handleCreateTournament(e) {
    e.preventDefault();
    if (!tourName.trim()) return;
    addTournament({
      name: tourName,
      sport: tourSport,
      startDate,
      endDate,
      status: tourStatus,
    });
    setTourName('');
  }

  function handleAddTeam(e) {
    e.preventDefault();
    if (!activeTournament || !teamName.trim()) return;
    addTeam({
      tournamentId: activeTournament.id,
      name: teamName,
      shortCode: teamCode,
    });
    setTeamName('');
    setTeamCode('');
  }

  function handleAddPlayer(e, teamId) {
    e.preventDefault();
    if (!playerName.trim() || !playerJersey) return;
    addPlayer(teamId, {
      name: playerName,
      jerseyNumber: playerJersey,
      position: playerPosition,
    });
    setPlayerName('');
    setPlayerJersey('');
    setPlayerPosition('');
  }

  function handleScheduleMatch(e) {
    e.preventDefault();
    if (!activeTournament || tournamentTeams.length < 2) return;
    scheduleMatch({
      tournamentId: activeTournament.id,
      teamAId: teamAId || tournamentTeams[0].id,
      teamBId: teamBId || tournamentTeams[1].id,
      date: matchDate,
      venue: matchVenue,
    });
  }

  return (
    <div className="space-y-6">
      {/* Header & Sport Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Tournaments &amp; Teams</h2>
          <p className="text-sm text-slate-400">
            Create tournaments, manage team rosters, and schedule matches.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 self-start">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            aria-label="Filter by sport"
            value={sportFilter}
            onChange={(e) => setSportFilter(e.target.value)}
            className="bg-transparent text-xs font-semibold text-white focus:outline-none"
          >
            <option value="All" className="bg-slate-900">
              All Sports
            </option>
            {SPORTS.map((s) => (
              <option key={s} value={s} className="bg-slate-900">
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Create Tournament Form (Admin only) */}
      {canManageTournaments ? (
        <form
          onSubmit={handleCreateTournament}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-3"
        >
          <h3 className="flex items-center gap-2 text-sm font-bold text-white">
            <Plus className="h-4 w-4 text-emerald-400" />
            Create New Tournament
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input
              type="text"
              required
              value={tourName}
              onChange={(e) => setTourName(e.target.value)}
              placeholder="Tournament Name"
              className="lg:col-span-2 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500"
            />
            <select
              value={tourSport}
              onChange={(e) => setTourSport(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
            >
              {SPORTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <select
              value={tourStatus}
              onChange={(e) => setTourStatus(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
            </select>
            <button
              type="submit"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Create Tournament
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2 text-xs text-slate-400">
              Start:
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-slate-400">
              End:
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
              />
            </label>
          </div>
        </form>
      ) : (
        <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs text-slate-400">
          <Lock className="h-4 w-4 text-slate-500" />
          Only Admin can create or delete tournaments.
        </div>
      )}

      {/* Tournament Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredTournaments.map((t) => {
          const isSelected = activeTournament?.id === t.id;
          return (
            <div
              key={t.id}
              onClick={() => setSelectedTournamentId(t.id)}
              className={`cursor-pointer rounded-2xl border p-5 transition ${
                isSelected
                  ? 'border-emerald-500 bg-slate-900'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-emerald-400">
                      {t.sport}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                      {t.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white">{t.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {t.startDate} to {t.endDate}
                  </p>
                </div>

                {canManageTournaments && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTournament(t.id);
                    }}
                    title="Delete tournament"
                    className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Tournament Details: Teams, Rosters & Matches */}
      {activeTournament && (
        <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="border-b border-slate-800 pb-3">
            <p className="text-xs font-bold uppercase text-emerald-400">Selected Tournament</p>
            <h3 className="text-lg font-bold text-white">{activeTournament.name}</h3>
          </div>

          {/* Add Team (Admin & Team Manager) */}
          {canManageTeams && (
            <form
              onSubmit={handleAddTeam}
              className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-800 bg-slate-950 p-4 sm:grid-cols-4"
            >
              <input
                type="text"
                required
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="New Team Name"
                className="sm:col-span-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500"
              />
              <input
                type="text"
                maxLength={4}
                value={teamCode}
                onChange={(e) => setTeamCode(e.target.value)}
                placeholder="Short Code (e.g., CSE)"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs uppercase text-white placeholder-slate-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Add Team
              </button>
            </form>
          )}

          {/* Teams List & Player Rosters */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {tournamentTeams.map((team) => {
              const isOpen = openTeamId === team.id;
              return (
                <div
                  key={team.id}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                        {team.shortCode}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-white">{team.name}</h4>
                        <p className="text-xs text-slate-400">{team.players.length} Players</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setOpenTeamId(isOpen ? null : team.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white hover:bg-slate-800"
                      >
                        <Users className="h-3.5 w-3.5" />
                        {isOpen ? 'Hide Roster' : 'Roster'}
                      </button>
                      {canManageTeams && (
                        <button
                          type="button"
                          onClick={() => deleteTeam(team.id)}
                          title="Delete team"
                          className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-3 border-t border-slate-800 pt-3 space-y-2">
                      {team.players.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-1.5 text-xs"
                        >
                          <span className="text-white">
                            <strong className="text-emerald-400">#{p.jerseyNumber}</strong> {p.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400">{p.position}</span>
                            {canManageTeams && (
                              <button
                                type="button"
                                onClick={() => removePlayer(team.id, p.id)}
                                className="text-slate-500 hover:text-rose-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}

                      {canManageTeams && (
                        <form
                          onSubmit={(e) => handleAddPlayer(e, team.id)}
                          className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-4"
                        >
                          <input
                            type="text"
                            required
                            value={playerName}
                            onChange={(e) => setPlayerName(e.target.value)}
                            placeholder="Player Name"
                            className="sm:col-span-2 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white"
                          />
                          <input
                            type="number"
                            required
                            value={playerJersey}
                            onChange={(e) => setPlayerJersey(e.target.value)}
                            placeholder="Jersey #"
                            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white"
                          />
                          <div className="flex gap-1">
                            <input
                              type="text"
                              value={playerPosition}
                              onChange={(e) => setPlayerPosition(e.target.value)}
                              placeholder="Position"
                              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white"
                            />
                            <button
                              type="submit"
                              title="Add player"
                              className="rounded-lg bg-emerald-500 px-2.5 py-1.5 text-slate-950 hover:bg-emerald-400"
                            >
                              <UserPlus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Schedule New Match (Admin only) */}
          <div className="border-t border-slate-800 pt-4 space-y-3">
            <h4 className="text-sm font-bold text-white">Tournament Matches</h4>

            {canManageMatches && tournamentTeams.length >= 2 && (
              <form
                onSubmit={handleScheduleMatch}
                className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-800 bg-slate-950 p-4 sm:grid-cols-5"
              >
                <select
                  value={teamAId || tournamentTeams[0].id}
                  onChange={(e) => setTeamAId(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white"
                >
                  {tournamentTeams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <select
                  value={teamBId || tournamentTeams[1].id}
                  onChange={(e) => setTeamBId(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white"
                >
                  {tournamentTeams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  value={matchDate}
                  onChange={(e) => setMatchDate(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={matchVenue}
                  onChange={(e) => setMatchVenue(e.target.value)}
                  placeholder="Venue"
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                >
                  Schedule Match
                </button>
              </form>
            )}

            <div className="space-y-2">
              {tournamentMatches.map((m) => {
                const tA = teams.find((t) => t.id === m.teamAId);
                const tB = teams.find((t) => t.id === m.teamBId);
                return (
                  <div
                    key={m.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {tA?.name} vs {tB?.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {m.date} • {m.venue}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                        {m.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedMatchId(m.id);
                          setActiveTab('live');
                        }}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                      >
                        Open Scoreboard
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
