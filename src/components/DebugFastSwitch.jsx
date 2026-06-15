import React, { useState } from "react";
import { UserCheck, Sparkles, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function DebugFastSwitch({ currentUser, users, onSwitchUser }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50 pointer-events-none select-none">
      <div className="pointer-events-auto bg-slate-900 border border-red-600/30 text-white rounded-lg shadow-2xl overflow-hidden max-w-xs transition-all duration-300">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between gap-3 px-4 py-2 bg-red-600/5 hover:bg-red-600/10 border-b border-red-650/20 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
              Pitch Control Deck
            </span>
          </div>
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-red-500/60" />
          ) : (
            <ChevronUp className="w-4 h-4 text-red-505/60" />
          )}
        </button>

        {isOpen && (
          <div className="p-3 flex flex-col gap-2">
            <div className="text-[9px] text-slate-400 font-bold mb-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
              <span>Use this pill to fast-switch user states during review</span>
            </div>

            <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
              {users.map((u) => {
                const isActive = currentUser?.id === u.id;
                return (
                  <button
                    key={u.id}
                    onClick={() => {
                      onSwitchUser(u);
                    }}
                    className={`w-full flex items-center gap-2.5 p-1.5 rounded text-left transition-all text-xs border cursor-pointer ${
                      isActive
                        ? "bg-red-950/40 border-red-600 text-red-400 font-bold"
                        : "bg-slate-800/40 border-slate-700 hover:border-red-500/25 text-slate-200"
                    }`}
                  >
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="w-6 h-6 rounded-full object-cover border border-slate-700"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate leading-tight font-bold">
                        {u.name}
                      </p>
                      <p className="text-[9px] uppercase tracking-wide text-slate-400 font-bold leading-none mt-0.5">
                        {u.role === "candidate"
                          ? "Candidate"
                          : u.role === "employer"
                          ? `Employer (${u.company})`
                          : `University (${u.institution})`}
                      </p>
                    </div>
                    {isActive && (
                      <UserCheck className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    )}
                  </button>
                );
              })}
              
              {/* Guest View switch */}
              <button
                onClick={() => onSwitchUser(null)}
                className={`w-full flex items-center gap-2.5 p-1.5 rounded text-left transition-all text-xs border cursor-pointer ${
                  currentUser === null
                    ? "bg-red-950/40 border-red-500 text-red-400 font-bold"
                    : "bg-slate-800/40 border-slate-700 hover:border-red-500/25 text-slate-200"
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[9px] text-slate-400 font-bold">
                  GST
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate leading-tight font-bold">Guest User</p>
                  <p className="text-[9px] uppercase tracking-wide text-slate-400 font-bold leading-none mt-0.5">
                    Job Board Only
                  </p>
                </div>
                {currentUser === null && (
                  <UserCheck className="w-3.5 h-3.5 text-red-500 shrink-0" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
