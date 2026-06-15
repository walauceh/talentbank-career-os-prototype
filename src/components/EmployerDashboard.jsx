import React, { useState } from "react";
import { User, ShieldAlert, CheckCircle, X, Check, Eye, Plus, ArrowRight, UserCheck, Briefcase, FileText } from "lucide-react";

export default function EmployerDashboard({ currentUser, users, jobs, onRejectCandidate, onShortlistCandidate, onPublishJob }) {
  const [activeTab, setActiveTab] = useState("swipe");
  
  // Job Post form state
  const [newJobTitle, setNewJobTitle] = useState("");
  const [newJobSalary, setNewJobSalary] = useState("RM 5,000 - RM 6,500 / month");
  const [newJobLocation, setNewJobLocation] = useState("Kuala Lumpur, MY");
  const [newJobDescription, setNewJobDescription] = useState("");
  const [newJobSkills, setNewJobSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  // Modal viewer state
  const [selectedShortlistCandidate, setSelectedShortlistCandidate] = useState(null);

  // Drag-to-swipe states
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  // Get candidates who have applied to TechCorp's jobs
  const getApplicantsByStatus = (statusFilter = null) => {
    const employerJobs = jobs.filter((j) => j.company === currentUser.company).map((j) => j.id);
    const applicants = [];

    users.forEach((user) => {
      if (user.role === "candidate" && user.applications) {
        user.applications.forEach((app) => {
          if (employerJobs.includes(app.jobId)) {
            if (!statusFilter || app.status === statusFilter) {
              applicants.push({
                candidateId: user.id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                skills: user.skills,
                education: user.education,
                experience: user.experience,
                jobId: app.jobId,
                matchingScore: app.matchingScore,
                status: app.status,
                appliedDate: app.appliedDate
              });
            }
          }
        });
      }
    });

    return applicants;
  };

  const pendingQueue = getApplicantsByStatus("Applied");
  const shortlistedCandidates = getApplicantsByStatus("Shortlisted");
  const allApplicants = getApplicantsByStatus();

  const currentCard = pendingQueue[0];

  // Drag events
  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // Left click only
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setDragOffset({ x: dx, y: dy });
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    // Swipe thresholds
    if (dragOffset.x > 120) {
      onShortlistCandidate(currentCard.candidateId, currentCard.jobId);
    } else if (dragOffset.x < -120) {
      onRejectCandidate(currentCard.candidateId, currentCard.jobId);
    }
    
    setDragOffset({ x: 0, y: 0 });
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleMouseUp();
    }
  };

  // Touch Support
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - dragStart.x;
    const dy = e.touches[0].clientY - dragStart.y;
    setDragOffset({ x: dx, y: dy });
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  const handlePublishJobSubmit = (e) => {
    e.preventDefault();
    if (!newJobTitle || !newJobDescription) {
      alert("Job Title and Description are required!");
      return;
    }

    const createdJob = {
      id: `job-${Date.now()}`,
      title: newJobTitle,
      company: currentUser.company,
      location: newJobLocation,
      salary: newJobSalary,
      type: "Full-Time",
      experience: "Entry Level",
      description: newJobDescription,
      skillsRequired: newJobSkills.length > 0 ? newJobSkills : ["Python", "SQL"],
      postedDate: "Just now"
    };

    onPublishJob(createdJob);
    alert("Job Posting published successfully to the Universal Job Board!");
    setNewJobTitle("");
    setNewJobDescription("");
    setNewJobSkills([]);
  };

  const handleAddSkillTag = () => {
    if (skillInput.trim() && !newJobSkills.includes(skillInput.trim())) {
      setNewJobSkills((prev) => [...prev, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleRemoveSkillTag = (tag) => {
    setNewJobSkills((prev) => prev.filter((t) => t !== tag));
  };

  // Card transform styles
  const cardStyle = currentCard ? {
    transform: `translateX(${dragOffset.x}px) translateY(${dragOffset.y * 0.25}px) rotate(${dragOffset.x * 0.06}deg)`,
    transition: isDragging ? "none" : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
    cursor: isDragging ? "grabbing" : "grab",
    boxShadow: dragOffset.x > 30
      ? "0 20px 40px -10px rgba(16, 185, 129, 0.25), 0 0 20px rgba(16, 185, 129, 0.15)"
      : dragOffset.x < -30
      ? "0 20px 40px -10px rgba(220, 38, 38, 0.25), 0 0 20px rgba(220, 38, 38, 0.15)"
      : "var(--shadow-card)"
  } : {};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
      {/* Left Column: Employer Workspaces */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {/* Sub Navigation */}
        <div className="flex border-b border-zinc-200 dark:border-zinc-900 pb-2 gap-4 select-none">
          <button
            onClick={() => setActiveTab("swipe")}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
              activeTab === "swipe"
                ? "border-red-600 text-red-505 font-black"
                : "border-transparent text-zinc-500 hover:text-zinc-350"
            }`}
          >
            Swipe screening ({pendingQueue.length})
          </button>
          <button
            onClick={() => setActiveTab("applicants")}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
              activeTab === "applicants"
                ? "border-red-600 text-red-505 font-black"
                : "border-transparent text-zinc-500 hover:text-zinc-350"
            }`}
          >
            All Applicants Grid ({allApplicants.length})
          </button>
          <button
            onClick={() => setActiveTab("publish")}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
              activeTab === "publish"
                ? "border-red-600 text-red-505 font-black"
                : "border-transparent text-zinc-500 hover:text-zinc-350"
            }`}
          >
            Post New Position
          </button>
        </div>

        {/* Workspace Display */}
        <div className="min-h-[450px]">
          {/* Tab 1: Swipe Screen */}
          {activeTab === "swipe" && (
            <div className="flex flex-col items-center justify-center p-4 select-none">
              {currentCard ? (
                <div className="w-full max-w-sm flex flex-col items-center gap-6">
                  <div className="text-center mb-1">
                    <h3 className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                      Round-1 Swipe Screening Queue
                    </h3>
                    <p className="text-[9px] text-zinc-405 font-bold mt-1 uppercase tracking-wide">
                      Drag card Left to Reject &bull; Right to Approve
                    </p>
                  </div>

                  {/* Swipe Summary Card wrapper */}
                  <div
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseLeave}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    style={cardStyle}
                    className="w-full holographic-card border-red-650/15 p-6 flex flex-col gap-5 relative overflow-hidden active:scale-[0.99] select-none"
                  >
                    {/* HUD Corner Brackets */}
                    <div className="hud-corner-tl"></div>
                    <div className="hud-corner-tr"></div>
                    <div className="hud-corner-bl"></div>
                    <div className="hud-corner-br"></div>

                    {/* Cyber Scanning Line with dynamic gradients */}
                    <div 
                      className="scanning-line" 
                      style={{
                        background: dragOffset.x > 30 
                          ? "linear-gradient(90deg, transparent, #10b981, transparent)" 
                          : dragOffset.x < -30 
                          ? "linear-gradient(90deg, transparent, #dc2626, transparent)" 
                          : "linear-gradient(90deg, transparent, #eab308, transparent)",
                        boxShadow: dragOffset.x > 30 
                          ? "0 0 12px #10b981" 
                          : dragOffset.x < -30 
                          ? "0 0 12px #dc2626" 
                          : "0 0 12px #eab308"
                      }}
                    ></div>

                    <div className="absolute top-0 right-0 left-0 h-1 bg-red-600 z-20"></div>

                    {/* Drag overlays */}
                    {dragOffset.x > 50 && (
                      <div className="absolute inset-0 bg-white/90 flex items-center justify-center text-emerald-600 font-black text-base border-2 border-emerald-500 rounded-2xl transition-all pointer-events-none uppercase tracking-widest z-30">
                        Approve & Unlock
                      </div>
                    )}
                    {dragOffset.x < -50 && (
                      <div className="absolute inset-0 bg-white/90 flex items-center justify-center text-red-600 font-black text-base border-2 border-red-500 rounded-2xl transition-all pointer-events-none uppercase tracking-widest z-30">
                        Reject Profile
                      </div>
                    )}

                    {/* Metadata Header */}
                    <div className="flex items-center gap-4 mt-2">
                      <img
                        src={currentCard.avatar}
                        alt={currentCard.name}
                        className="w-12 h-12 rounded-full object-cover border border-zinc-200 pointer-events-none"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[var(--text-primary)] text-base truncate">
                          {currentCard.name}
                        </h4>
                        <p className="text-xs text-zinc-500 truncate font-semibold">
                          {currentCard.education}
                        </p>
                      </div>
                      
                      <div className="text-right">
                        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${
                          currentCard.matchingScore >= 67
                            ? "bg-emerald-50 border-emerald-300 text-emerald-600"
                            : "bg-yellow-50 border-yellow-300 text-yellow-705"
                        }`}>
                          {currentCard.matchingScore}% Match
                        </span>
                      </div>
                    </div>

                    {/* Snapshots */}
                    <div className="flex flex-col gap-3.5 bg-[var(--bg-card-sub)] border border-zinc-200 rounded-xl p-4 text-xs font-semibold text-zinc-500">
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] uppercase tracking-wider text-zinc-550 font-bold">Contact Email</span>
                        <span className="text-[var(--text-primary)] font-bold truncate">{currentCard.email}</span>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-zinc-550 font-bold">Skills Registered</span>
                        <div className="flex flex-wrap gap-1">
                          {currentCard.skills.map((skill) => (
                            <span
                              key={skill}
                              className="bg-white border border-zinc-200 text-[var(--text-primary)] text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-1">
                        <span className="text-[9px] uppercase tracking-wider text-zinc-550 font-bold">Education Telemetry</span>
                        <span className="text-[var(--text-primary)] font-bold">Universiti Malaya CS Curriculum Verified</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[9px] text-zinc-500 font-bold uppercase tracking-wider pt-2 border-t border-zinc-200">
                      <div className="hud-beacon"></div>
                      <span>Rejection fires automated Anti-Ghosting dispatch</span>
                    </div>
                  </div>

                  {/* Manual CTAs */}
                  <div className="flex justify-center gap-6 w-full mt-2">
                    <button
                      onClick={() => onRejectCandidate(currentCard.candidateId, currentCard.jobId)}
                      className="w-14 h-14 bg-white hover:bg-red-50 border border-zinc-200 hover:border-red-500 text-zinc-500 hover:text-red-600 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                      title="Reject candidate (Swipe Left)"
                    >
                      <X className="w-6 h-6 text-red-600" />
                    </button>

                    <button
                      onClick={() => onShortlistCandidate(currentCard.candidateId, currentCard.jobId)}
                      className="w-14 h-14 bg-white hover:bg-emerald-50 border border-zinc-200 hover:border-emerald-500 text-zinc-500 hover:text-emerald-605 rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                      title="Shortlist candidate (Swipe Right)"
                    >
                      <Check className="w-6 h-6 text-emerald-600" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 holographic-card border-red-600/10 w-full max-w-sm text-zinc-500 text-xs font-semibold">
                  All applicants have been screened. No pending profiles in the queue!
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Applicants Grid */}
          {activeTab === "applicants" && (
            <div className="flex flex-col gap-4 animate-slide-in">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                Applicants Grid
              </h3>
              
              <div className="holographic-card border-red-600/10 overflow-hidden shadow">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[var(--bg-card-sub)] text-zinc-500 font-bold uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-850">
                        <th className="p-4">Candidate Name</th>
                        <th className="p-4">Position</th>
                        <th className="p-4">Match Score</th>
                        <th className="p-4">Applied Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-850">
                      {allApplicants.length > 0 ? (
                        allApplicants.map((app, idx) => (
                          <tr key={idx} className="hover:bg-red-500/5 transition-colors text-[var(--text-secondary)]">
                            <td className="p-4 flex items-center gap-2.5">
                              <img
                                src={app.avatar}
                                alt={app.name}
                                className="w-6 h-6 rounded-full object-cover border border-zinc-200"
                              />
                              <span className="font-bold text-[var(--text-primary)]">{app.name}</span>
                            </td>
                            <td className="p-4 font-semibold">
                              {app.jobId === "job-1" ? "Junior Data Engineer" : "React Frontend Developer"}
                            </td>
                            <td className="p-4 font-bold text-red-600">
                              {app.matchingScore}% Match
                            </td>
                            <td className="p-4 font-medium text-zinc-550">{app.appliedDate}</td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${
                                app.status === "Rejected"
                                  ? "bg-red-50 border-red-200 text-red-600"
                                  : app.status === "Shortlisted"
                                  ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                  : "bg-zinc-100 border border-zinc-200 text-zinc-500"
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              {app.status === "Applied" ? (
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => onRejectCandidate(app.candidateId, app.jobId)}
                                    className="p-1 bg-[var(--bg-card-sub)] hover:bg-red-50 border border-zinc-200 text-zinc-500 hover:text-red-600 rounded transition-colors cursor-pointer"
                                    title="Reject"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => onShortlistCandidate(app.candidateId, app.jobId)}
                                    className="p-1 bg-[var(--bg-card-sub)] hover:bg-emerald-50 border border-zinc-200 text-zinc-500 hover:text-emerald-600 rounded transition-colors cursor-pointer"
                                    title="Shortlist"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setSelectedShortlistCandidate(app)}
                                  className="text-[10px] text-red-500 hover:text-red-400 font-bold flex items-center justify-end gap-1 cursor-pointer uppercase tracking-wider"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  View Resume
                                </button>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center p-8 text-zinc-500 font-semibold italic">
                            No applications submitted yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Publish New Position */}
          {activeTab === "publish" && (
            <div className="holographic-card border-red-600/10 p-6 flex flex-col gap-6 animate-slide-in">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
                Publish a New Job Opportunity
              </h3>
              
              <form onSubmit={handlePublishJobSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-550">Position Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Junior Data Scientist"
                      value={newJobTitle}
                      onChange={(e) => setNewJobTitle(e.target.value)}
                      className="bg-white border border-zinc-200 focus:border-red-650 rounded-lg px-4 py-2 text-xs text-[var(--text-primary)] focus:outline-none"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-550">Salary Package</label>
                    <input
                      type="text"
                      placeholder="e.g. RM 5,000 - RM 6,000 / month"
                      value={newJobSalary}
                      onChange={(e) => setNewJobSalary(e.target.value)}
                      className="bg-white border border-zinc-200 focus:border-red-650 rounded-lg px-4 py-2 text-xs text-[var(--text-primary)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-555">Job Description</label>
                  <textarea
                    rows="4"
                    placeholder="Provide overview of duties, qualifications, and role specifics..."
                    value={newJobDescription}
                    onChange={(e) => setNewJobDescription(e.target.value)}
                    className="bg-white border border-zinc-200 focus:border-red-650 rounded-lg px-4 py-2 text-xs text-[var(--text-primary)] focus:outline-none resize-none"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-555">Required Skills</label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {newJobSkills.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[var(--bg-card-sub)] border border-red-600/10 text-[var(--text-primary)] text-xs pl-2.5 pr-1 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkillTag(tag)}
                          className="text-zinc-500 hover:text-red-500 transition-colors p-0.5 rounded cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type required skill tag..."
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      className="flex-1 bg-white border border-zinc-200 focus:border-red-655 rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddSkillTag}
                      className="px-4 bg-zinc-800 hover:bg-zinc-900 text-white border border-zinc-700 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Add Tag
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-600 hover:bg-red-505 text-white font-bold rounded-lg text-xs transition-all mt-4 cursor-pointer shadow shadow-red-600/10"
                >
                  Publish Posting
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Shortlisted Repository */}
      <div className="lg:col-span-4 holographic-card border-red-600/10 p-5 flex flex-col gap-5 select-none">
        <h3 className="text-xs uppercase tracking-wider text-zinc-400 font-bold flex items-center gap-1.5">
          <UserCheck className="w-4 h-4 text-emerald-500" />
          Shortlisted Candidates ({shortlistedCandidates.length})
        </h3>
        
        <div className="flex flex-col gap-3">
          {shortlistedCandidates.length > 0 ? (
            shortlistedCandidates.map((c, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedShortlistCandidate(c)}
                className="bg-[var(--bg-card-sub)] border border-zinc-200 hover:border-red-500/30 rounded-xl p-4 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={c.avatar}
                    alt={c.name}
                    className="w-8 h-8 rounded-full object-cover border border-zinc-200"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[var(--text-primary)] text-xs truncate group-hover:text-red-500 transition-colors">{c.name}</p>
                    <p className="text-[10px] text-zinc-550 font-medium truncate">{c.education.split(", ")[0]}</p>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-zinc-200 text-[10px] font-bold text-zinc-500 flex justify-between items-center">
                  <span>View Verified Profile</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 border border-red-600/10 border-dashed rounded-xl text-zinc-650 text-[10px] font-bold tracking-widest uppercase">
              No profiles unlocked yet.
            </div>
          )}
        </div>
      </div>

      {/* Shortlisted Candidate Resume Viewer Modal */}
      {selectedShortlistCandidate && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-6 animate-slide-in">
          <div className="w-full max-w-2xl bg-[var(--bg-card)] text-[var(--text-primary)] rounded-2xl shadow-2xl overflow-hidden relative border border-red-650/20 backdrop-blur-md">
            {/* Close Button */}
            <button
              onClick={() => setSelectedShortlistCandidate(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 p-1 bg-zinc-100 hover:bg-zinc-250 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 flex flex-col gap-6">
              {/* Header Visual */}
              <div className="flex items-center gap-2 border-b border-zinc-200 pb-4">
                <FileText className="w-5 h-5 text-red-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Verified Candidate Credentials
                </span>
                <span className="ml-auto text-[9px] font-black uppercase tracking-widest text-red-600 border border-red-200/50 px-2 py-0.5 rounded bg-red-50">
                  Shortlisted & Unlocked
                </span>
              </div>

              {/* Bio Grid */}
              <div className="flex items-center gap-4">
                <img
                  src={selectedShortlistCandidate.avatar}
                  alt={selectedShortlistCandidate.name}
                  className="w-16 h-16 rounded-full object-cover border border-zinc-200"
                />
                <div>
                  <h2 className="text-xl font-black tracking-tight text-[var(--text-primary)]">
                    {selectedShortlistCandidate.name}
                  </h2>
                  <p className="text-xs text-zinc-500 font-semibold mt-0.5">
                    {selectedShortlistCandidate.email} &bull; UM Partner Verified
                  </p>
                </div>
              </div>

              {/* Education */}
              <div className="flex flex-col gap-1">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-450">Education</h4>
                <p className="text-xs font-bold text-[var(--text-primary)]">{selectedShortlistCandidate.education}</p>
                <p className="text-[9px] text-zinc-500 font-semibold">Graduation: 2026</p>
              </div>

              {/* Experience */}
              <div className="flex flex-col gap-2">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-455">Work Experience</h4>
                {selectedShortlistCandidate.experience && selectedShortlistCandidate.experience.length > 0 ? (
                  selectedShortlistCandidate.experience.map((exp, idx) => (
                    <div key={idx} className="flex flex-col">
                      <p className="text-xs font-bold text-[var(--text-primary)]">{exp.role}</p>
                      <p className="text-[10px] text-zinc-550 font-semibold">{exp.company} &bull; {exp.duration}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-450 italic font-semibold">
                    Fresh graduate. Active academic project credentials.
                  </p>
                )}
              </div>

              {/* Verified Competencies */}
              <div className="flex flex-col gap-2">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-455">Verified Competencies</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedShortlistCandidate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-red-50 border border-red-200 text-red-650 text-[10px] font-bold px-2.5 py-1 rounded flex items-center gap-1 uppercase tracking-wider"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-red-600" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-4 pt-4 border-t border-zinc-200 flex justify-end gap-3 select-none">
                <a
                  href={`mailto:${selectedShortlistCandidate.email}`}
                  className="px-4 py-2 bg-red-600 hover:bg-red-550 text-white font-bold text-xs rounded-lg transition-colors text-center shadow shadow-red-600/10"
                >
                  Contact Candidate
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
