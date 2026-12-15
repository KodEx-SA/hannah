import React, { useState, useEffect } from "react";
import {
  Bug,
  ShieldCheck,
  Zap,
  ArrowLeft,
  Sparkles,
  Heart,
} from "lucide-react";
import confetti from "canvas-confetti";
import { BUG_TYPES, FRIEND_PROFILE } from "../data/recoveryContent";
import { soundFX } from "../utils/soundEffects";

const TARGET_BUGS = 10;

export default function BugSquasherGame({ onBack }) {
  const [bugsSquashed, setBugsSquashed] = useState(0);
  const [activeBugs, setActiveBugs] = useState([]);
  const [isVictory, setIsVictory] = useState(false);

  // Spawn bugs at relaxed, cozy intervals
  useEffect(() => {
    if (isVictory) return;

    const spawnBug = () => {
      setActiveBugs((prev) => {
        if (prev.length >= 4) return prev;
        const randomType =
          BUG_TYPES[Math.floor(Math.random() * BUG_TYPES.length)];
        const newBug = {
          id: Date.now() + Math.random(),
          ...randomType,
          top: Math.floor(Math.random() * 68) + 12,
          left: Math.floor(Math.random() * 68) + 10,
        };
        return [...prev, newBug];
      });
    };

    spawnBug();
    const interval = setInterval(spawnBug, 950);
    return () => clearInterval(interval);
  }, [isVictory]);

  const handleSquash = (bugId) => {
    if (isVictory) return;

    soundFX.playZap();
    setActiveBugs((prev) => prev.filter((b) => b.id !== bugId));

    setBugsSquashed((prev) => {
      const nextCount = prev + 1;
      if (nextCount >= TARGET_BUGS) {
        setIsVictory(true);
        soundFX.playVictory();
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
        });
      }
      return nextCount;
    });
  };

  const healthPercent = Math.min(
    100,
    Math.round(14 + (bugsSquashed / TARGET_BUGS) * 86),
  );

  return (
    <div className="w-full max-w-3xl mx-auto rounded-xl border border-cyan-500/30 bg-slate-950/90 shadow-2xl overflow-hidden backdrop-blur-md">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-cyan-500/20">
        <button
          onClick={onBack}
          className="text-xs font-mono text-slate-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Terminal
        </button>

        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="text-rose-400 flex items-center gap-1">
            <Bug size={14} /> Squashed: {bugsSquashed}/{TARGET_BUGS}
          </span>
          <span className="text-emerald-400 flex items-center gap-1">
            <ShieldCheck size={14} /> Recovery: {healthPercent}%
          </span>
        </div>
      </div>

      {/* Health Progress Bar */}
      <div className="w-full h-1.5 bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${healthPercent}%` }}
        />
      </div>

      {/* Main Arena OR Victory Patch Note */}
      {!isVictory ? (
        <div className="relative h-[380px] w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] overflow-hidden select-none">
          <div className="absolute top-3 left-0 right-0 text-center pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-slate-400">
              Tap the bugs to clear them out and restore full energy!
            </span>
          </div>

          {activeBugs.map((bug) => (
            <button
              key={bug.id}
              onClick={() => handleSquash(bug.id)}
              style={{ top: `${bug.top}%`, left: `${bug.left}%` }}
              className={`absolute px-3 py-2 rounded-lg border font-mono text-xs font-bold shadow-lg flex items-center gap-2 transition-transform hover:scale-110 active:scale-90 cursor-crosshair animate-bounce ${bug.color}`}
            >
              <Bug size={15} />
              <span>{bug.label}</span>
              <Zap size={12} className="opacity-75" />
            </button>
          ))}
        </div>
      ) : (
        <div className="p-8 min-h-[380px] flex flex-col items-center justify-center text-center space-y-5 bg-gradient-to-b from-slate-950 to-emerald-950/20">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
            <Sparkles size={28} />
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              Checking In • Sending Good Vibes
            </div>
            <h2 className="text-2xl font-bold text-white">
              Thinking of you, {FRIEND_PROFILE.name}!
            </h2>
          </div>

          <p className="max-w-lg text-sm text-slate-300 leading-relaxed font-sans">
            I realized I hadn't heard from you in a bit and remembered you
            weren't feeling well, so I wanted to build a little something just
            to check up on you. I've really missed having you around and
            learning from you in your sessions. Take all the time you need to
            rest up—no pressure to reply or code until you're feeling 100%
            yourself again!
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                setBugsSquashed(0);
                setActiveBugs([]);
                setIsVictory(false);
              }}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono border border-slate-700 transition-colors cursor-pointer"
            >
              Play Again
            </button>
            <button
              onClick={onBack}
              className="px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-mono border border-emerald-500/40 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Heart size={13} /> Back to Terminal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
