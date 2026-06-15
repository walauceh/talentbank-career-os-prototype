import React, { useState } from "react";
import { GraduationCap, Award, TrendingUp, Cpu, CheckCircle2, ChevronRight, EyeOff, Lock, ShieldAlert } from "lucide-react";

export default function UniversityDashboard({ telemetry, onAdoptProposal }) {
  const [selectedUniversity, setSelectedUniversity] = useState("um"); // "um", "apu", "aggregated"

  const isAligned = telemetry.syllabusProposal.status === "Aligned";

  // Skill alignment ranking dataset
  const rankingTable = [
    { rank: 1, university: "Universiti Malaya (UM)", alignmentScore: 84, topSkills: "Python, SQL, Apache Spark" },
    { rank: 2, university: "Asia Pacific University (APU)", alignmentScore: 76, topSkills: "JavaScript, React, CSS" },
    { rank: 3, university: "Universiti Kebangsaan Malaysia (UKM)", alignmentScore: 68, topSkills: "Python, SQL, Java" }
  ];

  // Localized comparative datasets for comparison purposes
  const dataStore = {
    um: {
      name: "Universiti Malaya (UM)",
      isOwn: true,
      totalGraduates: 450,
      placementRates: {
        technical: isAligned ? 85 : 78,
        nonTechnical: isAligned ? 15 : 22
      },
      salaryTiers: [
        { label: "RM 3,000 - RM 4,000", percentage: 25 },
        { label: "RM 4,000 - RM 5,000", percentage: 55 },
        { label: "RM 5,000+", percentage: 20 }
      ],
      proposal: {
        courseCode: "CS302",
        courseName: "Database Systems",
        currentSyllabus: "Oracle SQL, Relational Relational Normalization, ER Diagrams.",
        proposedSyllabus: "Integrate Apache Spark Analytics, NoSQL architectures, and distributed ETL pipeline design.",
        status: telemetry.syllabusProposal.status
      }
    },
    apu: {
      name: "Asia Pacific University (APU)",
      isOwn: false, // Dr. Amina is UM, so APU detailed stats must be locked/masked
      totalGraduates: 620,
      placementRates: {
        technical: 72,
        nonTechnical: 28
      },
      salaryTiers: [
        { label: "RM 3,000 - RM 4,000", percentage: 30 },
        { label: "RM 4,000 - RM 5,000", percentage: 50 },
        { label: "RM 5,000+", percentage: 20 }
      ],
      proposal: {
        courseCode: "AP301",
        courseName: "Enterprise Web Systems",
        currentSyllabus: "PHP Backend Dev, basic HTML styling.",
        proposedSyllabus: "React single page applications, Tailwind CSS utilities.",
        status: "Pending Alignment"
      }
    },
    aggregated: {
      name: "All Universities (Aggregated)",
      isOwn: false,
      totalGraduates: 1070,
      placementRates: {
        technical: 75,
        nonTechnical: 25
      },
      salaryTiers: [
        { label: "RM 3,000 - RM 4,000", percentage: 28 },
        { label: "RM 4,000 - RM 5,000", percentage: 52 },
        { label: "RM 5,000+", percentage: 20 }
      ],
      proposal: null
    }
  };

  const activeData = dataStore[selectedUniversity];

  return (
    <div className="flex flex-col gap-8">
      {/* Top Selector Panel */}
      <div className="holographic-card border-red-600/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-black uppercase tracking-wider text-[var(--text-primary)]">
            Curriculum Intelligence & Graduate Telemetry
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5 font-medium">
            Compare graduate readiness and skill gaps across target institutions
          </p>
        </div>
        
        {/* Dropdown Selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Institution:</span>
          <select
            value={selectedUniversity}
            onChange={(e) => setSelectedUniversity(e.target.value)}
            className="bg-white border border-zinc-200 text-[var(--text-primary)] text-xs rounded-lg px-3 py-2 font-bold focus:outline-none focus:border-red-600 cursor-pointer"
          >
            <option value="um">Universiti Malaya (UM) [My Profile]</option>
            <option value="apu">Asia Pacific University (APU)</option>
            <option value="aggregated">All Universities (Aggregated)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: graduate placement statistics */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Graduate Outcomes ({activeData.name})
            </h3>
            {!activeData.isOwn && selectedUniversity !== "aggregated" && (
              <span className="flex items-center gap-1 text-[9px] text-red-655 font-black uppercase tracking-widest bg-red-50 border border-red-200 px-2.5 py-0.5 rounded">
                <Lock className="w-3 h-3 text-red-600" />
                Comparative Analysis Mode
              </span>
            )}
          </div>

          {/* Statistics widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="holographic-card border-red-600/10 p-5 flex flex-col gap-1">
              <span className="text-[9px] text-zinc-550 font-bold uppercase tracking-widest">Graduates Tracked</span>
              <span className="text-2xl font-black text-[var(--text-primary)]">{activeData.totalGraduates}</span>
              <span className="text-[9px] text-zinc-500 mt-1 font-semibold uppercase tracking-wider">Telemetry Coverage</span>
            </div>

            {/* Technical Placement Rate (Sensitive Data) */}
            <div className="holographic-card border-red-600/10 p-5 flex flex-col gap-1 relative overflow-hidden">
              <span className="text-[9px] text-zinc-550 font-bold uppercase tracking-widest">Technical Placement</span>
              
              {activeData.isOwn || selectedUniversity === "aggregated" ? (
                <>
                  <span className="text-2xl font-black text-red-600">
                    {activeData.placementRates.technical}%
                  </span>
                  <span className="text-[9px] text-zinc-500 mt-1 font-semibold uppercase tracking-wider">
                    {selectedUniversity === "um" && isAligned ? "+7% Syllabus Yield" : "Tech Roles"}
                  </span>
                </>
              ) : (
                /* Masked/General for APU */
                <>
                  <span className="text-2xl font-black text-zinc-500 flex items-center gap-1.5 mt-0.5">
                    <Lock className="w-4 h-4 text-amber-500" />
                    High
                  </span>
                  <span className="text-[9px] text-zinc-500 mt-1 font-bold uppercase tracking-widest">
                    Details Restricted
                  </span>
                </>
              )}
            </div>

            {/* Non-technical placement (Sensitive Data) */}
            <div className="holographic-card border-red-600/10 p-5 flex flex-col gap-1 relative overflow-hidden">
              <span className="text-[9px] text-zinc-550 font-bold uppercase tracking-widest">Unrelated Positions</span>
              
              {activeData.isOwn || selectedUniversity === "aggregated" ? (
                <>
                  <span className="text-2xl font-black text-[var(--text-secondary)]">
                    {activeData.placementRates.nonTechnical}%
                  </span>
                  <span className="text-[9px] text-zinc-500 mt-1 font-semibold uppercase tracking-wider">
                    Support roles/admin
                  </span>
                </>
              ) : (
                /* Masked/General for APU */
                <>
                  <span className="text-2xl font-black text-zinc-500 flex items-center gap-1.5 mt-0.5">
                    <Lock className="w-4 h-4 text-amber-500" />
                    Low
                  </span>
                  <span className="text-[9px] text-zinc-500 mt-1 font-bold uppercase tracking-widest">
                    Details Restricted
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Salary distributions */}
          <div className="holographic-card border-red-600/10 p-5 flex flex-col gap-4 relative">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Salary Ranges Placement Distribution
            </h4>
            
            {activeData.isOwn || selectedUniversity === "aggregated" ? (
              <div className="flex flex-col gap-3">
                {activeData.salaryTiers.map((tier) => (
                  <div key={tier.label} className="flex flex-col gap-1.5 text-xs font-semibold">
                    <div className="flex justify-between text-[var(--text-secondary)]">
                      <span>{tier.label}</span>
                      <span className="text-[var(--text-primary)] font-bold">{tier.percentage}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-100 border border-zinc-200/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-600 transition-all duration-300"
                        style={{ width: `${tier.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Masked Salary Data for APU */
              <div className="py-6 flex flex-col items-center justify-center border border-yellow-200 border-dashed rounded-lg bg-yellow-50/50 text-center gap-2">
                <Lock className="w-5 h-5 text-amber-500" />
                <p className="text-xs font-bold text-[var(--text-primary)]">Detailed salary percentages masked</p>
                <p className="text-[10px] text-zinc-500 max-w-xs leading-normal font-semibold">
                  Dr. Amina's security keys are authorized for UM credentials only. Comparison percentages are restricted.
                </p>
              </div>
            )}
          </div>

          {/* Skills alignment ranking table (Universal comparative table) */}
          <div className="holographic-card border-red-600/10 p-5 flex flex-col gap-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Job Market Skill Alignment Standings
              </h4>
              <p className="text-[10px] text-zinc-500 font-semibold mt-0.5">
                Ranks how closely graduates' profiles align with skills wanted in live job listings
              </p>
            </div>

            <div className="overflow-x-auto border border-zinc-200 rounded-lg">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-50 text-zinc-555 font-bold uppercase tracking-wider border-b border-zinc-200">
                    <th className="p-3 text-center w-12">Rank</th>
                    <th className="p-3">University Name</th>
                    <th className="p-3">Average Skill Alignment</th>
                    <th className="p-3">Top Profile Attributes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {rankingTable.map((row) => (
                    <tr
                      key={row.rank}
                      className={`hover:bg-red-500/5 transition-colors text-[var(--text-secondary)] ${
                        row.university.includes("UM") ? "bg-red-50 text-red-600 font-bold" : ""
                      }`}
                    >
                      <td className="p-3 text-center font-bold text-[var(--text-primary)]">{row.rank}</td>
                      <td className="p-3 font-semibold">{row.university}</td>
                      <td className="p-3 font-bold text-red-650">
                        {row.alignmentScore}% Ready
                      </td>
                      <td className="p-3 font-medium text-zinc-500 italic">{row.topSkills}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: AI Curriculum updates recommendations (Read Only text cards, NO pending alignment tags) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-red-500" />
            Curriculum Intelligence Recommendations
          </h3>

          {selectedUniversity === "aggregated" ? (
            <div className="holographic-card border-red-600/10 p-6 text-center text-zinc-500 text-xs font-semibold flex flex-col items-center justify-center gap-2 py-16">
              <Cpu className="w-6 h-6 text-zinc-400" />
              <span>Recommendations are specific to institutions.</span>
              <span className="text-[10px] text-zinc-500 font-medium">Select a single university profile in the dropdown selector.</span>
            </div>
          ) : activeData.isOwn ? (
            /* UM Detailed curriculum Proposal Card - READ ONLY - NO PENDING ALIGNMENT TAG */
            <div className="holographic-card border-red-600/15 p-6 flex flex-col gap-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 left-0 h-1 bg-red-600"></div>

              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 border border-red-200 bg-red-50 text-red-600 rounded">
                  Syllabus Suggestion (CS302)
                </span>
                <h4 className="font-bold text-[var(--text-primary)] text-sm mt-3">
                  {activeData.proposal.courseCode}: {activeData.proposal.courseName}
                </h4>
              </div>

              <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
                Live market telemetry reports a shortage of distributed computing skillsets. We suggest expanding course blocks:
              </p>

              <div className="flex flex-col gap-3 text-xs font-semibold">
                <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-3">
                  <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Current Blocks</span>
                  <p className="text-[var(--text-secondary)] mt-1 font-medium">{activeData.proposal.currentSyllabus}</p>
                </div>

                <div className="bg-red-50 border border-red-250 rounded-lg p-3">
                  <span className="text-[9px] uppercase tracking-wider text-red-600 font-bold">Telemetry Additions</span>
                  <p className="text-[var(--text-primary)] mt-1 font-bold">{activeData.proposal.proposedSyllabus}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Locked proposal for APU */
            <div className="holographic-card border-red-600/10 p-6 flex flex-col items-center justify-center text-center gap-3 py-16">
              <EyeOff className="w-6 h-6 text-zinc-400" />
              <h4 className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
                Recommendations Restricted
              </h4>
              <p className="text-[10px] text-zinc-500 max-w-xs leading-normal font-semibold">
                Curriculum intelligence adjustments for Asia Pacific University are private. External viewing is unauthorized.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
