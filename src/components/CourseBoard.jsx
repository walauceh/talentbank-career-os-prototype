import React, { useState } from "react";
import { Search, BookOpen, Star, Clock, Award, Shield, CheckCircle, Sparkles, AlertCircle } from "lucide-react";

export default function CourseBoard({ courses, jobs, currentUser, onEnroll }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || "");

  // Match skills to recommended job positions
  const getJobPositionsForSkill = (skill) => {
    switch (skill) {
      case "SQL":
        return ["Junior Data Engineer", "Data Analyst", "BI Developer", "Database Administrator"];
      case "Apache Spark":
        return ["Big Data Engineer", "Senior Data Platform Engineer", "ETL Architect"];
      case "React":
        return ["Frontend Developer", "React Engineer", "Fullstack Developer (Web)"];
      default:
        return ["Software Engineer", "Systems Analyst"];
    }
  };

  // Assess Career Suitability for logged-in candidates
  const getPathSuitability = (course) => {
    if (!currentUser || currentUser.role !== "candidate") {
      return {
        level: "General Information",
        description: "Log in as a candidate to check personalized path suitability.",
        color: "text-zinc-650 border-zinc-200 bg-[var(--bg-card-sub)]"
      };
    }

    const hasSkill = currentUser.skills?.includes(course.unlocksSkill);
    if (hasSkill) {
      return {
        level: "Already Acquired",
        description: "You already have this skill on your resume profile.",
        color: "text-emerald-600 border-emerald-250 bg-emerald-50"
      };
    }

    // Check if the skill is required by any job the user has applied to
    const appliedJobsRequiringSkill = currentUser.applications?.map((app) => jobs.find((j) => j.id === app.jobId))
      .filter((job) => job && job.skillsRequired?.includes(course.unlocksSkill)) || [];

    if (appliedJobsRequiringSkill.length > 0) {
      const titles = appliedJobsRequiringSkill.map((j) => j.title).join(", ");
      return {
        level: "Critical Gap Bridge",
        description: `Bridges a missing skill gap for your active application to: ${titles}.`,
        color: "text-red-600 border-red-250 bg-red-55/10"
      };
    }

    // Check if any job on the job board requires this skill
    const boardJobsRequiringSkill = jobs.filter((job) => job.skillsRequired?.includes(course.unlocksSkill));
    if (boardJobsRequiringSkill.length > 0) {
      const companies = Array.from(new Set(boardJobsRequiringSkill.map((j) => j.company))).join(", ");
      return {
        level: "High Career Fit",
        description: `Unlocks skills matching active listings on the Job Board by ${companies}.`,
        color: "text-blue-600 border-blue-200 bg-blue-50"
      };
    }

    return {
      level: "Elective Upskilling",
      description: "Expands your general software engineering capability.",
      color: "text-zinc-650 border-zinc-200 bg-[var(--bg-card-sub)]"
    };
  };

  // Filter courses based on query
  const filteredCourses = courses.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      c.title.toLowerCase().includes(q) ||
      c.provider.toLowerCase().includes(q) ||
      c.unlocksSkill.toLowerCase().includes(q)
    );
  });

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  const suitability = getPathSuitability(selectedCourse);

  const getEnrollmentStatus = (course) => {
    if (!currentUser) return "not_enrolled";
    const enrollment = currentUser.coursesEnrolled?.find((e) => e.courseId === course.id);
    return enrollment ? enrollment.status : "not_enrolled"; // "In Progress", "Completed", "not_enrolled"
  };

  const selectedCourseStatus = getEnrollmentStatus(selectedCourse);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Search & Course list */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Search */}
        <div className="holographic-card border-red-600/10 p-4 flex items-center gap-3">
          <Search className="w-5 h-5 text-zinc-500 shrink-0" />
          <input
            type="text"
            placeholder="Search courses or skills (e.g. SQL, React)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none focus:outline-none text-sm text-[var(--text-primary)] font-semibold"
          />
        </div>

        {/* Listings Stack */}
        <div className="flex flex-col gap-3 max-h-[580px] overflow-y-auto pr-1">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => {
              const isActive = course.id === selectedCourse.id;
              const status = getEnrollmentStatus(course);
              return (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`w-full text-left p-5 holographic-card transition-all cursor-pointer ${
                    isActive
                      ? "border-red-650 bg-red-50/70"
                      : "border-red-600/10 hover:border-red-500/30"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className="font-bold text-[var(--text-primary)] text-sm tracking-tight leading-tight">
                        {course.title}
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5 font-bold uppercase tracking-wider">{course.provider}</p>
                    </div>
                    {status !== "not_enrolled" && (
                      <span className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border ${
                        status === "Completed"
                          ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                          : "bg-red-50 border-red-200 text-red-600 animate-pulse"
                      }`}>
                        {status}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-zinc-550 mb-3 font-semibold">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {course.rating}
                    </span>
                  </div>

                  <span className="inline-block bg-red-55/15 border border-red-200 text-red-650 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                    Unlocks: {course.unlocksSkill}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="text-center py-12 holographic-card border-red-600/10 text-zinc-500 text-xs font-semibold">
              No courses found matching your query.
            </div>
          )}
        </div>
      </div>

      {/* Right: Course Detail Pane */}
      <div className="lg:col-span-7">
        {selectedCourse ? (
          <div className="holographic-card border-red-600/15 p-6 flex flex-col gap-6">
            {/* Header Details */}
            <div className="flex justify-between items-start gap-4 pb-6 border-b border-zinc-200">
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-red-650 bg-red-55/15 border border-red-200 px-2.5 py-0.5 rounded">
                  {selectedCourse.cost}
                </span>
                <h2 className="text-lg font-black text-[var(--text-primary)] tracking-tight mt-3">
                  {selectedCourse.title}
                </h2>
                <p className="text-sm font-bold text-zinc-500 mt-1">
                  {selectedCourse.provider}
                </p>
              </div>

              {/* Enrollment Trigger */}
              <div className="text-right">
                {selectedCourseStatus === "Completed" ? (
                  <span className="inline-block px-4 py-2 bg-emerald-50 border border-emerald-250 text-emerald-600 text-xs font-bold rounded-lg uppercase tracking-wider">
                    Skill Acquired
                  </span>
                ) : selectedCourseStatus === "In Progress" ? (
                  <span className="inline-block px-4 py-2 bg-red-50 border border-red-200 text-red-600 text-xs font-bold rounded-lg animate-pulse uppercase tracking-wider">
                    Enrolled
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      if (!currentUser) {
                        alert("You must log in to enroll in upskilling courses!");
                        return;
                      }
                      onEnroll(selectedCourse);
                    }}
                    className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow shadow-red-600/10"
                  >
                    Enroll in Course
                  </button>
                )}
              </div>
            </div>

            {/* Course Description */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                Course Syllabus Overview
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-semibold">
                {selectedCourse.description}
              </p>
            </div>

            {/* Recommended Positions/Levels */}
            <div className="flex flex-col gap-3">
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                Recommended For
              </h4>
              <div className="flex flex-wrap gap-2">
                {getJobPositionsForSkill(selectedCourse.unlocksSkill).map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1.5 bg-[var(--bg-card-sub)] border border-zinc-200 rounded-lg text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wide"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Path Suitability (AI recommendation engine) */}
            <div className={`border rounded-xl p-5 flex flex-col gap-2.5 ${suitability.color}`}>
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-4 h-4 shrink-0 text-red-505" />
                  Path Suitability Analysis
                </h4>
                <span className="text-[9px] uppercase font-black tracking-widest px-2 py-0.5 rounded bg-white/50 border border-current">
                  {suitability.level}
                </span>
              </div>
              <p className="text-xs font-bold leading-relaxed">
                {suitability.description}
              </p>
            </div>

            {/* Course Details Grid */}
            <div className="grid grid-cols-3 gap-4 bg-[var(--bg-card-sub)] border border-zinc-200 rounded-xl p-4 text-xs font-semibold text-zinc-500">
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wide">Duration</span>
                <span className="text-[var(--text-primary)] font-bold">{selectedCourse.duration}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wide">Rating</span>
                <span className="text-[var(--text-primary)] font-bold flex items-center gap-0.5">
                  {selectedCourse.rating} / 5.0
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wide">Credential</span>
                <span className="text-[var(--text-primary)] font-bold">Verified {selectedCourse.unlocksSkill} Skill</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 holographic-card border-red-600/10 text-zinc-500 font-semibold">
            Select a course from the directory to view details.
          </div>
        )}
      </div>
    </div>
  );
}
