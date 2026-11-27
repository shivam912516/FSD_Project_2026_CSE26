import { AppProvider, useApp } from './context/AppContext';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Header from './components/Header';
import Leaderboard from './components/Leaderboard';
import LiveScoreboard from './components/LiveScoreboard';
import TournamentManager from './components/TournamentManager';

// Main shell with state-based tab navigation and floating toast notification
function MainContent() {
  const { activeTab, toast } = useApp();

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'live' && <LiveScoreboard />}
        {activeTab === 'tournaments' && <TournamentManager />}
        {activeTab === 'leaderboard' && <Leaderboard />}
      </main>

      <Footer />
      <AuthModal />

      {/* Simple Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 rounded-xl border px-4 py-3 text-xs font-semibold shadow-xl ${
            toast.type === 'error'
              ? 'border-rose-500/40 bg-slate-900 text-rose-300'
              : toast.type === 'info'
              ? 'border-sky-500/40 bg-slate-900 text-sky-300'
              : 'border-emerald-500/40 bg-slate-900 text-emerald-300'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
