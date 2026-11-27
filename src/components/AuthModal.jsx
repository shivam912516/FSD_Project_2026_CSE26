import { useEffect, useRef, useState } from 'react';
import { LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROLES } from '../data/seedData';

// Modal for Email/Password Login, Register, and 4 Quick Demo Role buttons
export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, loginUser, registerUser, quickSwitchRole, currentUser } =
    useApp();

  const dialogRef = useRef(null);
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(ROLES.VIEWER);
  const [error, setError] = useState('');

  // Sync React boolean state with native <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (showAuthModal && !dialog.open) {
      dialog.showModal();
    } else if (!showAuthModal && dialog.open) {
      dialog.close();
    }
  }, [showAuthModal]);

  function handleClose() {
    setError('');
    setShowAuthModal(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const res = loginUser(email, password);
      if (!res.ok) setError(res.error);
    } else {
      if (!name.trim() || !email.trim() || password.length < 4) {
        setError('Please enter name, email, and a password (min 4 characters).');
        return;
      }
      const res = registerUser({ name, email, password, role });
      if (!res.ok) setError(res.error);
    }
  }

  const demoButtons = [
    { role: ROLES.ADMIN, desc: 'Full access: tournaments, teams, matches & scoring' },
    { role: ROLES.SCOREKEEPER, desc: 'Live scoreboard controls, timer & match status' },
    { role: ROLES.TEAM_MANAGER, desc: 'Add teams and edit player rosters' },
    { role: ROLES.VIEWER, desc: 'Read-only access to live scores & standings' },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h1 id="auth-modal-title" className="text-lg font-bold text-white">
          Login &amp; Role Access
        </h1>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* 4 Quick Demo Login Buttons */}
      <div className="mt-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Quick Demo Login
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {demoButtons.map((item) => {
            const active = currentUser?.role === item.role;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => quickSwitchRole(item.role)}
                className={`rounded-xl border p-2.5 text-left transition ${active
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
              >
                <p className="text-xs font-bold text-white">{item.role}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Email/Password Login & Register Form */}
      <div className="mt-5 border-t border-slate-800 pt-4">
        <div className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-slate-950 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${mode === 'login' ? 'bg-slate-800 text-white' : 'text-slate-400'
              }`}
          >
            <LogIn className="h-3.5 w-3.5" />
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold ${mode === 'register' ? 'bg-slate-800 text-white' : 'text-slate-400'
              }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'register' && (
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500"
            />
          )}

          <input
            type="email"
            required
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (e.g., admin@abesec.ac.in)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500"
          />

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (demo: password123)"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500"
          />

          {mode === 'register' && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              {Object.values(ROLES).map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          )}

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-500 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </dialog>
  );
}
