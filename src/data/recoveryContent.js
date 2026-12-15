export const FRIEND_PROFILE = {
    name: "Hannah", // Replace with her name or handle
    role: "Debugging Mentor & Good Friend",
    osVersion: "RecoveryOS v2.6.0-lts",
};

export const BOOT_LOGS = [
    { text: `Connecting to ${FRIEND_PROFILE.name}...`, type: "system" },
    { text: "STATUS: Host has been offline for a while.", type: "warning" },
    { text: "Last known log: 'Not feeling well.'", type: "info" },
    { text: "Hey — just wanted to check up on you. Missed having you around!", type: "success" },
    { text: "How have you been holding up? No rush to reply or code—just sending good energy your way.", type: "info" },
    { text: "Click 'checkin' below to read a quick note, or explore the other commands.", type: "system" },
];

export const CHECKIN_NOTE = [
    "Hey! I noticed you've been off the radar lately and remembered you mentioned being sick.",
    "Honestly, I just wanted to check up on you and ask how you've been feeling.",
    "Things definitely haven't been the same without you—I really miss our coding sessions and hanging out.",
    "I really hope you're better. Just focus on resting up.",
    "Whenever you're back on your feet, I'll be right here. Take care of yourself!",
];

export const GRATITUDE_COMMITS = [
    {
        hash: "a1b2c3d",
        date: "Sessions",
        message: "feat(mentorship): let me join live debugging sessions with infinite patience",
    },
    {
        hash: "e4f5g6h",
        date: "Lessons",
        message: "fix(understanding): walked me through tough code until everything clicked",
    },
    {
        hash: "i7j8k9l",
        date: "Always",
        message: "heart(friendship): being a genuinely kind and supportive friend",
    },
];

export const BUG_TYPES = [
    { label: "SyntaxError", color: "text-rose-400 border-rose-500/50 bg-rose-950/60" },
    { label: "NullPointer", color: "text-amber-400 border-amber-500/50 bg-amber-950/60" },
    { label: "InfiniteLoop", color: "text-purple-400 border-purple-500/50 bg-purple-950/60" },
    { label: "SegFault", color: "text-red-400 border-red-500/50 bg-red-950/60" },
    { label: "404_Energy", color: "text-cyan-400 border-cyan-500/50 bg-cyan-950/60" },
];

export const TEA_ASCII = `
      \\ /  
       v     
     (   )   
      ) (    
   _________ 
  |         |\\_
  |  HOT    |  |
  |  TEA &  |  |
  |  HONEY  | /
  \\_________/
`;