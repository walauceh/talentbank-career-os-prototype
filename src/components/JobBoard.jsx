import React, { useState } from "react";
import { Search, MapPin, DollarSign, Briefcase, Sparkles, CheckCircle2, AlertTriangle, BookOpen } from "lucide-react";

export default function JobBoard({ jobs, courses, currentUser, onEnroll, onApply }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobId, setSelectedJobId] = useState(jobs[0]?.id || "");

  // Filter jobs based on search query
  const filteredJobs = jobs.filter((job) => {
    const query = searchQuery.toLowerCase().trim();
    return (
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.skillsRequired.some((s) => s.toLowerCase().includes(query)) ||
      job.location.toLowerCase().includes(query)
    );
  });

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];

  // Calculate matching stats for the selected job
  const getMatchingStats = (job) => {
    if (!currentUser || currentUser.role !== "candidate") {
      return { score: 0, matching: [], missing: [] };
    }
    const candidateSkills = currentUser.skills || [];
    const requiredSkills = job.skillsRequired || [];
    
    const matching = requiredSkills.filter((s) => candidateSkills.includes(s));
    const missing = requiredSkills.filter((s) => !candidateSkills.includes(s));
    
    const score = requiredSkills.length > 0 
      ? Math.round((matching.length / requiredSkills.length) * 100) 
      : 0;

    return { score, matching, missing };
  };

  const { score, matching, missing } = getMatchingStats(selectedJob);

  // Check if candidate is already enrolled in a course that unlocks a specific skill
  const getEnrolledCourseStatus = (skillName) => {
    if (!currentUser) return null;
    const course = courses.find((c) => c.unlocksSkill === skillName);
    if (!course) return null;

    const enrollment = currentUser.coursesEnrolled?.find((e) => e.courseId === course.id);
    if (enrollment) {
      return { ...course, status: enrollment.status }; // "In Progress" or "Completed"
    }
    return { ...course, status: "Not Enrolled" };
  };

  const hasApplied = currentUser && currentUser.applications?.some(
    (app) => app.jobId === selectedJob?.id
  );

  const applicationStatus = currentUser && currentUser.applications?.find(
    (app) => app.jobId === selectedJob?.id
  )?.status;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Job Search & Listings */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Search Panel */}
        <div className="holographic-card border-red-600/10 p-4 flex items-center gap-3">
          <Search className="w-5 h-5 text-zinc-500 shrink-0" />
          <input
            type="text"
            placeholder="Search jobs, companies, or skills (e.g. Python)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none focus:outline-none text-sm text-[var(--text-primary)] font-semibold"
          />
        </div>

        {/* Listings Stack */}
        <div className="flex flex-col gap-3 max-h-[580px] overflow-y-auto pr-1">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => {
              const isActive = job.id === selectedJob?.id;
              const jobStats = getMatchingStats(job);
              return (
                <button
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`w-full text-left p-5 holographic-card transition-all cursor-pointer ${
                    isActive
                      ? "border-red-650 bg-red-50/70"
                      : "border-red-600/10 hover:border-red-500/30"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-[var(--text-primary)] text-sm tracking-tight leading-tight">
                        {job.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5 font-bold uppercase tracking-wider">{job.company}</p>
                    </div>
                    {currentUser && currentUser.role === "candidate" && (
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded border uppercase tracking-wider ${
                        jobStats.score >= 70
                          ? "bg-emerald-50 border-emerald-250 text-emerald-600"
                          : jobStats.score >= 40
                          ? "bg-yellow-50 border-yellow-250 text-yellow-700"
                          : "bg-red-50 border-red-250 text-red-600"
                      }`}>
                        {jobStats.score}% Match
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500 mb-3.5 font-semibold">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      {job.salary.split(" /")[0]}
                    </span>
                  </div>

                  {/* Required Skills tags */}
                  <div className="flex flex-wrap gap-1">
                    {job.skillsRequired.map((skill) => {
                      const hasSkill = currentUser?.skills?.includes(skill);
                      return (
                        <span
                          key={skill}
                          className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider border ${
                            currentUser && currentUser.role === "candidate"
                              ? hasSkill
                                ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                : "bg-red-50/50 border border-red-100 text-red-500/70"
                              : "bg-red-50 border border-red-200 text-red-600"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="text-center py-12 holographic-card border-red-600/10 text-zinc-500 text-xs font-semibold">
              No job postings matched your query.
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Job Detail Pane */}
      <div className="lg:col-span-7">
        {selectedJob ? (
          <div className="holographic-card border-red-600/15 p-6 flex flex-col gap-6">
            {/* Header Details */}
            <div className="flex justify-between items-start gap-4 pb-6 border-b border-zinc-200">
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-red-605 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded">
                  {selectedJob.type}
                </span>
                <h2 className="text-lg font-black text-[var(--text-primary)] tracking-tight mt-3">
                  {selectedJob.title}
                </h2>
                <p className="text-sm font-bold text-zinc-500 mt-1">
                  {selectedJob.company} &bull; <span className="font-medium">{selectedJob.location}</span>
                </p>
              </div>

              {/* Application CTA */}
              <div className="text-right">
                {hasApplied ? (
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-4 py-2 text-xs font-bold rounded-lg border uppercase tracking-wider ${
                      applicationStatus === "Rejected"
                        ? "bg-red-50 border-red-200 text-red-605"
                        : applicationStatus === "Shortlisted"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600 animate-pulse"
                        : "bg-zinc-100 border border-zinc-200 text-zinc-500"
                    }`}>
                      Application {applicationStatus}
                    </span>
                    <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                      Anti-Ghosting active
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => onApply(selectedJob.id)}
                    className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow shadow-red-600/10"
                  >
                    Apply for Position
                  </button>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                Job Overview
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-semibold">
                {selectedJob.description}
              </p>
            </div>

            {/* Job Metadata details */}
            <div className="grid grid-cols-2 gap-4 bg-[var(--bg-card-sub)] border border-zinc-200 rounded-xl p-4 text-xs font-semibold text-zinc-500">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Compensation</span>
                <span className="text-[var(--text-primary)] font-bold">{selectedJob.salary}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Experience Level</span>
                <span className="text-[var(--text-primary)] font-bold">{selectedJob.experience}</span>
              </div>
            </div>

            {/* Dynamic Skills Match Pane (Candidate Only) */}
            {currentUser && currentUser.role === "candidate" && (
              <div className="border-t border-zinc-200 pt-6 flex flex-col gap-4">
                <div className="flex justify-between items-center select-none">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5 font-bold">
                    <Sparkles className="w-4 h-4 text-red-505" />
                    Skills Gap Analysis
                  </h4>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                    score >= 70
                      ? "bg-emerald-50 border border-emerald-250 text-emerald-600"
                      : score >= 40
                      ? "bg-yellow-50 border border-yellow-250 text-yellow-700"
                      : "bg-red-50 border border-red-250 text-red-600"
                  }`}>
                    AI Matching Score: {score}%
                  </span>
                </div>

                {/* Match Lists */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Matching skills */}
                  <div className="bg-[var(--bg-card-sub)] border border-zinc-200 rounded-xl p-4 flex flex-col gap-2">
                    <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Matching Skills ({matching.length})
                    </span>
                    {matching.length > 0 ? (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {matching.map((s) => (
                          <span
                            key={s}
                            className="bg-emerald-50 border border-emerald-200 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-zinc-500 font-semibold mt-1">
                        No matching skills found.
                      </p>
                    )}
                  </div>

                  {/* Missing Skills Gap */}
                  <div className="bg-[var(--bg-card-sub)] border border-zinc-205 rounded-xl p-4 flex flex-col gap-2">
                    <span className="text-[9px] text-yellow-600 font-bold uppercase tracking-wider flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Missing Skills Gaps ({missing.length})
                    </span>
                    {missing.length > 0 ? (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {missing.map((s) => (
                          <span
                            key={s}
                            className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-emerald-600 font-bold mt-1">
                        100% Skills Alignment!
                      </p>
                    )}
                  </div>
                </div>

                {/* Course Recommendations Bridge */}
                {missing.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex flex-col gap-4 mt-2">
                    <div>
                      <h5 className="text-[10px] font-bold text-red-600 uppercase tracking-widest flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-red-600" />
                        Career OS Recommendation Engine
                      </h5>
                      <p className="text-xs text-zinc-500 mt-1 font-semibold">
                        Bridge your skill gap to lift your matching score to 100%. Enroll in these academic extensions:
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      {missing.map((skill) => {
                        const courseInfo = getEnrolledCourseStatus(skill);
                        if (!courseInfo) return null;

                        return (
                          <div
                            key={courseInfo.id}
                            className="flex justify-between items-center bg-white border border-zinc-200 rounded-lg p-3"
                          >
                            <div>
                              <p className="text-xs font-bold text-[var(--text-primary)]">
                                {courseInfo.title}
                              </p>
                              <p className="text-[10px] text-zinc-500 mt-0.5 font-semibold">
                                Provider: {courseInfo.provider} &bull; Duration: {courseInfo.duration}
                              </p>
                            </div>
                            
                            {courseInfo.status === "Completed" ? (
                              <span className="text-[9px] bg-emerald-50 border border-emerald-200 text-emerald-600 font-black uppercase tracking-wider px-2.5 py-1 rounded">
                                Skill Acquired
                              </span>
                            ) : courseInfo.status === "In Progress" ? (
                              <span className="text-[9px] bg-red-50 border border-red-200 text-red-600 font-black uppercase tracking-wider px-2.5 py-1 rounded animate-pulse">
                                In Progress
                              </span>
                            ) : (
                              <button
                                onClick={() => onEnroll(courseInfo)}
                                className="text-[9px] bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-wider px-3 py-1.5 rounded transition-all cursor-pointer shadow shadow-red-600/10"
                              >
                                Enroll Course
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-20 holographic-card border-red-600/10 text-zinc-500 font-semibold">
            Select a job from the listing panel to view details.
          </div>
        )}
      </div>
    </div>
  );
}
