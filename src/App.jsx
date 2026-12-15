import React, { useState } from "react";
import TerminalWindow from "./components/TerminalWindow";
import BugSquasherGame from "./components/BugSquasherGame";
import { FRIEND_PROFILE } from "./data/recoveryContent";
import { Heart, Terminal, ShieldAlert } from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState("terminal"); // 'terminal' | 'game'

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col justify-between py-6 px-4 sm:px-6">
      {/* Top Header Branding */}
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between pb-4 border-b border-cyan-500/10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Terminal size={18} />
          </div>
          <div>
            <h1 className="text-sm font-mono font-bold tracking-tight text-cyan-300">
              RecoveryOS // {FRIEND_PROFILE.name}
            </h1>
            <p className="text-xs text-slate-500 font-mono">
              Diagnostic & Wellness Terminal v2.6
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400">
          <ShieldAlert size={13} className="text-amber-400" />
          <span>Status: Checking up on you🥰</span>
        </div>
      </header>

      {/* Main Content Area: Switches between Terminal & Bug Squasher Mini-Game */}
      <main className="my-auto py-6">
        {currentView === "terminal" ? (
          <TerminalWindow onLaunchGame={() => setCurrentView("game")} />
        ) : (
          <BugSquasherGame onBack={() => setCurrentView("terminal")} />
        )}
      </main>

      {/* Footer Branding */}
      <footer className="max-w-3xl w-full mx-auto text-center pt-4 border-t border-cyan-500/10 text-xs font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>Made with care & gratitude for all the debugging sessions.</span>
        <span className="flex items-center gap-1 text-rose-400/80">
          Get well soon <Heart size={12} className="fill-rose-400/20" />
        </span>
      </footer>
    </div>
  );
}
