import { readFileSync } from "node:fs";
import path from "node:path";
import CopyButton from "@/components/CopyButton";
import RadarChart from "@/components/RadarChart";
import SkillOctopus from "@/components/SkillOctopus";

const instructions = readFileSync(
  path.join(process.cwd(), "public", "pm-skill-gap-instructions.md"),
  "utf8",
);

const VERSION = "v0.5 · December 2026";

const highlights = [
  "Free. Runs in the AI chat you already use: Claude, ChatGPT or Gemini.",
  "Starts from your CV and LinkedIn URL, then reads any other proof of work: PRDs, launches, metrics, talks, GitHub.",
  "Shows you a profile card first, with your PM archetype and superpower, and asks follow-up questions before scoring.",
  "Scores 15 skills in 5 pillars, built from leading PM competency models, against your target level and track: Core, AI / Agent, or FDE PM.",
  "Gives you a readiness score, a skill radar chart and a blind-spot check.",
  "Builds a 90-day roadmap for each top gap: a named course, a real experiment in your job, and what to show at the end.",
  "Extras that save you hours: rewritten CV bullets, an interview story bank and this week's quick wins.",
];

const proof = [
  { t: "Required", d: "Your CV (PDF or Word) and your LinkedIn profile URL" },
  { t: "Documents", d: "PRDs, strategy docs, roadmaps, post-mortems, research" },
  { t: "Results", d: "Metric screenshots, launch notes, A/B test write-ups" },
  { t: "Public work", d: "Portfolio, blog, talks, GitHub, Product Hunt or app store pages" },
  { t: "Feedback", d: "Performance reviews, LinkedIn recommendations" },
];

const report = [
  { t: "Your snapshot", d: "Readiness score, verdict, PM archetype, superpower and a one-line personal brand." },
  { t: "Skill radar", d: "Current vs target for every area, plus your self-rating if you give one." },
  { t: "Blind-spot check", d: "Hidden strengths you undersell, and skills you rate higher than your evidence shows." },
  { t: "Skill tables", d: "One per pillar, every score with its evidence and confidence." },
  { t: "Top 3 gaps", d: "Ranked by importance and effort, so you start with the best bet." },
  { t: "90-day roadmaps", d: "Learn, practise, prove. Named courses, real experiments, a mentor to find." },
  { t: "Quick wins", d: "3 things under an hour each to start this week." },
  { t: "Make it visible", d: "3 rewritten CV bullets and 3 interview stories from your own work." },
  { t: "What next", d: "Compare to a job post, practise an interview, get a 360 from your manager, and more." },
];

const pillars = [
  {
    p: "1. Customer and data insight",
    q: "Understand the customer",
    skills: [
      { a: "Customer discovery", s: "Research, interviews, problem framing" },
      { a: "Data and experimentation", s: "Metrics, SQL and analysis, A/B tests" },
      { a: "Product and UX sense", s: "Usability, design quality, taste" },
    ],
  },
  {
    p: "2. Strategy and business",
    q: "Decide what matters",
    skills: [
      { a: "Vision and strategy", s: "Market insight, vision, strategic bets" },
      { a: "Business and outcomes", s: "Business model, pricing, owning results" },
      { a: "Roadmap and prioritisation", s: "Trade-offs, sequencing, saying no" },
    ],
  },
  {
    p: "3. Execution and delivery",
    q: "Ship it",
    skills: [
      { a: "Scoping and specs", s: "PRDs, requirements, MVP cuts" },
      { a: "Shipping with the team", s: "Delivery with eng and design, quality, risk" },
      { a: "Launch and adoption", s: "Go-to-market, enablement, iteration" },
    ],
  },
  {
    p: "4. Technical and AI fluency",
    q: "Use technology and AI well",
    skills: [
      { a: "Technical and systems fluency", s: "APIs, data, architecture trade-offs" },
      { a: "AI product sense and prototyping", s: "When AI fits; prompt vs RAG vs fine-tune; prototypes" },
      { a: "AI quality and agents", s: "Evals, observability, agent design, cost and safety" },
    ],
  },
  {
    p: "5. Influence and leadership",
    q: "Lead people through it",
    skills: [
      { a: "Stakeholder alignment", s: "Alignment without authority, managing up" },
      { a: "Communication and storytelling", s: "Writing, decision memos, presenting" },
      { a: "People leadership", s: "Coaching, hiring, building team and process" },
    ],
  },
  {
    p: "6. Field deployment (FDE track)",
    q: "Make it work at the customer",
    skills: [
      { a: "Customer solution scoping", s: "Success criteria the customer signs" },
      { a: "Deployment and integration", s: "Data, APIs, workflows, security reviews" },
      { a: "Field-to-product loop", s: "Turning field needs into product features" },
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
  { t: "Core PM", d: "The standard ladder across all 5 pillars." },
  { t: "AI / Agent PM", d: "You build AI features, copilots or agents. AI fluency targets go up one level and count extra." },
  { t: "FDE PM", d: "Forward Deployed PM, embedded with customers. Adds Field deployment and weights technical and stakeholder skills." },
];

const faqs = [
  {
    q: "Why is a CV required? Can it read my LinkedIn URL?",
    a: "Your CV is the one source that always has your full history, so every report starts there. The chat opens your LinkedIn URL if it can browse the web. LinkedIn often shows a login wall, so if the page doesn't load, the chat asks for your profile PDF instead and never guesses.",
  },
  {
    q: "Quick scan or deep dive?",
    a: "Quick scan reads your CV and LinkedIn and gives a short report in about 5 minutes. Deep dive adds follow-up questions, the blind-spot check, roadmaps, quick wins and your story bank. Start with deep dive if you have 20 minutes.",
  },
  {
    q: "Which AI chat should I use?",
    a: "Any that can read attached files. Claude and ChatGPT can also draw the radar chart; others show a text chart. A paid plan helps when you share many documents.",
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
        <p>Quick scan takes about 5 minutes. Deep dive takes about 20 minutes, including follow-up questions, and gives the full report.</p>
        <ol className="steps">
          <li>
            <strong>Gather your CV and LinkedIn URL.</strong> Both are needed. Add any other proof of work you have:
            the more real work the chat sees, the sharper your scores.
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
            <strong>Attach your CV and other files</strong> with the paperclip or + button, and paste your LinkedIn
            URL and any other links. If the chat can&apos;t open LinkedIn, it will ask for your profile PDF (profile,{" "}
            <em>More</em>, <em>Save to PDF</em>).
          </li>
          <li>
            <strong>Check your profile card and answer a few questions.</strong> Pick your target role, track and mode.
            The chat shows your profile card to correct, then asks up to 5 questions about real projects where
            evidence is thin.
          </li>
          <li>
            <strong>Read your report</strong>, dispute any score you disagree with, and start your roadmap. Run it again
            in 90 days.
          </li>
        </ol>

        <h2>What you get</h2>
        <div className="grid3">
          {report.map((r) => (
            <div key={r.t} className="rcard">
              <strong>{r.t}</strong>
              <span>{r.d}</span>
            </div>
          ))}
        </div>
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
          Five pillars follow the PM loop: understand the customer, decide what matters, ship it, use technology and
          AI well, and lead people through it. Three skills each, rated 1 (aware) to 5 (shapes the org). Built from
          Ravi Mehta&apos;s Product Competency Toolkit, Intercom&apos;s PM ladder, Product-Led Alliance&apos;s skills
          framework and current AI PM practice.
        </p>
        <SkillOctopus />
        <div className="pillars">
          {pillars.map((p) => (
            <section key={p.p} className="pillar">
              <h3>{p.p}</h3>
              <p className="q">{p.q}</p>
              {p.skills.map((a) => (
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
