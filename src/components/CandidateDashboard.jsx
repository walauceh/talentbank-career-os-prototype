import React, { useState } from "react";
import { User, Briefcase, GraduationCap, Award, CheckCircle, FileText, Plus, X, Eye, HelpCircle, BookOpen } from "lucide-react";

export default function CandidateDashboard({ currentUser, courses, onUpdateSkills, onCompleteCourse }) {
  const [activeSubTab, setActiveSubTab] = useState("applications");
  
  // States for Resume Builder
  const [education, setEducation] = useState(currentUser?.education || "");
  const [selectedProfileSkill, setSelectedProfileSkill] = useState("");
  const [showFeedbackId, setShowFeedbackId] = useState(null);

  // Unlocked skills from completed courses that are NOT yet in the profile resume
  const getUnlockedUnusedSkills = () => {
    if (!currentUser) return [];
    
    const completedCourseIds = currentUser.coursesEnrolled
      ?.filter((e) => e.status === "Completed")
      .map((e) => e.courseId) || [];
      
    const completedSkills = courses
      .filter((c) => completedCourseIds.includes(c.id))
      .map((c) => c.unlocksSkill);

    return completedSkills.filter((skill) => !currentUser.skills.includes(skill));
  };

  const unlockedSkills = getUnlockedUnusedSkills();

  const handleAddSkillFromPool = (skill) => {
    if (!currentUser.skills.includes(skill)) {
      const updatedSkills = [...currentUser.skills, skill];
      onUpdateSkills(updatedSkills);
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updatedSkills = currentUser.skills.filter((s) => s !== skillToRemove);
    onUpdateSkills(updatedSkills);
  };

  const handleAddCustomSkillSubmit = (e) => {
    e.preventDefault();
    if (selectedProfileSkill.trim() && !currentUser.skills.includes(selectedProfileSkill.trim())) {
      const updatedSkills = [...currentUser.skills, selectedProfileSkill.trim()];
      onUpdateSkills(updatedSkills);
      setSelectedProfileSkill("");
    }
  };

  const handleSaveProfile = () => {
    alert("Profile and Resume details updated successfully!");
  };

  const enrolledCourses = currentUser?.coursesEnrolled || [];
  
  return (
    <div className="flex flex-col gap-6">
      {/* Dashboard Subheader Navigation */}
      <div className="flex border-b border-zinc-200 pb-2 gap-4 select-none">
        <button
          onClick={() => setActiveSubTab("applications")}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
            activeSubTab === "applications"
              ? "border-red-655 text-red-600 font-black"
              : "border-transparent text-zinc-500 hover:text-zinc-700"
          }`}
        >
          Applications ({currentUser?.applications?.length || 0})
        </button>
        <button
          onClick={() => setActiveSubTab("resume")}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
            activeSubTab === "resume"
              ? "border-red-655 text-red-600 font-black"
              : "border-transparent text-zinc-500 hover:text-zinc-700"
          }`}
        >
          Resume & Profile Builder
        </button>
        <button
          onClick={() => setActiveSubTab("courses")}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
            activeSubTab === "courses"
              ? "border-red-655 text-red-600 font-black"
              : "border-transparent text-zinc-500 hover:text-zinc-700"
          }`}
        >
          My Courses ({enrolledCourses.length})
        </button>
      </div>

      {/* Main SubTab Content Area */}
      <div className="min-h-[400px]">
        {/* SubTab 1: Applications Tracker */}
        {activeSubTab === "applications" && (
          <div className="flex flex-col gap-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Active Application Pipelines
            </h3>
            
            {currentUser?.applications && currentUser.applications.length > 0 ? (
              <div className="flex flex-col gap-4">
                {currentUser.applications.map((app) => {
                  const isFeedbackOpen = showFeedbackId === app.jobId;
                  return (
                    <div
                      key={app.jobId}
                      className="holographic-card border-red-600/10 overflow-hidden"
                    >
                      <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex flex-col">
                          <h4 className="font-bold text-[var(--text-primary)] text-sm">
                            {app.jobId === "job-1" ? "Junior Data Engineer" : app.jobId === "job-2" ? "React Frontend Developer" : "AI Research Assistant"}
                          </h4>
                          <p className="text-xs text-zinc-500 mt-1 font-semibold">
                            {app.jobId === "job-1" ? "TechCorp" : app.jobId === "job-2" ? "WebFlow Solutions" : "Universiti Malaya"} &bull; Applied {app.appliedDate}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Matching Score</p>
                            <p className="text-xs font-bold text-red-600">{app.matchingScore}% Match</p>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded text-xs font-bold border uppercase tracking-wider ${
                              app.status === "Rejected"
                                ? "bg-red-50 border border-red-200 text-red-600"
                                : app.status === "Shortlisted"
                                ? "bg-emerald-50 border border-emerald-200 text-emerald-600"
                                : "bg-zinc-100 border border-zinc-200 text-zinc-500"
                            }`}>
                              {app.status}
                            </span>
                            
                            {app.status === "Rejected" && (
                              <button
                                onClick={() => setShowFeedbackId(isFeedbackOpen ? null : app.jobId)}
                                className="flex items-center gap-1 text-xs text-red-600 hover:text-red-500 font-bold cursor-pointer transition-colors"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                {isFeedbackOpen ? "Hide Feedback" : "Rejection Details"}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Anti-Ghosting Rejection Transparent Feedback */}
                      {app.status === "Rejected" && isFeedbackOpen && (
                        <div className="bg-[var(--bg-card-sub)] border-t border-zinc-200 p-5 text-xs text-[var(--text-secondary)] leading-relaxed font-semibold">
                          <div className="flex items-start gap-2 mb-3 select-none">
                            <Award className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                            <div>
                              <p className="font-bold text-[var(--text-primary)] uppercase tracking-wider text-[10px]">
                                Transparent Recruiter Feedback
                              </p>
                              <p className="text-[9px] text-zinc-500 mt-0.5">
                                Dispatched instantly via Career OS Anti-Ghosting Protocol
                              </p>
                            </div>
                          </div>
                          <p className="bg-zinc-50 border border-zinc-200 rounded p-3 text-[var(--text-secondary)] mb-3 font-semibold italic">
                            "Thank you for applying to TechCorp. During our round-one profile screening, we identified that your profile does not currently list all core technical competencies required for this role (specifically SQL & Apache Spark). We encourage you to upskill in SQL and re-apply in our future cohorts!"
                          </p>
                          <div className="flex items-center gap-2 text-red-600 font-bold">
                            <BookOpen className="w-4 h-4 shrink-0" />
                            <span>Recommended Gap Bridge: Complete the 'SQL Analytics Bootcamp' course to auto-sync this skill badge.</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 holographic-card border-red-600/10 text-zinc-500 text-xs font-semibold">
                You haven't applied to any jobs yet. Browse the Job Board to apply.
              </div>
            )}
          </div>
        )}

        {/* SubTab 2: Resume & Profile Builder */}
        {activeSubTab === "resume" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Editor */}
            <div className="lg:col-span-6 holographic-card border-red-600/10 p-6 flex flex-col gap-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                Profile & Resume Editor
              </h3>

              {/* Credentials Pool (Upskill Skill Badges ready to add to Resume) */}
              {unlockedSkills.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex flex-col gap-2 animate-pulse">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
                    <Award className="w-4 h-4 text-red-600" />
                    Unlocked Credentials Available
                  </div>
                  <p className="text-[10px] text-zinc-500 font-semibold leading-normal">
                    You have unlocked new skills from completed upskilling courses. Add them to your formal resume profile below to update your Job Matching scores:
                  </p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {unlockedSkills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => handleAddSkillFromPool(skill)}
                        className="flex items-center gap-1 bg-red-600 hover:bg-red-550 text-white font-bold text-xs px-2.5 py-1 rounded transition-all shadow cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add {skill} to Resume
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Education input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Education Details</label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full bg-white border border-zinc-200 focus:border-red-600 rounded-lg px-4 py-2 text-xs text-[var(--text-primary)] focus:outline-none"
                />
              </div>

              {/* Skills Editor */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Resume Skills</label>
                
                {/* Active Skills Badges */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {currentUser?.skills?.map((skill) => (
                    <span
                      key={skill}
                      className="flex items-center gap-1 bg-[var(--bg-card-sub)] border border-red-600/10 text-[var(--text-primary)] text-xs pl-2.5 pr-1 py-1 rounded font-bold uppercase tracking-wider"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-zinc-500 hover:text-red-500 p-0.5 rounded transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                {/* Add Custom Skill */}
                <form onSubmit={handleAddCustomSkillSubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type custom skill..."
                    value={selectedProfileSkill}
                    onChange={(e) => setSelectedProfileSkill(e.target.value)}
                    className="flex-1 bg-white border border-zinc-200 focus:border-red-600 rounded-lg px-3 py-2 text-xs text-[var(--text-primary)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 bg-zinc-800 hover:bg-zinc-900 border border-zinc-700 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    Add Skill
                  </button>
                </form>
              </div>

              <button
                onClick={handleSaveProfile}
                className="w-full py-2.5 bg-red-600 hover:bg-red-550 text-white font-bold rounded-lg text-xs transition-all mt-2 cursor-pointer shadow shadow-red-600/10"
              >
                Save Profile & Resume
              </button>
            </div>

            {/* Resume Live Preview (Editorial Red & White Design) */}
            <div className="lg:col-span-6 bg-white text-zinc-900 border border-red-600/20 rounded-xl p-8 flex flex-col gap-6 shadow shadow-red-600/5 select-none">
              {/* Card Title visual */}
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-red-600" />
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Live Resume Preview
                  </span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-red-600 border border-red-200 px-2 py-0.5 rounded bg-red-50">
                  Verified Grade
                </span>
              </div>

              {/* Metadata */}
              <div className="flex flex-col">
                <h2 className="text-xl font-black tracking-tight text-zinc-950 leading-none">
                  {currentUser?.name}
                </h2>
                <p className="text-xs text-zinc-500 mt-1 font-semibold">
                  {currentUser?.email} &bull; Software Engineer Graduate
                </p>
              </div>

              {/* Education section */}
              <div className="flex flex-col gap-1">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Education</h4>
                <div className="text-xs font-bold text-zinc-800 leading-tight">
                  {education || "Universiti Malaya"}
                </div>
                <div className="text-[9px] text-zinc-500 font-semibold">Graduation Year: 2026</div>
              </div>

              {/* Work history */}
              <div className="flex flex-col gap-2">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Experience</h4>
                {currentUser?.experience && currentUser.experience.length > 0 ? (
                  currentUser.experience.map((exp, i) => (
                    <div key={i} className="flex flex-col">
                      <div className="text-xs font-bold text-zinc-800">{exp.role}</div>
                      <div className="text-[10px] text-zinc-500 font-semibold">{exp.company} &bull; {exp.duration}</div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-400 font-semibold italic">
                    Fresh graduate. Active academic credentials.
                  </p>
                )}
              </div>

              {/* Skills listed */}
              <div className="flex flex-col gap-2">
                <h4 className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">Core Competencies</h4>
                <div className="flex flex-wrap gap-1">
                  {currentUser?.skills?.map((s) => (
                    <span
                      key={s}
                      className="bg-red-50 border border-red-200 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-red-600" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SubTab 3: Course Progress */}
        {activeSubTab === "courses" && (
          <div className="flex flex-col gap-4 animate-slide-in">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Enrolled Courses & Academic Programs
            </h3>

            {enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {enrolledCourses.map((enrollment) => {
                  const course = courses.find((c) => c.id === enrollment.courseId);
                  if (!course) return null;

                  const isCompleted = enrollment.status === "Completed";

                  return (
                    <div
                      key={course.id}
                      className="holographic-card border-red-600/10 p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <h4 className="font-bold text-[var(--text-primary)] text-xs leading-snug">
                            {course.title}
                          </h4>
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            isCompleted
                              ? "bg-emerald-50 border border-emerald-200 text-emerald-600"
                              : "bg-red-55 border border-red-200 text-red-600 animate-pulse"
                          }`}>
                            {enrollment.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-500 font-semibold">
                          {course.provider} &bull; {course.duration}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] mt-3 font-semibold">
                          {course.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-200 pt-4 text-xs font-semibold select-none">
                        <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                          Credentials Unlocks: <span className="text-red-600 font-black">{course.unlocksSkill}</span>
                        </span>
                        
                        {!isCompleted && (
                          <button
                            onClick={() => onCompleteCourse(course.id)}
                            className="bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] px-3 py-1.5 rounded transition-all cursor-pointer shadow shadow-red-600/10"
                          >
                            Complete Course
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 holographic-card border-red-600/10 text-zinc-500 text-xs font-semibold">
                You have not enrolled in any upskilling courses. Browse the Course Catalog to find recommended courses.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
