import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  Volume2,
  VolumeX,
  Bug,
  Coffee,
  GitBranch,
  MessageCircleHeart,
} from "lucide-react";
import {
  BOOT_LOGS,
  CHECKIN_NOTE,
  GRATITUDE_COMMITS,
  TEA_ASCII,
  FRIEND_PROFILE,
} from "../data/recoveryContent";
import { soundFX } from "../utils/soundEffects";

export default function TerminalWindow({ onLaunchGame }) {
  const [logs, setLogs] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const terminalEndRef = useRef(null);

  // Initial boot sequence
  useEffect(() => {
    const timers = BOOT_LOGS.map((log, index) =>
      setTimeout(() => {
        setLogs((prev) => [...prev, log]);
        soundFX.playBlip();
      }, index * 320),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleToggleMute = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
  };

  // Live line-by-line check-in note printer
  const runCheckinNote = () => {
    if (isPrinting) return;
    setIsPrinting(true);

    setLogs((prev) => [
      ...prev,
      { text: "$ cat ./personal_note.txt", type: "input" },
    ]);

    CHECKIN_NOTE.forEach((line, index) => {
      setTimeout(
        () => {
          setLogs((prev) => [...prev, { text: line, type: "note" }]);
          soundFX.playBlip();

          if (index === CHECKIN_NOTE.length - 1) {
            setIsPrinting(false);
          }
        },
        (index + 1) * 550,
      );
    });
  };

  // Simulate running a live script that prints ASCII line-by-line
  const runBrewTeaScript = () => {
    if (isPrinting) return;
    setIsPrinting(true);

    setLogs((prev) => [
      ...prev,
      { text: "$ python3 brew_tea.py --honey --warmth", type: "input" },
    ]);

    const lines = TEA_ASCII.trim().split("\n");
    lines.forEach((line, index) => {
      setTimeout(
        () => {
          setLogs((prev) => [...prev, { text: line, type: "ascii" }]);
          soundFX.playBlip();

          if (index === lines.length - 1) {
            setIsPrinting(false);
            setLogs((prev) => [
              ...prev,
              {
                text: "✓ Hot tea deployed! Hope this brings a little warmth today.",
                type: "success",
              },
            ]);
          }
        },
        (index + 1) * 120,
      );
    });
  };

  const handleCommand = (cmdText) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    soundFX.playBlip();
    setLogs((prev) => [...prev, { text: `$ ${cmdText}`, type: "input" }]);
    setInputVal("");

    if (cleanCmd === "help") {
      setLogs((prev) => [
        ...prev,
        { text: "Available commands:", type: "system" },
        {
          text: "  checkin          -> Read a personal check-in message from your friend",
          type: "info",
        },
        {
          text: "  brew --tea       -> Runs Python script to brew warm tea & honey",
          type: "info",
        },
        {
          text: "  git log          -> Displays gratitude commits from our sessions",
          type: "info",
        },
        {
          text: "  scan --bugs      -> Launches a quick Bug Squasher mini-game",
          type: "info",
        },
        { text: "  clear            -> Clears terminal buffer", type: "info" },
      ]);
    } else if (
      cleanCmd === "checkin" ||
      cleanCmd === "hey" ||
      cleanCmd === "note"
    ) {
      runCheckinNote();
    } else if (cleanCmd === "brew --tea" || cleanCmd === "tea") {
      runBrewTeaScript();
    } else if (cleanCmd === "git log" || cleanCmd === "git log --thanks") {
      setLogs((prev) => [
        ...prev,
        {
          text: "commit 7f8a9b2 (HEAD -> master, origin/master)",
          type: "system",
        },
        {
          text: "Author: Grateful Friend <checking-in@recovery-os>",
          type: "system",
        },
        ...GRATITUDE_COMMITS.map((c) => ({
          text: `[${c.date}] ${c.message}`,
          type: "success",
        })),
      ]);
    } else if (cleanCmd === "scan --bugs" || cleanCmd === "game") {
      setLogs((prev) => [
        ...prev,
        { text: "Launching Bug Squasher mini-game...", type: "warning" },
      ]);
      setTimeout(() => onLaunchGame(), 800);
    } else if (cleanCmd === "clear") {
      setLogs([]);
    } else {
      setLogs((prev) => [
        ...prev,
        {
          text: `zsh: command not found: ${cleanCmd}. Type 'help' or click a button below.`,
          type: "error",
        },
      ]);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-xl border border-cyan-500/30 bg-slate-950/90 shadow-2xl overflow-hidden backdrop-blur-md">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-cyan-500/20">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="ml-2 text-xs font-mono text-cyan-400/80 flex items-center gap-1.5">
            <Terminal size={13} /> {FRIEND_PROFILE.osVersion} —{" "}
            {FRIEND_PROFILE.name}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleToggleMute}
            className="text-slate-400 hover:text-cyan-400 transition-colors p-1 cursor-pointer"
            title={isMuted ? "Unmute Audio" : "Mute Audio"}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>

      {/* Terminal Output Body */}
      <div className="p-5 font-mono text-sm h-[380px] overflow-y-auto space-y-2.5 selection:bg-cyan-500/30">
        {logs.map((log, i) => {
          let textColor = "text-slate-300";
          if (log.type === "system") textColor = "text-cyan-400/90";
          if (log.type === "warning") textColor = "text-amber-400";
          if (log.type === "error") textColor = "text-rose-400 font-semibold";
          if (log.type === "success") textColor = "text-emerald-400";
          if (log.type === "note") textColor = "text-sky-200 leading-relaxed";
          if (log.type === "ascii")
            textColor =
              "text-amber-300 font-bold whitespace-pre leading-tight tracking-widest";
          if (log.type === "input") textColor = "text-cyan-200 font-semibold";

          return (
            <div key={i} className={`${textColor}`}>
              {log.type === "input" ? (
                log.text
              ) : (
                <span className="flex items-start gap-2">
                  {log.type === "ascii" ? null : (
                    <span className="select-none opacity-40">›</span>
                  )}
                  <span>{log.text}</span>
                </span>
              )}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Quick Action Pill Buttons */}
      <div className="px-4 py-2.5 bg-slate-900/50 border-t border-cyan-500/10 flex flex-wrap gap-2">
        <button
          onClick={() => handleCommand("checkin")}
          disabled={isPrinting}
          className="px-3 py-1 text-xs font-mono rounded-md bg-sky-500/15 border border-sky-400/40 text-sky-300 hover:bg-sky-500/25 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <MessageCircleHeart size={13} /> checkin
        </button>
        <button
          onClick={() => handleCommand("brew --tea")}
          disabled={isPrinting}
          className="px-3 py-1 text-xs font-mono rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          <Coffee size={13} /> brew --tea
        </button>
        <button
          onClick={() => handleCommand("git log")}
          className="px-3 py-1 text-xs font-mono rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <GitBranch size={13} /> git log
        </button>
        <button
          onClick={() => handleCommand("scan --bugs")}
          className="px-3 py-1 text-xs font-mono rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Bug size={13} /> scan --bugs (Game)
        </button>
      </div>

      {/* Terminal Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(inputVal);
        }}
        className="flex items-center px-4 py-3 bg-slate-900 border-t border-cyan-500/20"
      >
        <span className="text-cyan-400 font-mono mr-2.5 select-none">$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type 'checkin', 'brew --tea', or click a button above..."
          className="flex-1 bg-transparent text-cyan-100 font-mono text-sm focus:outline-none placeholder-slate-600"
          autoFocus
        />
        <button
          type="submit"
          className="text-xs font-mono px-3 py-1.5 rounded bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-colors border border-cyan-500/30 cursor-pointer"
        >
          Run
        </button>
      </form>
    </div>
  );
}
