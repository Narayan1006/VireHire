import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  FileSpreadsheet,
  GitPullRequest,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

interface RolePreset {
  id: string;
  label: string;
  candidateName: string;
  roleTitle: string;
  githubHandle: string;
  leetcodeHandle: string;
  score: string;
  confidence: string;
  matchLabel: string;
  externalPrs: string;
  commits: string;
  skillOverlap: string;
  leetcodeSolved: string;
  skills: string[];
  summary: string;
}

const ROLE_PRESETS: RolePreset[] = [
  {
    id: "backend",
    label: "Backend Python / FastAPI",
    candidateName: "Aarav Mehta",
    roleTitle: "Senior Backend Engineer",
    githubHandle: "aarav-m",
    leetcodeHandle: "aarav_lc",
    score: "0.86",
    confidence: "High Confidence",
    matchLabel: "Strong Match",
    externalPrs: "18",
    commits: "412",
    skillOverlap: "92%",
    leetcodeSolved: "164",
    skills: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    summary:
      "Merged 18 external pull requests across async Python services and logged 412 commits over the past year, with 92% skill match against the FastAPI + PostgreSQL job description.",
  },
  {
    id: "fullstack",
    label: "Full-Stack TypeScript",
    candidateName: "Maya Lin",
    roleTitle: "Full-Stack Product Engineer",
    githubHandle: "mayalin-dev",
    leetcodeHandle: "maya_codes",
    score: "0.82",
    confidence: "High Confidence",
    matchLabel: "Strong Match",
    externalPrs: "11",
    commits: "530",
    skillOverlap: "88%",
    leetcodeSolved: "118",
    skills: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    summary:
      "Consistent full-stack commit history (530 commits) with verified TypeScript and React open-source contributions and 88% skill overlap with the role.",
  },
  {
    id: "data",
    label: "Data & ML Systems",
    candidateName: "Devon Brooks",
    roleTitle: "ML Infrastructure Engineer",
    githubHandle: "dbrooks-ml",
    leetcodeHandle: "Unavailable",
    score: "0.78",
    confidence: "Medium Confidence",
    matchLabel: "Strong Match",
    externalPrs: "9",
    commits: "285",
    skillOverlap: "85%",
    leetcodeSolved: "Unknown",
    skills: ["Python", "ONNX", "pgvector", "PyTorch"],
    summary:
      "Strong GitHub repository impact in vector indexing and ONNX inference. LeetCode profile was not provided — treated as unknown with zero penalty to the final score.",
  },
];

const PIPELINE_MODES = [
  "Hybrid Search + Live Proof",
  "CSV Batch Screening",
  "GitHub + LeetCode Check",
];

const EditorialIllustration: React.FC = () => (
  <svg
    viewBox="0 0 480 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[490px] h-auto select-none"
    role="img"
    aria-label="Engineer reviewing verified candidate evidence at a desk"
  >
    {/* Subtle floor shadow */}
    <ellipse cx="250" cy="352" rx="175" ry="11" fill="#D5EAEE" />

    {/* Wall clock */}
    <circle cx="155" cy="76" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
    <path d="M155 62V76L165 82" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="155" cy="76" r="2.5" fill="#2B828E" />

    {/* Verification Checklist Board on wall */}
    <rect x="296" y="72" width="112" height="84" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
    <rect x="296" y="72" width="112" height="19" rx="6" fill="#3A9BA8" />
    <path d="M296 85H408" stroke="#1E293B" strokeWidth="2.2" />

    {/* Checklist rows */}
    <rect x="310" y="100" width="11" height="11" rx="2" fill="#D5EAEE" stroke="#2B828E" strokeWidth="1.6" />
    <path d="M312.5 105.5L315 108L319.5 103" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M329 105.5H390" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />

    <rect x="310" y="119" width="11" height="11" rx="2" fill="#D5EAEE" stroke="#2B828E" strokeWidth="1.6" />
    <path d="M312.5 124.5L315 127L319.5 122" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M329 124.5H378" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />

    <rect x="310" y="138" width="11" height="11" rx="2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
    <path d="M329 143.5H366" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />

    {/* Chair */}
    <rect x="200" y="238" width="54" height="16" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
    <path d="M227 254V330" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
    <path d="M206 346L227 330L248 346" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Legs */}
    <path d="M202 254L188 338" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
    <path d="M252 254L266 338" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />

    {/* Torso */}
    <path
      d="M196 184C196 168 208 158 227 158C246 158 258 168 258 184L262 238H192L196 184Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M216 159L227 171L238 159" stroke="#2B828E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

    {/* Head & Hair */}
    <circle cx="227" cy="130" r="20" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
    <path
      d="M207 128C207 114 216 106 228 106C240 106 248 114 247 126C243 120 236 117 227 117C218 117 211 121 207 128Z"
      fill="#1E293B"
    />
    <circle cx="221" cy="131" r="1.5" fill="#1E293B" />
    <circle cx="233" cy="131" r="1.5" fill="#1E293B" />
    <path d="M223 138C225 140 229 140 231 138" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />

    {/* Arms reaching to laptop */}
    <path d="M198 184L178 214L204 222" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M256 184L276 214L252 222" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

    {/* Desk */}
    <rect x="96" y="226" width="286" height="11" rx="3" fill="#1E293B" />
    <path d="M120 237L108 350" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M358 237L370 350" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />

    {/* Laptop */}
    <path d="M196 182H258L264 224H190L196 182Z" fill="#5FB4C0" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
    <rect x="219" y="198" width="16" height="10" rx="2" fill="#FFFFFF" />
    <path d="M180 224H274" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />

    {/* Stacked books on left of desk */}
    <rect x="118" y="214" width="44" height="12" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
    <rect x="122" y="202" width="38" height="12" rx="2" fill="#D5EAEE" stroke="#1E293B" strokeWidth="1.8" />
    <rect x="126" y="191" width="32" height="11" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />

    {/* Coffee mug on right of desk */}
    <rect x="316" y="206" width="18" height="20" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
    <path d="M334 211H339C341 211 342 213 342 215V217C342 219 341 221 339 221H334" stroke="#1E293B" strokeWidth="1.8" />

    {/* Potted plant on floor */}
    <path d="M402 316H436L430 350H408L402 316Z" fill="#1E293B" />
    <path d="M419 316C419 294 405 280 392 276C404 288 410 300 414 316" fill="#5FB4C0" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M419 316C419 290 419 272 419 262C425 278 424 298 420 316" fill="#3A9BA8" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M422 316C426 296 438 286 448 282C438 295 430 304 425 316" fill="#5FB4C0" stroke="#1E293B" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

export const LandingPage: React.FC = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [selectedRoleId, setSelectedRoleId] = useState<string>(ROLE_PRESETS[0].id);
  const [selectedMode, setSelectedMode] = useState<string>(PIPELINE_MODES[0]);

  const activePreset =
    ROLE_PRESETS.find((r) => r.id === selectedRoleId) ?? ROLE_PRESETS[0];

  const handleQuickAction = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("evidence");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(token ? "/jobs/new" : "/register");
    }
  };

  return (
    <div className="bg-white text-slate-900">
      {/* Split Editorial Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 pt-10 pb-22 lg:pt-14 lg:pb-28">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 lg:pr-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#cde6eb] bg-[#f4fafb] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#226e78] mb-6">
                <span className="h-2 w-2 rounded-full bg-[#3a9ba8]" />
                Evidence-Backed Engineering Hiring
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-slate-900 leading-[1.1]">
                Hire Engineers
                <br />
                With Verified Proof,
                <br />
                Not Guesswork
              </h1>

              <p className="mt-6 max-w-lg text-base sm:text-lg text-slate-700 leading-relaxed">
                Upload a candidate CSV and paste your job description. VeriHire
                matches resumes using hybrid search, checks public GitHub and
                LeetCode activity, and ranks every applicant with clear proof.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link to={token ? "/jobs" : "/register"}>
                  <Button
                    size="lg"
                    className="h-12 rounded-md bg-[#3a9ba8] px-8 text-base font-medium text-white shadow-xs hover:bg-[#2f8692] transition-colors cursor-pointer"
                  >
                    {token ? "Open Workspace" : "Get Started Free"}
                  </Button>
                </Link>

                <Link
                  to={token ? "/jobs/new" : "/login"}
                  className="inline-flex items-center gap-2 text-base font-medium text-slate-800 hover:text-[#2b828e] transition-colors px-2 py-2"
                >
                  <span>{token ? "Create New Job" : "Log in to account"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Tinted Illustration Column */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-center rounded-2xl bg-[#eaf5f7] px-6 py-12 sm:py-14">
                <EditorialIllustration />
              </div>
            </div>
          </div>

          {/* Floating Interactive Selector Bar bridging Hero & Stack Strip */}
          <div className="relative z-10 -mt-14 mx-auto max-w-4xl">
            <form
              onSubmit={handleQuickAction}
              className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.14)]"
            >
              <div className="sm:col-span-5 relative">
                <label htmlFor="role-preset" className="sr-only">
                  Sample Role Focus
                </label>
                <select
                  id="role-preset"
                  value={selectedRoleId}
                  onChange={(e) => setSelectedRoleId(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-[#f4fafb]/70 px-4 py-3 pr-10 text-sm sm:text-base font-medium text-slate-800 focus:border-[#3a9ba8] focus:bg-white focus:outline-none transition-colors cursor-pointer"
                >
                  {ROLE_PRESETS.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
              </div>

              <div className="sm:col-span-4 relative">
                <label htmlFor="pipeline-mode" className="sr-only">
                  Pipeline Mode
                </label>
                <select
                  id="pipeline-mode"
                  value={selectedMode}
                  onChange={(e) => setSelectedMode(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-[#f4fafb]/70 px-4 py-3 pr-10 text-sm sm:text-base font-medium text-slate-800 focus:border-[#3a9ba8] focus:bg-white focus:outline-none transition-colors cursor-pointer"
                >
                  {PIPELINE_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
              </div>

              <div className="sm:col-span-3">
                <Button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#3a9ba8] text-sm sm:text-base font-medium text-white hover:bg-[#2f8692] transition-colors cursor-pointer"
                >
                  Preview Rank
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Real Stack & Integration Strip */}
      <section className="border-b border-slate-200/80 bg-white pt-14 pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-center text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-600 mb-7">
            Built with Deterministic Search &amp; Live Developer Signals
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5 text-sm sm:text-base font-semibold text-slate-700">
            <span className="inline-flex items-center gap-2.5">
              <Database className="h-5 w-5 text-[#3a9ba8]" />
              PostgreSQL + pgvector
            </span>
            <span className="inline-flex items-center gap-2.5">
              <Terminal className="h-5 w-5 text-[#3a9ba8]" />
              FastEmbed BGE
            </span>
            <span className="inline-flex items-center gap-2.5">
              <GitPullRequest className="h-5 w-5 text-[#3a9ba8]" />
              GitHub GraphQL
            </span>
            <span className="inline-flex items-center gap-2.5">
              <Code2 className="h-5 w-5 text-[#3a9ba8]" />
              LeetCode Signals
            </span>
            <span className="inline-flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#3a9ba8]" />
              Groq Llama 3.3
            </span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              How it <span className="text-[#3a9ba8]">Works</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
              Three clear steps from a raw CSV spreadsheet of applicants to an
              evidence-backed shortlist you can trust.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between border-b-2 border-[#d5eaee] pb-3.5">
                <span className="text-sm font-bold tracking-wider text-[#2b828e]">
                  STEP 01
                </span>
                <FileSpreadsheet className="h-5 w-5 text-[#3a9ba8]" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Upload Your Candidate CSV
              </h3>
              <p className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                Upload up to 1,000 resumes per job posting. VeriHire embeds
                every profile locally on the server using{" "}
                <code className="rounded bg-[#eaf5f7] px-1.5 py-0.5 text-sm font-medium text-[#226e78]">
                  bge-small-en-v1.5
                </code>{" "}
                — no external embedding API costs.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between border-b-2 border-[#d5eaee] pb-3.5">
                <span className="text-sm font-bold tracking-wider text-[#2b828e]">
                  STEP 02
                </span>
                <GitPullRequest className="h-5 w-5 text-[#3a9ba8]" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Match &amp; Verify Profiles
              </h3>
              <p className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                Combines full-text keyword search with vector similarity to find
                the top candidates, then fetches real GitHub repositories, PRs,
                and LeetCode stats to verify their claims.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between border-b-2 border-[#d5eaee] pb-3.5">
                <span className="text-sm font-bold tracking-wider text-[#2b828e]">
                  STEP 03
                </span>
                <CheckCircle2 className="h-5 w-5 text-[#3a9ba8]" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                Review Transparent Rankings
              </h3>
              <p className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                Every candidate receives a deterministic score, confidence level,
                and a short AI-written summary grounded strictly in the verified
                evidence collected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Evidence Preview & No-Penalty Rule */}
      <section
        id="evidence"
        className="border-t border-[#d5eaee] bg-[#f4fafb] py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Explanation */}
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#2b828e]">
                Fair &amp; Explainable Scoring
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-snug">
                No black-box rankings. Missing profiles never hurt candidates.
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                If an applicant does not share a GitHub or LeetCode link—or if a
                public profile is unreachable—VeriHire marks that signal as{" "}
                <strong className="font-semibold text-slate-900">unknown</strong>{" "}
                instead of zero, shifting weight cleanly to verified skill
                overlap.
              </p>

              <ul className="space-y-3.5 pt-2 text-[15px] sm:text-base text-slate-800">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#3a9ba8] mt-0.5 shrink-0" />
                  <span>
                    Evidence weight is capped at <strong>0.40</strong> with a
                    calibrated <strong>0.75</strong> Strong Match threshold.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#3a9ba8] mt-0.5 shrink-0" />
                  <span>
                    Confidence badges reflect how many real-world signals were
                    verified.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#3a9ba8] mt-0.5 shrink-0" />
                  <span>
                    PostgreSQL Row-Level Security keeps every recruiter&apos;s
                    jobs and resumes strictly isolated.
                  </span>
                </li>
              </ul>
            </div>

            {/* Right Authentic Candidate Breakdown Preview */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#cde6eb] bg-white p-6 sm:p-7 shadow-sm">
                {/* Role Switcher Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 mb-5">
                  <div className="flex flex-wrap gap-2">
                    {ROLE_PRESETS.map((preset) => {
                      const active = preset.id === activePreset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setSelectedRoleId(preset.id)}
                          className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#eaf5f7] text-[#1f636c] border border-[#b9dfe6]"
                              : "text-slate-700 hover:text-slate-900 hover:bg-[#f4fafb] border border-transparent"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs font-medium text-slate-600">
                    {selectedMode}
                  </span>
                </div>

                {/* Candidate Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-slate-900">
                        {activePreset.candidateName}
                      </h3>
                      <span className="inline-flex items-center rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 text-xs sm:text-sm font-medium text-emerald-800">
                        {activePreset.matchLabel}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      {activePreset.roleTitle} &middot; github.com/
                      {activePreset.githubHandle}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-3xl font-bold tracking-tight text-slate-900">
                      {activePreset.score}
                    </div>
                    <div className="text-xs font-medium text-slate-600">
                      {activePreset.confidence}
                    </div>
                  </div>
                </div>

                {/* Verified Signals Grid */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                    <div className="text-xs font-medium text-slate-600">
                      External PRs
                    </div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">
                      {activePreset.externalPrs}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                    <div className="text-xs font-medium text-slate-600">
                      1y Commits
                    </div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">
                      {activePreset.commits}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                    <div className="text-xs font-medium text-slate-600">
                      Skill Overlap
                    </div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">
                      {activePreset.skillOverlap}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                    <div className="text-xs font-medium text-slate-600">
                      LeetCode
                    </div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">
                      {activePreset.leetcodeSolved}
                    </div>
                  </div>
                </div>

                {/* Skills + Grounded Summary */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {activePreset.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs sm:text-sm font-medium text-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 rounded-lg border border-[#b9dfe6] bg-[#eaf5f7]/70 p-4 text-sm text-slate-800 leading-relaxed">
                  <span className="font-semibold text-[#1f636c]">
                    Evidence Summary:{" "}
                  </span>
                  {activePreset.summary}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Evaluated Benchmark Strip */}
      <section id="benchmarks" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                0.9783
              </div>
              <div className="mt-1.5 text-sm text-slate-700">
                Hybrid RRF NDCG@10 (eval harness)
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                1.00
              </div>
              <div className="mt-1.5 text-sm text-slate-700">
                Mean Reciprocal Rank (MRR)
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                21.06 ms
              </div>
              <div className="mt-1.5 text-sm text-slate-700">
                Mean full-pipeline retrieval latency
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                RLS Enabled
              </div>
              <div className="mt-1.5 text-sm text-slate-700">
                Per-owner PostgreSQL row isolation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#d5eaee] bg-[#eaf5f7] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            Ready to shortlist candidates with real proof?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700">
            Create your workspace, paste a job description, and upload your
            candidate CSV in under a minute.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to={token ? "/jobs/new" : "/register"}>
              <Button
                size="lg"
                className="h-12 rounded-md bg-[#3a9ba8] px-8 text-base font-medium text-white hover:bg-[#2f8692] transition-colors cursor-pointer"
              >
                {token ? "Create a Job" : "Create Free Account"}
              </Button>
            </Link>
            <Link to={token ? "/jobs" : "/login"}>
              <Button
                variant="outline"
                size="lg"
                className="h-12 rounded-md border-slate-300 bg-white px-7 text-base font-medium text-slate-900 hover:bg-[#f4fafb] cursor-pointer"
              >
                {token ? "View Jobs" : "Log in"}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
