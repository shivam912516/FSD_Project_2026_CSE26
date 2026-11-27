import { Trophy } from 'lucide-react';

// Persistent footer with mandatory college and team credits
export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-emerald-400">
            <Trophy className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">
              Developed &amp; Maintained By: Shivam Kumar Maurya, Shivam Kumar Patel (CSE -26)
            </p>
            <p className="text-xs font-medium text-emerald-400">Full Stack Development Team</p>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          © 2026 ABESEC Ghaziabad. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
