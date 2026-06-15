import React, { useState } from "react";
import { LogIn, UserPlus, Shield, User, Briefcase, Plus, Sun, Moon } from "lucide-react";

export default function AuthPortal({ users, onLogin, onRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("candidate");
  const [extraInfo, setExtraInfo] = useState(""); // Company or University
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [customSkill, setCustomSkill] = useState("");
  
  const availableSkills = ["Python", "SQL", "JavaScript", "React", "CSS", "PyTorch", "Machine Learning"];

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const foundUser = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (foundUser) {
      onLogin(foundUser);
    } else {
      alert("Mock account not found! Try using the Quick Select profiles below, or sign up.");
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Name and Email are required!");
      return;
    }

    const newUser = {
      id: `candidate-${Date.now()}`,
      email: email.trim(),
      name: name.trim(),
      role: role,
      avatar: role === "candidate"
        ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
        : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120",
      skills: role === "candidate" ? selectedSkills : [],
      education: role === "candidate" ? extraInfo || "Universiti Malaya" : "",
      company: role === "employer" ? extraInfo || "TechCorp" : "",
      experience: [],
      applications: [],
      coursesEnrolled: []
    };

    onRegister(newUser);
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills((prev) => [...prev, customSkill.trim()]);
      setCustomSkill("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 relative">
      {/* Brand Header */}
      <div className="mb-6 text-center select-none">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="bg-red-600 p-1.5 rounded text-white font-bold text-lg leading-none shadow shadow-red-600/20">
            C
          </div>
          <span className="text-xl font-black tracking-tight text-[var(--text-primary)]">Career OS</span>
        </div>
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">Futuristic Talent Ecosystem</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md holographic-card p-8 border border-red-600/15">
        {/* Toggle Login/Sign Up */}
        <div className="flex border-b border-zinc-200 mb-6 pb-1">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              isLogin
                ? "border-red-600 text-red-600 font-black"
                : "border-transparent text-zinc-500 hover:text-zinc-700"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
              !isLogin
                ? "border-red-600 text-red-600 font-black"
                : "border-transparent text-zinc-500 hover:text-zinc-700"
            }`}
          >
            Create Account
          </button>
        </div>

        {isLogin ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="e.g. sarah.chen@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-zinc-200 focus:border-red-500 rounded-lg text-sm text-[var(--text-primary)] focus:outline-none transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow shadow-red-600/10"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-zinc-200 focus:border-red-500 rounded-lg text-sm text-[var(--text-primary)] focus:outline-none transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="e.g. jane.doe@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-zinc-200 focus:border-red-500 rounded-lg text-sm text-[var(--text-primary)] focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5">
                Account Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("candidate")}
                  className={`py-2 px-3 border rounded-lg flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                    role === "candidate"
                      ? "bg-red-50 border-red-600 text-red-600 font-bold"
                      : "bg-zinc-50 border-zinc-200 text-zinc-555 hover:border-zinc-300"
                  }`}
                >
                  <User className="w-4 h-4" />
                  Candidate
                </button>
                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  className={`py-2 px-3 border rounded-lg flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                    role === "employer"
                      ? "bg-red-50 border-red-600 text-red-600 font-bold"
                      : "bg-zinc-50 border-zinc-200 text-zinc-555 hover:border-zinc-300"
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  Employer
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5">
                {role === "candidate" ? "University / Institution" : "Company Name"}
              </label>
              <input
                type="text"
                placeholder={role === "candidate" ? "e.g. Universiti Malaya" : "e.g. TechCorp"}
                value={extraInfo}
                onChange={(e) => setExtraInfo(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-zinc-200 focus:border-red-500 rounded-lg text-sm text-[var(--text-primary)] focus:outline-none transition-colors"
              />
            </div>

            {role === "candidate" && (
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1.5">
                  Select Initial Skills
                </label>
                <div className="flex flex-wrap gap-1 mb-2">
                  {availableSkills.map((skill) => {
                    const isSelected = selectedSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleSkill(skill)}
                        className={`px-2 py-0.5 rounded text-[10px] border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-red-50 border-red-600 text-red-600 font-semibold"
                            : "bg-zinc-50 border-zinc-200 text-zinc-500 hover:border-zinc-300"
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Other skill..."
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    className="flex-1 px-3 py-1 bg-white border border-zinc-200 focus:border-red-500 rounded text-xs text-[var(--text-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-900 border border-zinc-700 text-white rounded text-xs font-bold transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow shadow-red-600/10"
            >
              <UserPlus className="w-4 h-4" />
              Register & Sign In
            </button>
          </form>
        )}

        {/* Quick Select Section */}
        <div className="mt-6 pt-5 border-t border-zinc-200">
          <h4 className="text-center text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 flex items-center justify-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-red-500" />
            Quick Select Access
          </h4>
          <div className="flex flex-col gap-2">
            {users.map((u) => (
              <button
                key={u.id}
                onClick={() => onLogin(u)}
                className="w-full flex items-center gap-3 p-2 bg-white border border-zinc-200 hover:border-red-500/30 rounded-lg text-left transition-all text-xs cursor-pointer"
              >
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="w-8 h-8 rounded-full object-cover border border-zinc-200"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[var(--text-primary)] truncate leading-tight">{u.name}</p>
                  <p className="text-[9px] text-zinc-500 font-semibold uppercase tracking-wide leading-none mt-1">
                    {u.role === "candidate"
                      ? "Candidate profile"
                      : u.role === "employer"
                      ? `Recruiter (${u.company})`
                      : `University Lead (${u.institution})`}
                  </p>
                </div>
                <div className="px-2 py-0.5 rounded bg-red-50 border border-red-200 text-[9px] uppercase tracking-wider font-black text-red-600">
                  Select
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Guest access link */}
        <div className="text-center mt-5">
          <button
            onClick={() => onLogin(null)}
            className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-red-500 hover:underline transition-colors cursor-pointer"
          >
            Browse Job Board (Guest)
          </button>
        </div>
      </div>
    </div>
  );
}
