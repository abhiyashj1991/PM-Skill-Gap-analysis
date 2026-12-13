import { readFileSync } from "node:fs";
import path from "node:path";
import CopyButton from "@/components/CopyButton";
import RadarChart from "@/components/RadarChart";
import SkillOctopus from "@/components/SkillOctopus";

const instructions = readFileSync(
  path.join(process.cwd(), "public", "pm-skill-gap-instructions.md"),
  "utf8",
);

const VERSION = "v0.3 · December 2026";

const highlights = [
  "Free. Runs in the AI chat you already use: Claude, ChatGPT or Gemini.",
  "Reads all your proof of work, not just a CV: LinkedIn, PRDs, launches, metrics, talks, side projects, reviews.",
  "Asks follow-up questions about your real stories before it scores anything.",
  "Scores 22 skills in 4 pillars against your target level and track: Core, AI / Agent, or FDE PM.",
  "Draws your skill radar chart: current vs target, area by area.",
  "Gives a 90-day roadmap for each top gap: which course, which on-the-job experiment, and what to show at the end.",
  "Nothing is uploaded to this site. Your files stay in your own chat.",
];

const proof = [
  { t: "Profile", d: "LinkedIn PDF, CV, portfolio site" },
  { t: "Documents", d: "PRDs, strategy docs, roadmaps, post-mortems, research" },
  { t: "Results", d: "Metric screenshots, launch notes, A/B test write-ups" },
  { t: "Public work", d: "Blog posts, talks, podcasts, GitHub, side projects" },
  { t: "Feedback", d: "Performance reviews, LinkedIn recommendations" },
];

const pillars = [
  {
    p: "A. Product thinking",
    q: "Deciding what to build",
    areas: [
      { a: "A1 Strategy and business", s: "Vision and strategy · market insight · business model and pricing" },
      { a: "A2 Customer discovery", s: "User research · problem framing · experimentation" },
    ],
  },
  {
    p: "B. Execution",
    q: "Shipping and proving results",
    areas: [
      { a: "B1 Delivery", s: "Prioritisation and roadmapping · shipping with engineering · launch and go-to-market" },
      { a: "B2 Data and outcomes", s: "Metrics design · data analysis · measuring impact" },
      { a: "B3 Field deployment (FDE only)", s: "Scoping with customers · deployment and integration · field-to-product feedback" },
    ],
  },
  {
    p: "C. Technology and AI",
    q: "Knowing what is possible",
    areas: [
      { a: "C1 Technical and design", s: "Technical and systems understanding · design and UX sense" },
      { a: "C2 AI fluency", s: "AI product sense · agent design · evals and quality · AI cost, risk and safety" },
    ],
  },
  {
    p: "D. Leadership",
    q: "Delivering through people",
    areas: [
      { a: "D1 Influence", s: "Stakeholder management · communication and storytelling" },
      { a: "D2 People and org", s: "Coaching and people leadership · building team and process" },
    ],
  },
];

const labels = [
  { l: "Critical gap", m: "2 or more levels below your target. Blocks the next role.", a: "Gets a full 90-day roadmap now." },
  { l: "Develop", m: "1 level below your target.", a: "Roadmap after your critical gaps." },
  { l: "Meets the bar", m: "At the level your target role expects.", a: "Keep it up." },
  { l: "Strength", m: "Above the bar for your target role.", a: "Lead with it in interviews and promotion cases." },
  { l: "No evidence", m: "Nothing in your proof of work shows it yet.", a: "Answer a follow-up question or add a work sample." },
];

const roadmap = [
  { t: "Days 1 to 30: Learn", d: "One named course and 1 to 2 readings from a curated list, picked for your gap." },
  { t: "Days 31 to 60: Practise", d: "1 or 2 experiments in your current job, each with a hypothesis, a success metric and who to involve." },
  { t: "Days 61 to 90: Prove", d: "A deliverable someone senior reviews, plus the line to add to your CV or promotion case." },
];

const tracks = [
  { t: "Core PM", d: "The standard ladder across all 4 pillars." },
  { t: "AI / Agent PM", d: "You build AI features, copilots or agents. AI fluency targets go up one level and count extra." },
  { t: "FDE PM", d: "Forward Deployed PM, embedded with customers. Adds Field deployment and weights technical and stakeholder skills." },
];

const faqs = [
  {
    q: "Which AI chat should I use?",
    a: "Any that can read attached files. Claude and ChatGPT can also draw the radar chart; others show a text chart. A paid plan helps when you share many documents.",
  },
  {
    q: "I don't have a CV handy. Can I still use it?",
    a: "Yes. Any proof of work counts: your LinkedIn PDF, a PRD, a launch post, a talk. The chat asks follow-up questions to fill in the rest.",
  },
  {
    q: "Is my data stored anywhere?",
    a: "Not by this page. You share files inside your own chat account, under that provider's privacy settings. Remove colleague or customer names from documents if you prefer.",
  },
  {
    q: "How accurate are the scores?",
    a: "As good as the evidence. Each score shows its source and a confidence level. Shipped results and real documents count most; claims on a CV count least. Dispute any score with more evidence and it is re-scored.",
  },
  {
    q: "Are the courses real?",
    a: "Yes. The chat only picks from a curated list of named courses, books and experiments, and never invents links. Check current availability before you sign up.",
  },
  {
    q: "How do I track progress?",
    a: "Save the report. Run it again in 90 days with your new work and compare the two radar charts.",
  },
];

export default function Home() {
  return (
    <>
      <header className="top">
        <a className="brand" href="#top">PM Skill Gap</a>
        <span className="ver">{VERSION}</span>
      </header>

      <main id="top" className="page">
        <h1>PM Skill Gap Finder</h1>
        <p className="sub">
          A free tool that shows the gap between you and the Product Manager role you want, and a roadmap to close it.
        </p>

        <figure className="sketch" aria-label="Sketch of a career ladder with one missing rung">
          <svg viewBox="0 0 640 260" role="img">
            <title>A career ladder with a missing rung, marked as the gap</title>
            <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M232 244 C236 180 240 90 246 20" />
              <path d="M352 244 C350 176 354 92 358 20" />
              <path d="M234 218 L351 216" />
              <path d="M236 182 L352 180" />
              <path d="M238 146 L353 145" />
              <path d="M242 74 L355 72" />
              <path d="M244 40 L356 38" />
              <path d="M240 112 L270 111" strokeDasharray="4 6" />
              <path d="M326 110 L354 109" strokeDasharray="4 6" />
              <path d="M120 238 C200 236 420 240 520 236" opacity=".5" />
              <circle cx="300" cy="196" r="9" />
              <path d="M300 205 L300 230 M300 214 L288 222 M300 214 L314 206" />
            </g>
            <g className="accent" fill="none" strokeWidth="2.4" strokeLinecap="round">
              <ellipse cx="298" cy="110" rx="70" ry="22" />
              <path d="M372 104 C420 92 440 80 470 82" />
            </g>
            <text x="478" y="88" className="note">the gap</text>
            <text x="372" y="42" className="label">Senior PM</text>
            <text x="372" y="222" className="label">You, today</text>
          </svg>
        </figure>

        <h2>Highlights</h2>
        <ul className="hl">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="ctas">
          <CopyButton text={instructions} label="Copy the instructions" />
          <a className="btn" href="pm-skill-gap-instructions.txt" download>
            Download as .txt
          </a>
          <a className="btn" href="pm-skill-gap-analysis-skill.zip" download>
            Claude Skill (.zip)
          </a>
        </div>

        <h2 id="how">How to use it</h2>
        <p>It takes 15 to 20 minutes, including the follow-up questions.</p>
        <ol className="steps">
          <li>
            <strong>Gather your proof of work.</strong> Anything that shows how you work. A CV helps but isn&apos;t
            required. Your LinkedIn profile as a PDF: open your profile, click <em>More</em>, then{" "}
            <em>Save to PDF</em>.
            <ul className="proof">
              {proof.map((p) => (
                <li key={p.t}>
                  <strong>{p.t}:</strong> {p.d}
                </li>
              ))}
            </ul>
          </li>
          <li>
            <strong>Open a new chat</strong> in Claude, ChatGPT or Gemini.
          </li>
          <li>
            <strong>Paste the instructions</strong> as your first message. In Claude you can instead upload the Skill
            once and reuse it.
          </li>
          <li>
            <strong>Attach your files</strong> with the paperclip or + button. Attach them rather than pasting their
            text.
          </li>
          <li>
            <strong>Answer the questions.</strong> First your target role and track. Then the chat writes a short
            profile snapshot for you to correct, and asks up to 5 follow-up questions about real projects where
            evidence is thin.
          </li>
          <li>
            <strong>Read your report</strong>, dispute any score you disagree with, and start your roadmap. Run it again
            in 90 days.
          </li>
        </ol>

        <h2>What you get</h2>
        <p>
          A readiness verdict (Ready, Close, 6 to 12 months, or 12+ months), your skill radar chart, a skill table
          grouped by pillar with the evidence behind every score, your top 3 strengths and gaps, and a roadmap for
          each gap.
        </p>
        <RadarChart />

        <h3 className="mt">A 90-day roadmap for each top gap</h3>
        <ol className="phases">
          {roadmap.map((r) => (
            <li key={r.t}>
              <strong>{r.t}</strong>
              <span>{r.d}</span>
            </li>
          ))}
        </ol>
        <p className="small">
          Each roadmap also has a weekly habit, the kind of mentor to find, and a 12-month view of how the three
          roadmaps stack up.
        </p>

        <h3 className="mt">Every skill gets a label</h3>
        <div className="scroll">
          <table className="stack">
            <thead>
              <tr>
                <th>Label</th>
                <th>Meaning</th>
                <th>What happens</th>
              </tr>
            </thead>
            <tbody>
              {labels.map((x) => (
                <tr key={x.l}>
                  <td><strong>{x.l}</strong></td>
                  <td>{x.m}</td>
                  <td>{x.a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>The skill map</h2>
        <p>
          Four pillars answer four questions every PM faces. Each pillar has 2 or 3 areas, each area 2 to 4 skills,
          rated 1 (aware) to 5 (shapes the org).
        </p>
        <SkillOctopus />
        <div className="pillars">
          {pillars.map((p) => (
            <section key={p.p} className="pillar">
              <h3>{p.p}</h3>
              <p className="q">{p.q}</p>
              {p.areas.map((a) => (
                <div key={a.a} className="area">
                  <strong>{a.a}</strong>
                  <span>{a.s}</span>
                </div>
              ))}
            </section>
          ))}
        </div>

        <h2>Pick your track</h2>
        <ul className="areas">
          {tracks.map((t) => (
            <li key={t.t}>
              <strong>{t.t}</strong>
              <span>{t.d}</span>
            </li>
          ))}
        </ul>

        <h2 id="instructions">The instructions</h2>
        <p>Copy everything in the box and paste it into your chat.</p>
        <div className="filebox">
          <div className="fhead">
            <span>pm-skill-gap-instructions.txt</span>
            <CopyButton text={instructions} label="Copy" />
          </div>
          <pre>{instructions}</pre>
        </div>

        <h2>Questions</h2>
        {faqs.map((f) => (
          <section key={f.q} className="faq">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </section>
        ))}
      </main>

      <footer className="foot">
        <span>PM Skill Gap Finder · {VERSION}</span>
        <a href="#instructions">Get the instructions</a>
      </footer>
    </>
  );
}
