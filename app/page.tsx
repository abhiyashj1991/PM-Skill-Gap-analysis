import { readFileSync } from "node:fs";
import path from "node:path";
import CopyButton from "@/components/CopyButton";

const instructions = readFileSync(
  path.join(process.cwd(), "public", "pm-skill-gap-instructions.md"),
  "utf8",
);

const VERSION = "v0.2 · December 2026";

const highlights = [
  "Free. Runs in the AI chat you already use: Claude, ChatGPT or Gemini.",
  "Scores you on 22 PM skills against the level you want, from APM to Director+.",
  "AI fluency is its own area: AI product sense, agent design, evals, and AI cost and risk.",
  "Pick your track: Core PM, AI / Agent PM, or FDE (Forward Deployed) PM.",
  "Every score quotes the line from your CV or work that earned it.",
  "Ends with a 90-day plan for your top 3 gaps, where done means an outcome you can show.",
  "Nothing is uploaded to this site. Your files stay in your own chat.",
];

const labels = [
  { l: "Critical gap", m: "2 or more levels below your target. Blocks the next role.", a: "Work on it first, in the next 90 days." },
  { l: "Develop", m: "1 level below your target.", a: "Plan it after your critical gaps." },
  { l: "Meets the bar", m: "At the level your target role expects.", a: "Keep it up." },
  { l: "Strength", m: "Above the bar for your target role.", a: "Use it: mentor others, lead with it in interviews." },
  { l: "No evidence", m: "Nothing in your files shows this skill.", a: "Answer a scenario question or add a work sample." },
];

const areas = [
  { name: "Product strategy", skills: "Vision and strategy, market insight, business model" },
  { name: "Customer and discovery", skills: "User research, problem framing, experimentation" },
  { name: "Execution and delivery", skills: "Prioritisation, roadmapping, shipping with engineering" },
  { name: "Data and analytics", skills: "Metrics design, data analysis, outcome measurement" },
  { name: "Technical and design", skills: "Technical understanding, systems and API thinking, design sense" },
  { name: "AI fluency", skills: "AI product sense, agent design, evals and quality, AI cost, risk and safety" },
  { name: "Leadership and influence", skills: "Stakeholders, communication, people leadership" },
];

const tracks = [
  { t: "Core PM", d: "The standard ladder. All 7 areas at the targets for your level." },
  { t: "AI / Agent PM", d: "You build AI features, copilots or agents. AI fluency targets go up one level and count extra." },
  { t: "FDE PM", d: "Forward Deployed PM, embedded with customers. Adds Field deployment: scoping with customers, deployment and integration, and feeding field learnings back to the product." },
];

const faqs = [
  {
    q: "Which AI chat should I use?",
    a: "Any that can read attached files: Claude, ChatGPT or Gemini. A paid plan helps with long CVs and many work samples, but the free tiers work for a CV and a target role.",
  },
  {
    q: "Is my CV stored anywhere?",
    a: "Not by this page. You paste the instructions and attach your files inside your own chat account, under that provider's privacy settings. Remove names of colleagues or customers from work samples if you prefer.",
  },
  {
    q: "How accurate are the scores?",
    a: "They are as good as the evidence. A CV alone gives medium confidence at best. Add work samples or answer the 3 scenario questions to raise it. You can dispute any score with new evidence and the chat will re-score it.",
  },
  {
    q: "Does it work for my industry?",
    a: "Yes. The framework is industry agnostic and based on public PM career ladders. Paste a job description to weight the skills that role cares about.",
  },
  {
    q: "How do I track progress?",
    a: "Save the report. Run it again in 90 days with your new work and compare the two.",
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
          A free tool that shows the gap between you and the Product Manager role you want, and what to do about it.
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
        <p>It takes about 10 minutes. You need your CV and, if you can, a few pieces of your work.</p>
        <ol className="steps">
          <li>
            <strong>Gather your files.</strong> Your CV as a PDF or Word file. Your LinkedIn profile as a PDF: open
            your profile, click <em>More</em>, then <em>Save to PDF</em>. Optional: 1 to 3 work samples such as a
            PRD, a strategy doc, a roadmap or launch results.
          </li>
          <li>
            <strong>Open a new chat</strong> in Claude, ChatGPT or Gemini.
          </li>
          <li>
            <strong>Paste the instructions.</strong> Click <em>Copy the instructions</em> above and paste them as your
            first message. In Claude you can instead upload the Skill once and reuse it.
          </li>
          <li>
            <strong>Attach your files</strong> with the paperclip or + button and send. Attach them, don&apos;t paste
            their text: the chat reads files more reliably.
          </li>
          <li>
            <strong>Answer the questions.</strong> The chat asks for your target role and track (Core, AI / Agent, or
            FDE PM), a job description if you have one, your current role, and which files you shared. If evidence is thin, it asks up to 3 short
            scenario questions.
          </li>
          <li>
            <strong>Read your report</strong> and dispute any score you disagree with. Save it, and run it again in
            90 days.
          </li>
        </ol>

        <h2>What you get</h2>
        <p>
          A readiness verdict (Ready, Close, 6 to 12 months, or 12+ months), a table of every skill for your track with your level,
          the target, the gap and the evidence, your top 3 gaps and strengths, and a plan for each gap: 70% stretch
          work in your current job, 20% coaching, 10% reading from a curated list.
        </p>
        <p>Each skill gets one of these labels:</p>
        <div className="scroll">
          <table className="stack">
            <thead>
              <tr>
                <th>Label</th>
                <th>Meaning</th>
                <th>What to do</th>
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

        <h2>The skills</h2>
        <p>Seven core areas, 22 skills, each rated 1 (aware) to 5 (sets direction for the whole org).</p>
        <ul className="areas">
          {areas.map((a) => (
            <li key={a.name}>
              <strong>{a.name}</strong>
              <span>{a.skills}</span>
            </li>
          ))}
        </ul>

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
