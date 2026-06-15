# Career OS — Next-Generation Talent Ecosystem
> **Stage 1 Interactive Prototype**  
> Developed for the **Talentbank Tech Hackathon 2026**

Career OS is an integrated, end-to-end talent intelligence ecosystem designed to bridge the structural gaps between higher education curricula, student career development, and corporate recruitment. The platform establishes a closed-loop data pipeline: candidates receive real-time skill-gap matching and automated upskilling recommendations; employers gain frictionless gesture-based screening with automated transparent feedback; and universities receive automated syllabus recommendations directly aligned with live industry hiring data.

---

## 🚀 Core Platform Capabilities

### 1. Unified Job Board & Real-Time Skills Analytics
- **Live Gaps Evaluation**: Candidate profiles are automatically matched against active job requirements to calculate matching score percentages.
- **Skills Gap Analysis**: Provides candidate applicants with granular visual metrics displaying matching competencies vs. critical skill gaps.

### 2. Auto-Upskilling Course Catalog
- **Path Suitability Engine**: Evaluates active listings to identify courses that bridge missing skill gaps.
- **Credentials Auto-Sync**: Enrolling in and completing sponsored courses automatically injects the verified skill badge into the candidate's resume, instantly updating match scores across active applications.

### 3. Frictionless Recruiter Swipe Screening
- **Gesture-Based Queues**: Tinder-style swipe cards allow recruiters to review applicants (Swipe Left to Reject, Swipe Right to Approve/Shortlist).
- **Anti-Ghosting Feedback**: Rejecting a candidate automatically dispatches a transparent feedback report explaining the missing skill criteria, helping applicants redirect their upskilling efforts.

### 4. Curriculum Intelligence Telemetry
- **Academic Gaps Tracking**: Aggregates placement rates and job market skills alignment standings.
- **Privacy Bounds**: Comparative outcomes are guarded by permission scopes—authorized university administrators can access their own telemetry and syllabus recommendations, while competitor analytics are masked behind secure padlocks.

---

## 🛠️ Quick Start & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm or yarn

### Installation
1. Navigate to the project directory:
   ```bash
   cd career-os-prototype
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Build production assets:
   ```bash
   npm run build
   ```

---

## 🗺️ Demo Walkthrough Guide

Use the collapsible **Pitch Control Deck** in the bottom-left corner of the prototype dashboard to switch roles and execute the following test scenarios:

### Test Case 1: Candidate Skills Gap Bridging & Auto-Upskilling
1. Fast-switch to **Sarah Chen (Candidate)**.
2. Open the **Job Board** and select the **Junior Data Engineer** position at TechCorp. The initial matching score should be seen as **33%** due to missing SQL and Apache Spark competencies.
3. Click the **Apply for Position** button. A success toast should be seen, and the job status should update to *Applied*.
4. Open the **Course Catalog**, select **SQL Analytics Bootcamp** (which is flagged as a *Critical Gap Bridge*), and click **Enroll**.
5. Go to **My Dashboard** -> **My Courses** tab and click **Complete Course**.
6. Return to the **Job Board** or view **My Dashboard** -> **Applications** tab: The matching score on her active application should now be seen automatically updated to **67%**, and the SQL skill should be seen added to her core competencies in the Live Resume Preview.

### Test Case 2: Recruiter Gesture Screening & Anti-Ghosting Protocol
1. Fast-switch to **Marcus Lim (Employer/Recruiter)**.
2. Go to **My Dashboard** -> **Swipe screening** tab.
3. Drag Adil Yusuf's card to the left to reject. An automated Anti-Ghosting notification toast should immediately trigger in the bottom-right corner, detailing the dispatch of the feedback report.
4. Drag Sarah Chen's card to the right to approve. She should now be seen added to the **Shortlisted Candidates** sidebar.
5. Click on **Sarah Chen** in the shortlisted sidebar to open her verified credentials modal overlay.

### Test Case 3: Curriculum Intelligence Telemetry & Security Bounds
1. Fast-switch to **Dr. Amina (University)**.
2. Select **Universiti Malaya** from the dropdown menu. The graduate placement outcomes, average skills alignment standings, and detailed curriculum recommendations for course CS302 should be fully visible.
3. Select **Asia Pacific University (APU)** from the dropdown. The graduate outcomes, placement statistics, and syllabus recommendations should be seen restricted behind padlock icons.
