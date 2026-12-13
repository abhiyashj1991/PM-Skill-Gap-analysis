type Pillar = { name: string; skills: string[]; x: number; y: number; fde?: boolean };

// Skill map drawn as an octopus: the PM at the centre, one arm per pillar.
const BW = 240;
const BH = 108;
const pillars: Pillar[] = [
  { name: "1. Customer and data insight", skills: ["Customer discovery", "Data and experimentation", "Product and UX sense"], x: 12, y: 16 },
  { name: "2. Strategy and business", skills: ["Vision and strategy", "Business and outcomes", "Roadmap and prioritisation"], x: 468, y: 16 },
  { name: "3. Execution and delivery", skills: ["Scoping and specs", "Shipping with the team", "Launch and adoption"], x: 12, y: 206 },
  { name: "4. Technical and AI fluency", skills: ["Technical and systems", "AI sense and prototyping", "AI quality and agents"], x: 468, y: 206 },
  { name: "5. Influence and leadership", skills: ["Stakeholder alignment", "Communication", "People leadership"], x: 12, y: 396 },
  { name: "6. Field deployment", skills: ["Solution scoping", "Deployment and integration", "Field-to-product loop"], x: 468, y: 396, fde: true },
];

const HX = 360;
const HY = 260;

export default function SkillOctopus() {
  return (
    <figure className="octo">
      <svg viewBox="0 0 720 520" role="img" aria-label="Skill map: the PM at the centre with one arm to each of 5 pillars, plus Field deployment for the FDE track">
        <g className="arms" fill="none" strokeWidth="9" strokeLinecap="round">
          {pillars.map((p) => {
            const ex = p.x < HX ? p.x + BW : p.x;
            const ey = p.y + BH / 2;
            const sx = p.x < HX ? HX - 40 : HX + 40;
            const sy = HY + (ey - HY) * 0.25;
            const mx = (sx + ex) / 2;
            return (
              <path
                key={p.name}
                className={p.fde ? "fde" : ""}
                d={`M${sx} ${sy} C ${mx} ${sy + (ey - sy) * 0.1}, ${mx} ${ey}, ${ex} ${ey}`}
              />
            );
          })}
        </g>
        <ellipse className="head" cx={HX} cy={HY} rx="70" ry="62" />
        <circle cx={HX - 22} cy={HY - 8} r="6" className="eye" />
        <circle cx={HX + 22} cy={HY - 8} r="6" className="eye" />
        <text x={HX} y={HY + 28} textAnchor="middle" className="hname">PM</text>
        {pillars.map((p) => (
          <g key={p.name}>
            <rect x={p.x} y={p.y} width={BW} height={BH} rx="10" className={p.fde ? "pbox fde" : "pbox"} />
            <text x={p.x + 14} y={p.y + 26} className="pname">{p.name}</text>
            {p.skills.map((s, i) => (
              <text key={s} x={p.x + 14} y={p.y + 52 + i * 22} className="parea">{s}</text>
            ))}
            {p.fde && <text x={p.x + BW - 14} y={p.y + 26} textAnchor="end" className="ftag">FDE track</text>}
          </g>
        ))}
      </svg>
      <figcaption>The skill map: 5 pillars, 15 skills. FDE PMs add Field deployment (18 skills).</figcaption>
    </figure>
  );
}
