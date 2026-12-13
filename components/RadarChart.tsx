type Row = { area: string; current: number; target: number };

// Sample data: a PM aiming for Senior PM on the AI / Agent track.
const rows: Row[] = [
  { area: "A1 Strategy", current: 2, target: 3 },
  { area: "A2 Discovery", current: 3.3, target: 4 },
  { area: "B1 Delivery", current: 4, target: 4 },
  { area: "B2 Data", current: 2.3, target: 3 },
  { area: "C1 Tech and design", current: 3.5, target: 3 },
  { area: "C2 AI fluency", current: 2.5, target: 4 },
  { area: "D1 Influence", current: 3, target: 3 },
  { area: "D2 People", current: 2.5, target: 2 },
];

const C = 230;
const R = 150;
const n = rows.length;
const pt = (i: number, v: number) => {
  const a = (Math.PI * 2 * i) / n - Math.PI / 2;
  return [C + Math.cos(a) * (R * v) / 5, C + Math.sin(a) * (R * v) / 5];
};
const poly = (key: "current" | "target") => rows.map((r, i) => pt(i, r[key]).map((x) => x.toFixed(1)).join(",")).join(" ");

export default function RadarChart() {
  return (
    <figure className="radar">
      <svg viewBox="0 0 460 460" role="img" aria-label="Sample radar chart of current vs target level per area">
        {[1, 2, 3, 4, 5].map((lv) => (
          <polygon key={lv} className="ring" points={rows.map((_, i) => pt(i, lv).join(",")).join(" ")} />
        ))}
        {rows.map((r, i) => {
          const [x, y] = pt(i, 5);
          return <line key={r.area} className="spoke" x1={C} y1={C} x2={x} y2={y} />;
        })}
        <polygon className="tgt" points={poly("target")} />
        <polygon className="cur" points={poly("current")} />
        {rows.map((r, i) => {
          const [x, y] = pt(i, 5.9);
          const gap = r.target - r.current;
          return (
            <text key={r.area} x={x} y={y} textAnchor={Math.abs(x - C) < 10 ? "middle" : x > C ? "start" : "end"} className={gap >= 1 ? "lbl gap" : "lbl"}>
              {r.area}
            </text>
          );
        })}
      </svg>
      <figcaption>
        <span className="key cur" /> current <span className="key tgt" /> target for Senior PM, AI / Agent track. Sample data.
      </figcaption>
    </figure>
  );
}
