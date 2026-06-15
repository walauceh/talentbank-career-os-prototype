import React, { useState } from "react";
import { INITIAL_USERS, INITIAL_JOBS, INITIAL_COURSES } from "./data/mockData";
import AuthPortal from "./components/AuthPortal";
import DashboardWrapper from "./components/DashboardWrapper";
import ToastSystem from "./components/ToastSystem";
import DebugFastSwitch from "./components/DebugFastSwitch";
import JobBoard from "./components/JobBoard";
import CandidateDashboard from "./components/CandidateDashboard";
import EmployerDashboard from "./components/EmployerDashboard";
import UniversityDashboard from "./components/UniversityDashboard";
import CourseBoard from "./components/CourseBoard";

export default function App() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [courses] = useState(INITIAL_COURSES);
  
  // Navigation & Session states
  const [currentUser, setCurrentUser] = useState(null); // null = Guest/Auth screen
  const [activeTab, setActiveTab] = useState("jobs"); // "jobs" or "dashboard"
  const [toasts, setToasts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Add notification helper
  const triggerToast = (message, type = "info") => {
    const newToast = {
      id: `toast-${Date.now()}-${Math.random()}`,
      message,
      type
    };
    setToasts((prev) => [...prev, newToast]);
  };

  // Auth operations
  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setActiveTab("jobs");
    triggerToast(user ? `Signed in as ${user.name}` : "Browsing as Anonymous Guest", "success");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    setActiveTab("jobs");
    triggerToast("Logged out successfully");
  };

  const handleRegister = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    setActiveTab("jobs");
    triggerToast(`Account created! Welcome, ${newUser.name}`, "success");
  };

  // Switch User (Fast Switch Pill)
  const handleSwitchUser = (user) => {
    if (user) {
      // Find latest state of user from our users array
      const latestUser = users.find((u) => u.id === user.id) || user;
      setCurrentUser(latestUser);
      setIsLoggedIn(true);
      setActiveTab("jobs");
      triggerToast(`Developer Fast-Switch: Active user set to ${user.name}`, "success");
    } else {
      setCurrentUser(null);
      setIsLoggedIn(true); // guest active
      setActiveTab("jobs");
      triggerToast("Developer Fast-Switch: Active user set to Guest", "success");
    }
  };

  // Update current candidate user in users state and current session context
  const updateCandidateState = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    if (currentUser && currentUser.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
  };

  // Upskilling - Enroll in Course
  const handleEnroll = (course) => {
    if (!currentUser || currentUser.role !== "candidate") return;

    const isAlreadyEnrolled = currentUser.coursesEnrolled?.some((c) => c.courseId === course.id);
    if (isAlreadyEnrolled) return;

    const updatedUser = {
      ...currentUser,
      coursesEnrolled: [
        ...(currentUser.coursesEnrolled || []),
        { courseId: course.id, status: "In Progress" }
      ]
    };

    updateCandidateState(updatedUser);
    triggerToast(`[Upskilling Center]: Enrolled in "${course.title}". Check your dashboard to begin!`, "info");
  };

  // Upskilling - Complete Course
  const handleCompleteCourse = (courseId) => {
    if (!currentUser || currentUser.role !== "candidate") return;

    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const updatedCourses = currentUser.coursesEnrolled.map((c) =>
      c.courseId === courseId ? { ...c, status: "Completed" } : c
    );

    // Auto-push the skill to profile resume list
    const updatedSkills = [...currentUser.skills];
    if (!updatedSkills.includes(course.unlocksSkill)) {
      updatedSkills.push(course.unlocksSkill);
    }

    // Recalculate match score for all active applications
    const updatedApplications = currentUser.applications?.map((app) => {
      const targetJob = jobs.find((j) => j.id === app.jobId);
      if (!targetJob) return app;

      const matchingSkills = targetJob.skillsRequired.filter((s) => updatedSkills.includes(s));
      const score = Math.round((matchingSkills.length / targetJob.skillsRequired.length) * 100);

      return {
        ...app,
        matchingScore: score
      };
    }) || [];

    const updatedUser = {
      ...currentUser,
      coursesEnrolled: updatedCourses,
      skills: updatedSkills,
      applications: updatedApplications
    };

    updateCandidateState(updatedUser);
    triggerToast(`[Credential Verified]: "${course.title}" completed! Skill "${course.unlocksSkill}" added to your profile.`, "success");
  };

  // Resume Builder - Add/Remove skills on Profile
  const handleUpdateSkills = (newSkills) => {
    if (!currentUser || currentUser.role !== "candidate") return;

    // Recalculate match score for all active applications based on new skills list
    const updatedApplications = currentUser.applications?.map((app) => {
      const targetJob = jobs.find((j) => j.id === app.jobId);
      if (!targetJob) return app;

      const matchingSkills = targetJob.skillsRequired.filter((s) => newSkills.includes(s));
      const score = Math.round((matchingSkills.length / targetJob.skillsRequired.length) * 100);

      return {
        ...app,
        matchingScore: score
      };
    }) || [];

    const updatedUser = {
      ...currentUser,
      skills: newSkills,
      applications: updatedApplications
    };

    updateCandidateState(updatedUser);
  };

  // Candidate - Apply for Job
  const handleApply = (jobId) => {
    if (!currentUser) {
      alert("You must login or register to apply for jobs!");
      setIsLoggedIn(false); // send back to Auth
      return;
    }
    if (currentUser.role !== "candidate") {
      alert("Only candidate profiles can apply for job postings!");
      return;
    }

    const isAlreadyApplied = currentUser.applications?.some((app) => app.jobId === jobId);
    if (isAlreadyApplied) return;

    const targetJob = jobs.find((j) => j.id === jobId);
    if (!targetJob) return;

    // Calculate match score
    const matchingSkills = targetJob.skillsRequired.filter((s) => currentUser.skills.includes(s));
    const score = Math.round((matchingSkills.length / targetJob.skillsRequired.length) * 100);

    const updatedUser = {
      ...currentUser,
      applications: [
        ...(currentUser.applications || []),
        {
          jobId,
          status: "Applied",
          matchingScore: score,
          appliedDate: "Just now",
          rejectionReason: ""
        }
      ]
    };

    updateCandidateState(updatedUser);
    triggerToast(`Successfully applied to ${targetJob.title} at ${targetJob.company}!`, "success");
  };

  // Recruiter screening - Reject Candidate (Swipe Left)
  const handleRejectCandidate = (candidateId, jobId) => {
    const candidateUser = users.find((u) => u.id === candidateId);
    if (!candidateUser) return;

    const updatedApplications = candidateUser.applications.map((app) =>
      app.jobId === jobId ? { ...app, status: "Rejected", rejectionReason: "SQL & Apache Spark requirements mismatch." } : app
    );

    const updatedCandidate = {
      ...candidateUser,
      applications: updatedApplications
    };

    // Update users array
    setUsers((prev) => prev.map((u) => (u.id === candidateId ? updatedCandidate : u)));
    
    // Update active session context if the candidate is current active reviewer state
    if (currentUser && currentUser.id === candidateId) {
      setCurrentUser(updatedCandidate);
    }

    // Trigger Anti-Ghosting Protocol Toast Alert
    triggerToast(`[Anti-Ghosting Protocol]: Instant rejection notification dispatched to ${candidateUser.email}.`, "antighosting");
  };

  // Recruiter screening - Accept/Shortlist Candidate (Swipe Right)
  const handleShortlistCandidate = (candidateId, jobId) => {
    const candidateUser = users.find((u) => u.id === candidateId);
    if (!candidateUser) return;

    const updatedApplications = candidateUser.applications.map((app) =>
      app.jobId === jobId ? { ...app, status: "Shortlisted" } : app
    );

    const updatedCandidate = {
      ...candidateUser,
      applications: updatedApplications
    };

    setUsers((prev) => prev.map((u) => (u.id === candidateId ? updatedCandidate : u)));
    
    if (currentUser && currentUser.id === candidateId) {
      setCurrentUser(updatedCandidate);
    }

    triggerToast(`[Screening Engine]: ${candidateUser.name} added to TechCorp Shortlist. Profile unlocked!`, "success");
  };

  // Recruiter - Post New Job
  const handlePublishJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  // University - Deploy Syllabus Update
  const handleAdoptProposal = () => {
    const universityAdmin = users.find((u) => u.role === "university");
    if (!universityAdmin) return;

    const updatedUniversity = {
      ...universityAdmin,
      telemetry: {
        ...universityAdmin.telemetry,
        syllabusProposal: {
          ...universityAdmin.telemetry.syllabusProposal,
          status: "Aligned"
        }
      }
    };

    setUsers((prev) => prev.map((u) => (u.role === "university" ? updatedUniversity : u)));
    
    if (currentUser && currentUser.role === "university") {
      setCurrentUser(updatedUniversity);
    }

    triggerToast(`[Curriculum Alignment Engine]: CS302 Database Systems syllabus updated to match live industry demand.`, "success");
  };

  // If reviewer has not completed authentication selection screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen relative overflow-hidden text-[#0f172a]">
        <div className="bg-cyber-grid"></div>
        <div className="bg-glow-orb-1"></div>
        <div className="bg-glow-orb-2"></div>
        <AuthPortal
          users={users}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
        <DebugFastSwitch
          currentUser={currentUser}
          users={users}
          onSwitchUser={handleSwitchUser}
        />
      </div>
    );
  }

  // Active user details from local state
  const sessionUser = currentUser ? users.find((u) => u.id === currentUser.id) : null;
  const universityAdminUser = users.find((u) => u.role === "university");

  return (
    <div className="min-h-screen relative overflow-hidden text-[#0f172a]">
      <div className="bg-cyber-grid"></div>
      <div className="bg-glow-orb-1"></div>
      <div className="bg-glow-orb-2"></div>
      <DashboardWrapper
        currentUser={sessionUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      >
        {activeTab === "jobs" ? (
          <JobBoard
            jobs={jobs}
            courses={courses}
            currentUser={sessionUser}
            onEnroll={handleEnroll}
            onApply={handleApply}
          />
        ) : activeTab === "courses" ? (
          <CourseBoard
            courses={courses}
            jobs={jobs}
            currentUser={sessionUser}
            onEnroll={handleEnroll}
          />
        ) : (
          sessionUser && (
            <div>
              {sessionUser.role === "candidate" && (
                <CandidateDashboard
                  currentUser={sessionUser}
                  courses={courses}
                  onUpdateSkills={handleUpdateSkills}
                  onCompleteCourse={handleCompleteCourse}
                />
              )}
              {sessionUser.role === "employer" && (
                <EmployerDashboard
                  currentUser={sessionUser}
                  users={users}
                  jobs={jobs}
                  onRejectCandidate={handleRejectCandidate}
                  onShortlistCandidate={handleShortlistCandidate}
                  onPublishJob={handlePublishJob}
                />
              )}
              {sessionUser.role === "university" && universityAdminUser && (
                <UniversityDashboard
                  telemetry={universityAdminUser.telemetry}
                  onAdoptProposal={handleAdoptProposal}
                />
              )}
            </div>
          )
        )}
      </DashboardWrapper>

      {/* Developer fast switch pill for Judges/Reviewers */}
      <DebugFastSwitch
        currentUser={sessionUser}
        users={users}
        onSwitchUser={handleSwitchUser}
      />

      {/* Unified notifications toasts */}
      <ToastSystem toasts={toasts} setToasts={setToasts} />
    </div>
  );
}
