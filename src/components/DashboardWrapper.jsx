import React from "react";
import { LogOut, Briefcase, GraduationCap, User, Globe, Sun, Moon } from "lucide-react";

export default function DashboardWrapper({ currentUser, activeTab, setActiveTab, onLogout, children }) {
  
  const getRoleBadge = (role) => {
    switch (role) {
      case "candidate":
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase bg-emerald-50 border border-emerald-200 text-emerald-600">
            <User className="w-3 h-3 text-emerald-600" />
            Candidate
          </span>
        );
      case "employer":
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase bg-red-50 border border-red-200 text-red-600">
            <Briefcase className="w-3 h-3 text-red-600" />
            Employer
          </span>
        );
      case "university":
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase bg-yellow-50 border border-yellow-250 text-yellow-700">
            <GraduationCap className="w-3 h-3 text-yellow-750" />
            University
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase bg-zinc-100 border border-zinc-200 text-zinc-555">
            <Globe className="w-3 h-3 text-zinc-500" />
            Guest
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Editorial Red & White Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-nav)] px-6 py-4 flex items-center justify-between transition-all">
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2 select-none">
            <div className="bg-red-600 p-1.5 rounded text-white font-black text-xs leading-none shadow shadow-red-600/20 animate-pulse">
              C
            </div>
            <span className="text-sm font-black tracking-tight text-[var(--text-primary)]">Career OS</span>
          </div>

          {/* Stakeholder Identity */}
          <div className="flex items-center gap-3 border-l border-zinc-200 pl-6">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-6 h-6 rounded-full object-cover border border-zinc-200"
                />
                <span className="text-xs font-bold text-[var(--text-secondary)]">
                  {currentUser.name}
                </span>
                {getRoleBadge(currentUser.role)}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-zinc-500">
                  Anonymous Reviewer
                </span>
                {getRoleBadge(null)}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("jobs")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "jobs"
                ? "bg-red-600 text-white shadow shadow-red-600/15"
                : "text-zinc-500 hover:text-red-500 hover:bg-red-500/5"
            }`}
          >
            Job Board
          </button>

          <button
            onClick={() => setActiveTab("courses")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "courses"
                ? "bg-red-600 text-white shadow shadow-red-600/15"
                : "text-zinc-500 hover:text-red-500 hover:bg-red-500/5"
            }`}
          >
            Course Catalog
          </button>
          
          {currentUser && (
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "dashboard"
                  ? "bg-red-600 text-white shadow shadow-red-600/15"
                  : "text-zinc-500 hover:text-red-500 hover:bg-red-500/5"
              }`}
            >
              My Dashboard
            </button>
          )}
        </nav>

        {/* Action Controls & Logout */}
        <div className="flex items-center gap-6">
          {currentUser ? (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 text-zinc-500 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-red-500" />
              <span>Log Out</span>
            </button>
          ) : (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 text-red-600 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <span>Back to Login</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
      
      {/* Editorial Footer Info */}
      <footer className="border-t border-zinc-200 py-6 px-6 text-center text-[9px] text-zinc-500 font-bold tracking-widest uppercase select-none">
        Career OS Prototype &bull; Talentbank Tech Hackathon 2026
      </footer>
    </div>
  );
}
