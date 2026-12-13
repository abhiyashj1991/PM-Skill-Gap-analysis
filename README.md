# PM Skill Gap Finder

A free, open instruction file that turns Claude, ChatGPT, Gemini or any LLM into a skill gap coach for Product Managers. It builds your profile from your CV, LinkedIn and proof of work, scores you against the PM role you want, and gives you a 90-day roadmap to close the gap.

This repo has three things:

| Part | Path | What it is |
| --- | --- | --- |
| Instruction file | `public/pm-skill-gap-instructions.md` (and `.txt`) | The product. Paste it into any AI chat. |
| Claude Skill | `skill/pm-skill-gap-analysis/SKILL.md` (zipped in `public/`) | The same instructions packaged as a Claude Skill. |
| Landing page | `app/`, `components/` | Next.js 15 + TypeScript site that explains the tool and lets people copy or download it. |

Current version: **v0.5** (December 2026).

---

## How it works for the user

1. **Intake.** Upload your CV (required) and share your LinkedIn URL. Pick a target level (APM to Director+), a track (Core PM, AI / Agent PM, FDE PM) and a mode (Quick scan, about 5 minutes, or Deep dive, about 20 minutes). Optionally add PRDs, launch results, talks, GitHub, a portfolio or a job post.
2. **Your profile.** The chat reads every source, cross-checks the CV against LinkedIn, and shows a profile card: career arc, best outcomes, PM archetype and superpower. You correct anything it got wrong.
3. **A few questions** (Deep dive). Up to 2 rounds of at most 5 questions about real projects, aimed at the skills with the weakest evidence.
4. **Scoring.** 15 skills (18 on the FDE track) scored 1 to 5, weighted by source quality, each with evidence and a confidence level.
5. **Your report.** Snapshot, radar chart, blind-spot check, skill tables per pillar, top 3 gaps, 90-day roadmaps, quick wins, CV bullet rewrites, interview story bank, and a 12-month path.
6. **What next.** A menu: compare with a job description, practise an interview, build a weekly calendar, rewrite your LinkedIn About, run a 360 with your manager, or challenge a score.

### LinkedIn URLs

If the chat can browse, it opens the public profile. LinkedIn often shows a login wall to bots, so the chat checks what actually loaded. If it gets a login page or almost nothing, it asks for the profile PDF (profile, More, Save to PDF) and never guesses content from a URL.

## The framework

5 pillars × 3 skills = 15 core skills; FDE PMs add a 6th pillar (18 skills). The pillars follow the PM loop: understand the customer → decide what matters → ship it → use technology and AI well → lead people through it.

| Pillar | Skills |
| --- | --- |
| 1. Customer and data insight | Customer discovery · Data and experimentation · Product and UX sense |
| 2. Strategy and business | Vision and strategy · Business and outcomes · Roadmap and prioritisation |
| 3. Execution and delivery | Scoping and specs · Shipping with the team · Launch and adoption |
| 4. Technical and AI fluency | Technical and systems fluency · AI product sense and prototyping · AI quality and agents |
| 5. Influence and leadership | Stakeholder alignment · Communication and storytelling · People leadership |
| 6. Field deployment (FDE track) | Customer solution scoping · Deployment and integration · Field-to-product loop |

Scale: 1 Aware, 2 Practising, 3 Independent, 4 Multiplier, 5 Shaper. The instruction file defines what level 3 and level 5 look like for every skill, target levels per role (APM to Director+), and track adjustments.

**Sources.** Synthesised from [Ravi Mehta's Product Competency Toolkit](https://www.intelligentpeople.co.uk/candidate-advice/product-competency-toolkit/) (Execution, Customer Insight, Strategy, Influence), [Intercom's PM career ladder](https://www.intercom.com/blog/evolving-your-product-management-career-ladder/) (Insights, Strategy, Execution, Outcomes, Leadership), the [Product-Led Alliance skills framework](https://www.productledalliance.com/product-management-skills-framework/) (Execution, Insights, Strategy, Influence), [John Cutler's 12 PM competencies](https://www.pendo.io/de-de/pendo-blog/12-core-competencies-product-managers/), and current AI PM practice ([O'Reilly: five skills of an AI PM](https://www.oreilly.com/radar/the-five-skills-i-actually-use-every-day-as-an-ai-pm-and-how-you-can-too/): prototyping, observability, evals, technical intuition).

**Why this shape.** Every major model converges on Insight, Strategy, Execution and Influence. We keep those four, add Technical and AI fluency as its own pillar because AI work (prototyping, evals, agents) is now a core PM skill, and merge overlapping items (for example research + problem framing, metrics + analysis + experiments, stakeholders + managing up) so each skill is distinct and scorable.

**Scoring.** Gap = target − current. Priority = gap × weight (1.5 for priority skills of the track or job description) × confidence. Readiness % = how much of the target bar the evidence covers. Source weights favour shipped results and real documents over CV claims and self-ratings.

## How it compares to other tools

We reviewed existing PM and career skill gap tools before v0.4:

| Tool | What it does well | What PM Skill Gap Finder adds |
| --- | --- | --- |
| [Productboard "PM Skill Gap Analysis" prompt](https://www.productboard.com/product-management-prompts-library/pm-skill-gap-analysis/) | 8 PM dimensions, gap bands, 90-day plan, "superpower" brand statement | Evidence from CV, LinkedIn and work instead of self-ratings only; AI and FDE tracks; named courses and experiments |
| [PMwheel (Mind the Product)](https://www.mindtheproduct.com/the-pmwheel-a-compass-for-the-product-manager-development-journey/) | Spider chart; self vs manager vs peer overlay | Same radar view, generated automatically, with an optional 360 re-score |
| [airfocus skill gap method](https://airfocus.com/blog/how-to-identify-skill-gaps-as-product-manager) | Johari window for blind spots; importance vs difficulty | Blind-spot check (self-rating vs evidence) and importance × effort ranking of gaps |
| [Demand Metric PM skills assessment](https://demandmetric.com/content/product-management-skills-assessment), [Xebia PPM self-assessment](https://academy.xebia.com/?p=37952) | Structured questionnaires | No questionnaire to fill in: the profile is built from your real work |
| Generic AI career gap tools (for example [Coursera's overview](https://coursera.org/articles/best-ai-tools-for-career)) | Resume vs job description matching | PM-specific ladder, evidence for every score, roadmap tied to your current job |

## Run the landing page locally

Requires Node.js 18.18 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Deploy

**GitHub Pages (set up).** `.github/workflows/pages.yml` builds the site and publishes it on every push to `main`.
1. One-time: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow from the **Actions** tab).
3. Live at `https://abhiyashj1991.github.io/PM-Skill-Gap-analysis/ (the path is case-sensitive)`.

The workflow sets `PAGES_BASE_PATH` so assets load under the repo path. Leave it unset everywhere else.

**Vercel.** Import this repo at [vercel.com/new](https://vercel.com/new), keep the defaults, click Deploy.

**Any static host.** `npm run build`, then upload `out/`.

## Update the tool

1. Edit `public/pm-skill-gap-instructions.md`.
2. Sync the copies:
   ```bash
   cp public/pm-skill-gap-instructions.md public/pm-skill-gap-instructions.txt
   { printf -- '---\nname: pm-skill-gap-analysis\ndescription: <keep the current description>\n---\n\n'; sed '1,3d' public/pm-skill-gap-instructions.md; } > skill/pm-skill-gap-analysis/SKILL.md
   (cd skill && zip -qr ../public/pm-skill-gap-analysis-skill.zip pm-skill-gap-analysis)
   ```
3. Bump `VERSION` in `app/page.tsx` and the version line at the top of the instruction file.

## Test before launch

Use `docs/tester-feedback.md` with 5 to 10 PMs across levels and tracks. Launch bar: 7 of 10 rate the scores as fair (4 or 5 out of 5).

## Privacy

The site stores nothing. Users share their CV and files inside their own AI chat account, under that provider's privacy settings.

## Repo structure

```
app/                  Next.js app (page, layout, styles)
components/           CopyButton, RadarChart (sample radar), SkillOctopus (skill map)
public/               instruction file (.md, .txt) and Claude Skill zip
skill/                Claude Skill source (SKILL.md)
docs/                 tester feedback form
```
