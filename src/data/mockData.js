// Mock Database for Career OS Stage 1 Interactive Prototype

export const INITIAL_JOBS = [
  {
    id: "job-1",
    title: "Junior Data Engineer",
    company: "TechCorp",
    location: "Kuala Lumpur, MY",
    salary: "RM 4,500 - RM 6,000 / month",
    type: "Full-Time",
    experience: "Entry Level (0-2 years)",
    description: "Join our core data platform team to build scalable data pipelines, maintain data warehouses, and support analytical workflows. You will work closely with senior engineers to transform raw telemetry into business-critical insights.",
    skillsRequired: ["Python", "SQL", "Apache Spark"],
    postedDate: "2 days ago",
  },
  {
    id: "job-2",
    title: "React Frontend Developer",
    company: "WebFlow Solutions",
    location: "Selangor, MY (Hybrid)",
    salary: "RM 5,000 - RM 7,000 / month",
    type: "Full-Time",
    experience: "Junior-Mid Level",
    description: "We are seeking a creative frontend developer to build highly interactive web applications. You will translate designs into clean React components using Tailwind CSS and integrate mock backend state logic.",
    skillsRequired: ["JavaScript", "React", "CSS"],
    postedDate: "3 days ago",
  },
  {
    id: "job-3",
    title: "AI Research Assistant",
    company: "Universiti Malaya",
    location: "Kuala Lumpur, MY",
    salary: "RM 3,500 - RM 4,500 / month",
    type: "Contract",
    experience: "Graduate",
    description: "Help build the next generation of LLM applications. This role focuses on fine-tuning models, evaluating datasets, and working on computational linguistic projects funded by the Ministry of Higher Education.",
    skillsRequired: ["Python", "PyTorch", "Machine Learning"],
    postedDate: "5 days ago",
  }
];

export const INITIAL_COURSES = [
  {
    id: "course-1",
    title: "SQL Analytics Bootcamp",
    provider: "Universiti Malaya (Academic Extension)",
    unlocksSkill: "SQL",
    duration: "4 weeks",
    rating: 4.8,
    cost: "Free (Sponsored by Career OS)",
    description: "Master advanced SQL querying, relational database design, and query optimization for high-performance analytical systems."
  },
  {
    id: "course-2",
    title: "Apache Spark & Big Data Essentials",
    provider: "TechCorp Academy",
    unlocksSkill: "Apache Spark",
    duration: "6 weeks",
    rating: 4.9,
    cost: "Free (Sponsored by Career OS)",
    description: "Learn distributed data processing with Apache Spark. Build ETL pipelines and handle large-scale streaming data sets."
  },
  {
    id: "course-3",
    title: "Modern React & Tailwind Masterclass",
    provider: "Vercel Learning Portal",
    unlocksSkill: "React",
    duration: "5 weeks",
    rating: 4.7,
    cost: "Free (Sponsored by Career OS)",
    description: "A deep dive into state management, custom React hooks, component lifecycle optimization, and utility-first styling."
  }
];

export const INITIAL_USERS = [
  {
    id: "candidate-1",
    email: "adil.yusuf@email.com",
    name: "Adil Yusuf",
    role: "candidate",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    skills: ["Python", "SQL"],
    education: "B.Sc. in Computer Science, Universiti Malaya",
    experience: [
      {
        role: "Data Analyst Intern",
        company: "Local Startup",
        duration: "3 months"
      }
    ],
    applications: [
      {
        jobId: "job-1",
        status: "Applied", // Applied, Reviewing, Shortlisted, Rejected
        matchingScore: 67, // Has Python & SQL (2/3)
        appliedDate: "1 day ago",
        rejectionReason: ""
      }
    ],
    coursesEnrolled: []
  },
  {
    id: "candidate-2",
    email: "sarah.chen@email.com",
    name: "Sarah Chen",
    role: "candidate",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
    skills: ["Python"], // Starts with only Python
    education: "B.Sc. in Software Engineering, Universiti Malaya",
    experience: [],
    applications: [],
    coursesEnrolled: []
  },
  {
    id: "employer-1",
    email: "marcus.lim@techcorp.com",
    name: "Marcus Lim",
    role: "employer",
    company: "TechCorp",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
    jobsPosted: ["job-1"]
  },
  {
    id: "university-1",
    email: "amina.um@um.edu.my",
    name: "Dr. Amina",
    role: "university",
    institution: "Universiti Malaya",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120",
    telemetry: {
      totalGraduates: 450,
      placementRates: {
        technical: 78, // High-level engineering
        nonTechnical: 22 // Low-level admin or unrelated
      },
      salaryTiers: [
        { label: "RM 3,000 - RM 4,000", percentage: 25 },
        { label: "RM 4,000 - RM 5,000", percentage: 55 },
        { label: "RM 5,000+", percentage: 20 }
      ],
      marketSkillDemand: [
        { skill: "Apache Spark", demandIncrease: 45 },
        { skill: "PyTorch", demandIncrease: 30 },
        { skill: "React", demandIncrease: 15 },
        { skill: "COBOL", demandIncrease: -20 }
      ],
      syllabusProposal: {
        id: "proposal-1",
        courseCode: "CS302",
        courseName: "Database Systems",
        currentSyllabus: "Oracle SQL, Relational Schema Normalization, ER Diagrams.",
        proposedSyllabus: "Integrate Apache Spark Analytics, NoSQL architectures, and distributed ETL pipeline design.",
        status: "Pending Alignment" // Pending Alignment, Aligned
      }
    }
  }
];
