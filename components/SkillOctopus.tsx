type Pillar = { id: string; name: string; areas: string[]; x: number; y: number; tx: number; ty: number };

// Skill map drawn as an octopus: the PM at the centre, one arm per pillar.
const pillars: Pillar[] = [
  { id: "A", name: "A. Product thinking", areas: ["A1 Strategy and business", "A2 Customer discovery"], x: 16, y: 20, tx: 246, ty: 92 },
  { id: "B", name: "B. Execution", areas: ["B1 Delivery", "B2 Data and outcomes", "B3 Field deployment (FDE)"], x: 474, y: 20, tx: 474, ty: 92 },
  { id: "C", name: "C. Technology and AI", areas: ["C1 Technical and design", "C2 AI fluency"], x: 16, y: 352, tx: 246, ty: 400 },
  { id: "D", name: "D. Leadership", areas: ["D1 Influence", "D2 People and org"], x: 474, y: 352, tx: 474, ty: 400 },
];

const W = 230;

export default function SkillOctopus() {
  return (
    <figure className="octo">
      <svg viewBox="0 0 720 466" role="img" aria-label="Skill map: 4 pillars and 8 areas around the PM">
        <g className="arms" fill="none" strokeWidth="9" strokeLinecap="round">
          <path d="M318 230 C 290 200, 300 140, 246 120" />
          <path d="M402 230 C 430 200, 420 140, 474 120" />
          <path d="M322 290 C 290 330, 300 380, 246 400" />
          <path d="M398 290 C 430 330, 420 380, 474 400" />
          <path d="M340 300 C 336 340, 352 360, 340 392" />
          <path d="M380 300 C 384 340, 368 360, 380 392" />
        </g>
        <g className="suckers">
          <circle cx="290" cy="170" r="3" />
          <circle cx="278" cy="145" r="3" />
          <circle cx="430" cy="170" r="3" />
          <circle cx="442" cy="145" r="3" />
          <circle cx="290" cy="345" r="3" />
          <circle cx="278" cy="372" r="3" />
          <circle cx="430" cy="345" r="3" />
          <circle cx="442" cy="372" r="3" />
        </g>
        <ellipse className="head" cx="360" cy="250" rx="72" ry="62" />
        <circle cx="336" cy="244" r="6" className="eye" />
        <circle cx="384" cy="244" r="6" className="eye" />
        <text x="360" y="282" textAnchor="middle" className="hname">PM</text>
        {pillars.map((p) => (
          <g key={p.id}>
            <rect x={p.x} y={p.y} width={W} height={36 + p.areas.length * 26} rx="10" className="pbox" />
            <text x={p.x + 14} y={p.y + 26} className="pname">{p.name}</text>
            {p.areas.map((a, i) => (
              <text key={a} x={p.x + 14} y={p.y + 54 + i * 24} className="parea">{a}</text>
            ))}
          </g>
        ))}
      </svg>
      <figcaption>The skill map: 4 pillars, 8 areas, 22 skills (25 on the FDE track).</figcaption>
    </figure>
  );
}
