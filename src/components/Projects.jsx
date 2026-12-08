import motorcycleChassisImg from "../assets/motorcycle_chassis.png";
import motorcycleRearWheelImg from "../assets/motorcycle_rear_wheel.png";
import handstandImg from "../assets/handstand.png";
import { useState } from "react";

const GRANULE_SHAPES = [
  "M-3.4 -1.4 L1.0 -3.2 L3.8 0.3 L1.4 3.0 L-2.6 2.2 Z",
  "M-2.8 -2.6 L2.4 -1.9 L3.2 1.8 L-1.0 3.1 L-3.6 0.5 Z",
  "M-3.9 -0.8 L0.3 -3.0 L4.1 -0.5 L2.2 2.6 L-2.3 2.0 Z",
  "M-2.4 -2.4 L2.6 -1.3 L1.9 2.7 L-2.8 1.6 Z",
  "M-3.0 -0.4 L-0.4 -2.9 L2.9 -1.2 L2.0 2.4 L-1.8 2.1 Z",
];

function createMudGranules(count = 64) {
  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: count }, (_, idx) => {
    const tier = idx % 3; // 0: low fast grit off R, 1: mid mud crumbs, 2: high fine sand spray
    const x0 = tier === 0 ? 88 + rand() * 72 : 94 + rand() * 64;
    const y0 = tier === 0 ? 596 + rand() * 18 : 576 + rand() * 34;
    const vx = tier === 0 ? 155 + rand() * 125 : tier === 1 ? 120 + rand() * 110 : 95 + rand() * 115;
    const vy = tier === 0 ? 32 + rand() * 75 : tier === 1 ? 120 + rand() * 115 : 190 + rand() * 115;
    const grav = tier === 0 ? 48 + rand() * 48 : tier === 1 ? 115 + rand() * 70 : 115 + rand() * 65;
    const baseScale = tier === 0 ? 0.95 + rand() * 0.68 : tier === 1 ? 1.15 + rand() * 0.8 : 0.65 + rand() * 0.5;
    const isPoly = tier !== 2 || rand() > 0.45;
    return {
      id: idx,
      x0,
      y0,
      vx,
      vy,
      grav,
      phase: (idx / count + rand() * 0.07) % 1,
      rot0: rand() * 360,
      spin: (rand() > 0.5 ? 1 : -1) * (180 + rand() * 280),
      scale: baseScale,
      maxOpacity: tier === 2 ? 0.62 + rand() * 0.28 : 0.78 + rand() * 0.2,
      shape: isPoly ? GRANULE_SHAPES[idx % GRANULE_SHAPES.length] : null,
      r: 2.2 + rand() * 1.5,
    };
  });
}

export const EIGNA_MUD_GRANULES = createMudGranules(64);

const HANDSTAND_TREE_LEVELS = [74, 126, 180, 234, 288, 340];

const HANDSTAND_SILHOUETTES = {
  "wrist-prep": {
    strokes: [
      { d: "M10 96h100", o: 0.45, w: 3 },
      { d: "M79.9 84.1Q70 78 60.1 84.1", o: 0.7, w: 2.5 },
    ],
    fills: [
      "M97.4 54A5.4 5.4 0 1 1 86.6 54A5.4 5.4 0 1 1 97.4 54Z",
      "M43.1 62.5L78.9 62.7L76.7 53.4L44.7 69.5Z",
      "M71.8 76.6L76.1 77.5L80.5 59.6L75.5 58.5Z",
      "M68 93.6L71.9 94.5L76.1 77.5L71.9 76.5Z",
      "M29.6 92L34.4 94.1L47.2 67.5L40.8 64.7Z",
      "M13.8 92.2L32 95.5L31.8 90.5L14 95.8Z",
    ],
  },
  "wall-walk": {
    strokes: [
      { d: "M10 102h100", o: 0.45, w: 3 },
      { d: "M22 16v86", o: 0.55, w: 3.4 },
      { d: "M32 66V44M30 47.2L32 44l2 3.2", o: 0.65, w: 2.4 },
    ],
    fills: [
      "M79.4 80A5.4 5.4 0 1 1 68.6 80A5.4 5.4 0 1 1 79.4 80Z",
      "M41 50.5L67 69L62 76L39.5 55Z",
      "M62 72L67 71L73 100L68 101Z",
      "M30 46L41 54L33 50L24 35Z",
    ],
  },
  "wall-hs": {
    strokes: [
      { d: "M10 104h100", o: 0.45, w: 3 },
      { d: "M26 12v92", o: 0.55, w: 3.4 },
    ],
    fills: [
      "M53.4 81A5.4 5.4 0 1 1 42.6 81A5.4 5.4 0 1 1 53.4 81Z",
      "M34.5 46H44.5L43 76H36Z",
      "M37.5 74H42.5L42 103H38Z",
      "M32 31L36.5 31L40 49H35Z",
      "M27.5 15H34.5L35 33H31.5Z",
    ],
  },
  "kick-up": {
    strokes: [
      { d: "M10 104h100", o: 0.45, w: 3 },
      { d: "M27.1 67.5Q18 50 25.6 31M22.1 33.1L25.6 31l.2 4", o: 0.7, w: 2.4 },
    ],
    fills: [
      "M73.4 81A5.4 5.4 0 1 1 62.6 81A5.4 5.4 0 1 1 73.4 81Z",
      "M52.5 47H61L64 76H56Z",
      "M57.5 74H62.5L63 103H58Z",
      "M55.5 30H60.5L59 49H53Z",
      "M58.5 13H64.5L60.5 31H56Z",
      "M52 72L39 59L27 68L40 60Z",
    ],
  },
  "straddle-press": {
    strokes: [{ d: "M10 104h100", o: 0.45, w: 3 }],
    fills: [
      "M65.4 82A5.4 5.4 0 1 1 54.6 82A5.4 5.4 0 1 1 65.4 82Z",
      "M52 74H68L65 48H55Z",
      "M49.5 73H54.5L54 103H50Z",
      "M65.5 73H70.5L70 103H66Z",
      "M32 48L56 44L56 49L14 53Z",
      "M63 44L87 48L106 53L63 49Z",
    ],
  },
  "free-hs": {
    strokes: [{ d: "M10 104h100", o: 0.45, w: 3 }],
    fills: [
      "M65.4 78A5.4 5.4 0 1 1 54.6 78A5.4 5.4 0 1 1 65.4 78Z",
      "M52 70H68L65 46H55Z",
      "M49.5 70H54.5L54 103H50Z",
      "M65.5 70H70.5L70 103H66Z",
      "M54.5 13H58.5L58.5 48H53Z",
      "M61.5 13H65.5L67 48H61.5Z",
    ],
  },
  "pike-press": {
    strokes: [
      { d: "M10 104h100", o: 0.45, w: 3 },
      { d: "M95.8 59.6Q99 38 88.7 18.9M89 22.9L88.7 18.9l3.7 1.6", o: 0.68, w: 2.4 },
    ],
    fills: [
      "M49.4 78A5.4 5.4 0 1 1 38.6 78A5.4 5.4 0 1 1 49.4 78Z",
      "M50.5 45H57.5L56.5 75H47.5Z",
      "M49.5 72H54.5L54 103H50Z",
      "M52 44L75 55L93 66L71 57Z",
    ],
  },
  "hs-walk": {
    strokes: [
      { d: "M10 104h100", o: 0.45, w: 3 },
      { d: "M82 62h18M96.6 59.9L100 62l-3.4 2.1", o: 0.7, w: 2.4 },
    ],
    fills: [
      "M65.4 82A5.4 5.4 0 1 1 54.6 82A5.4 5.4 0 1 1 65.4 82Z",
      "M56.5 46H63.5L62.5 76H53.5Z",
      "M57 74L64 88L74 103H69L60 88Z",
      "M68 31L78 16H73L58 49Z",
      "M52 31L42 15H46L59 49Z",
    ],
  },
  "oa-hs": {
    strokes: [{ d: "M10 104h100", o: 0.45, w: 3 }],
    fills: [
      "M63.4 78A5.4 5.4 0 1 1 52.6 78A5.4 5.4 0 1 1 63.4 78Z",
      "M52 70H68L65 46H55Z",
      "M56 71H62L62 103H57Z",
      "M54.5 13H58.5L58.5 48H53Z",
      "M61.5 13H65.5L67 48H61.5Z",
    ],
  },
};

const HANDSTAND_TREE_NODES = [
  { id: "wrist-prep", level: 0, x: 150, y: 74, r: 13.5, label: "Wrist prep", sub: "5 MIN", align: "right", active: true },
  { id: "wall-walk", level: 1, x: 150, y: 126, r: 14.5, label: "Wall walk", sub: "3×5", align: "right", active: true },
  { id: "wall-hs", level: 2, x: 113, y: 180, r: 16.5, label: "Wall HS", sub: "60S · L2", align: "left", active: true },
  { id: "kick-up", level: 2, x: 194, y: 180, r: 13.5, label: "Kick-up", sub: "5×10S", align: "right", active: true },
  { id: "straddle-press", level: 3, x: 113, y: 234, r: 15, label: "Straddle", sub: "PRESS · 3×3", align: "left", active: false },
  { id: "free-hs", level: 3, x: 194, y: 234, r: 17.5, label: "Free HS", sub: "30S · TARGET", align: "right", active: true, selected: true },
  { id: "pike-press", level: 4, x: 113, y: 288, r: 14.5, label: "Pike press", sub: "3×3", align: "left", active: false },
  { id: "hs-walk", level: 4, x: 194, y: 288, r: 14.5, label: "HS walk", sub: "10 STEPS", align: "right", active: false },
  { id: "oa-hs", level: 5, x: 194, y: 340, r: 16, label: "One-arm HS", sub: "10S · ELITE", align: "right", active: false },
];

const HANDSTAND_TREE_EDGES = [
  ["wrist-prep", "wall-walk", true],
  ["wall-walk", "wall-hs", true],
  ["wall-hs", "kick-up", true],
  ["wall-hs", "straddle-press", false],
  ["kick-up", "free-hs", true],
  ["straddle-press", "pike-press", false],
  ["free-hs", "hs-walk", false],
  ["hs-walk", "oa-hs", false],
];

const HANDSTAND_NODE_BY_ID = Object.fromEntries(HANDSTAND_TREE_NODES.map((n) => [n.id, n]));

function buildTreeArrow(fromNode, toNode) {
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const sx = fromNode.x + ux * (fromNode.r + 2);
  const sy = fromNode.y + uy * (fromNode.r + 2);
  const ex = toNode.x - ux * (toNode.r + 2.5);
  const ey = toNode.y - uy * (toNode.r + 2.5);
  const px = -uy;
  const py = ux;
  const ax = ex - ux * 4.2;
  const ay = ey - uy * 4.2;
  return {
    line: `M${sx.toFixed(1)} ${sy.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`,
    head: `M${(ax + px * 2.3).toFixed(1)} ${(ay + py * 2.3).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}L${(ax - px * 2.3).toFixed(1)} ${(ay - py * 2.3).toFixed(1)}`,
  };
}

function HandstandSkillTree() {
  return (
    <svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Handstand skill tree graph with 9 nodes from L0 Wrist conditioning to L5 One-arm handstand, highlighting the Freestanding handstand unlock path.">
      <rect x="1" y="1" width="298" height="398" rx="3" fill="var(--world-bg)" stroke="currentColor" strokeWidth=".85" />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="20" y="17" width="16" height="16">
        <circle cx="6" cy="6" r="2.3" />
        <circle cx="18" cy="6" r="2.3" />
        <circle cx="12" cy="18" r="2.3" />
        <path d="M8 7.5l3 8.5M16 7.5l-3 8.5" />
      </svg>
      <text x="44" y="29" fill="currentColor" fontSize="10" letterSpacing=".8">SKILL TREE</text>
      <text x="280" y="29" textAnchor="end" fill="currentColor" fontSize="9" opacity=".6">HANDSTAND · 9 NODES</text>
      <path d="M20 43h260M20 364h260" stroke="currentColor" opacity=".25" />

      {HANDSTAND_TREE_LEVELS.map((y, tier) => (
        <g key={tier}>
          <path d={`M34 ${y}H280`} stroke="currentColor" strokeWidth=".55" opacity=".14" strokeDasharray="2.5 3" />
          <text x="17" y={y + 3} fill="currentColor" fontSize="7.5" opacity=".42">L{tier}</text>
        </g>
      ))}

      {HANDSTAND_TREE_EDGES.map(([fromId, toId, lit]) => {
        const geom = buildTreeArrow(HANDSTAND_NODE_BY_ID[fromId], HANDSTAND_NODE_BY_ID[toId]);
        const stroke = lit ? "var(--signal)" : "currentColor";
        return (
          <g key={`${fromId}-${toId}`} stroke={stroke} strokeLinecap="round" strokeLinejoin="round" opacity={lit ? 0.92 : 0.35}>
            <path d={geom.line} strokeWidth={lit ? 1.45 : 0.95} />
            <path d={geom.head} strokeWidth={lit ? 1.3 : 0.9} fill="none" />
          </g>
        );
      })}

      {HANDSTAND_TREE_NODES.map((node) => {
        const art = HANDSTAND_SILHOUETTES[node.id];
        const iconR = node.r - 3;
        const labelX = node.align === "left" ? node.x - node.r - 6 : node.x + node.r + 6;
        const anchor = node.align === "left" ? "end" : "start";
        return (
          <g key={node.id}>
            {node.selected && <circle cx={node.x} cy={node.y} r={node.r + 3.8} stroke="var(--signal)" strokeWidth=".8" opacity=".42" />}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill="var(--world-bg)"
              stroke={node.active ? "var(--signal)" : "currentColor"}
              strokeOpacity={node.active ? 0.95 : 0.45}
              strokeWidth={node.selected ? 1.8 : node.active ? 1.2 : 0.95}
            />
            {art && (
              <svg viewBox="0 0 120 120" x={node.x - iconR} y={node.y - iconR} width={iconR * 2} height={iconR * 2} color="currentColor" opacity={node.active ? 0.94 : 0.68} aria-hidden="true">
                {art.strokes.map((s, idx) => (
                  <path key={idx} d={s.d} stroke="currentColor" strokeWidth={s.w} strokeOpacity={s.o} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                ))}
                {art.fills.map((d, idx) => (
                  <path key={idx} d={d} fill="currentColor" />
                ))}
              </svg>
            )}
            <text x={labelX} y={node.y - 1} textAnchor={anchor} fill={node.selected ? "var(--signal)" : "currentColor"} fontSize="9.5" fontWeight={node.selected ? 700 : 500} opacity={node.active ? 0.96 : 0.78}>{node.label}</text>
            <text x={labelX} y={node.y + 9} textAnchor={anchor} fill="currentColor" fontSize="7.2" letterSpacing=".4" opacity={node.selected ? 0.85 : 0.5}>{node.sub}</text>
          </g>
        );
      })}

      <g fontSize="7.5" letterSpacing=".5">
        <path d="M38 336h13" stroke="var(--signal)" strokeWidth="1.4" strokeLinecap="round" />
        <text x="56" y="338.5" fill="var(--signal)" opacity=".9">UNLOCK PATH</text>
        <path d="M38 348h13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".4" />
        <text x="56" y="350.5" fill="currentColor" opacity=".52">BRANCHES</text>
      </g>

      <text x="20" y="384" fill="currentColor" fontSize="9" letterSpacing=".5">78 VECTOR SKILLS · 8 ISLANDS</text>
      <text x="280" y="384" textAnchor="end" fill="currentColor" fontSize="9" opacity=".6">L0 → L5</text>
    </svg>
  );
}

// Two-point perspective helpers matching the 3/4 front-right bus angle.
const BUS_VP_L = { x: -260, y: 232 };
const BUS_VP_R = { x: 1450, y: 232 };
const BUS_X_SPINE = 328;

const busSidePt = (x, yAtSpine) => {
  const u = (x - BUS_VP_L.x) / (BUS_X_SPINE - BUS_VP_L.x);
  return [Number(x.toFixed(1)), Number((BUS_VP_L.y + u * (yAtSpine - BUS_VP_L.y)).toFixed(1))];
};

const busFrontPt = (x, yAtSpine) => {
  const u = (BUS_VP_R.x - x) / (BUS_VP_R.x - BUS_X_SPINE);
  return [Number(x.toFixed(1)), Number((BUS_VP_R.y + u * (yAtSpine - BUS_VP_R.y)).toFixed(1))];
};

const BUS_SIDE_WINDOWS = (() => {
  const uStart = (270 - BUS_VP_L.x) / (BUS_X_SPINE - BUS_VP_L.x);
  const uEnd = (58 - BUS_VP_L.x) / (BUS_X_SPINE - BUS_VP_L.x);
  const dStart = 1 / uStart - 1;
  const dEnd = 1 / uEnd - 1;
  return Array.from({ length: 6 }, (_, i) => {
    const d0 = dStart + ((dEnd - dStart) * i) / 6 + 0.011;
    const d1 = dStart + ((dEnd - dStart) * (i + 1)) / 6 - 0.011;
    const xRight = BUS_VP_L.x + (BUS_X_SPINE - BUS_VP_L.x) / (1 + d0);
    const xLeft = BUS_VP_L.x + (BUS_X_SPINE - BUS_VP_L.x) / (1 + d1);
    const tl = busSidePt(xLeft, 124);
    const tr = busSidePt(xRight, 124);
    const br = busSidePt(xRight, 214);
    const bl = busSidePt(xLeft, 214);
    const sashL = busSidePt(xLeft, 189);
    const sashR = busSidePt(xRight, 189);
    return {
      key: i,
      d: `M${tl[0]} ${tl[1]}L${tr[0]} ${tr[1]}L${br[0]} ${br[1]}L${bl[0]} ${bl[1]}Z`,
      sash: `M${sashL[0]} ${sashL[1]}L${sashR[0]} ${sashR[1]}`,
    };
  });
})();

const BUS_LUGGAGE_DIVIDERS = [134, 168, 200].map((x) => {
  const top = busSidePt(x, 242);
  const bot = busSidePt(x, 336);
  return { x, d: `M${top[0]} ${top[1]}L${bot[0]} ${bot[1]}` };
});

const BUS_WHEEL_SPECS = [
  { key: "rear", cx: 96, cy: 290, rx: 10.5, ry: 26, innerDx: 7, lugs: 6 },
  { key: "front", cx: 235, cy: 313, rx: 15.5, ry: 37, innerDx: 8.5, lugs: 8 },
];

function PicmybusBusIllustration() {
  const beltL = busSidePt(54, 240);
  const beltR = busSidePt(326, 242);
  const quarterTL = busSidePt(276, 125);
  const quarterTR = busSidePt(315, 118);
  const quarterBR = busSidePt(315, 226);
  const quarterBL = busSidePt(276, 224);
  const ventTL = busSidePt(58, 250);
  const ventTR = busSidePt(75, 250);
  const ventBR = busSidePt(75, 306);
  const ventBL = busSidePt(58, 306);
  const podBaseL = busSidePt(175, 92);
  const rearPod1 = busSidePt(86, 92);
  const rearPod2 = busSidePt(96, 74);
  const rearPod3 = busSidePt(146, 74);
  const rearPod4 = busSidePt(156, 92);
  const frontTopR = busFrontPt(512, 92);

  return (
    <svg viewBox="-8 35 675 340" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architectural line drawing of a transit bus in three-quarter front view">
      {/* Subtle perspective ground contact lines */}
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M40 307L334 360H556" strokeWidth=".85" opacity=".4" />
        <path d="M58 317L328 367H536" strokeWidth=".5" strokeDasharray="5 5" opacity=".25" />
      </g>

      {/* Rear & main sculpted roof pods */}
      <g stroke="currentColor" fill="var(--world-bg)" strokeLinejoin="round">
        <path d={`M${rearPod1[0]} ${rearPod1[1]}L${rearPod2[0]} ${rearPod2[1]}Q${(rearPod2[0] + rearPod3[0]) / 2} ${rearPod2[1] - 4} ${rearPod3[0]} ${rearPod3[1]}L${rearPod4[0]} ${rearPod4[1]}Z`} strokeWidth="1.1" />
        <path d={`M${podBaseL[0]} ${podBaseL[1]}Q198 78 238 72L318 60Q385 57 444 65Q470 72 478 103L328 92Z`} strokeWidth="1.35" />
        <path d="M388 60Q396 76 396 97" strokeWidth=".75" opacity=".5" />
        <path d="M214 96L318 82" strokeWidth=".65" opacity=".4" />
      </g>

      {/* Inner wheel/dual-tire depth behind body arches */}
      {BUS_WHEEL_SPECS.map((w) => (
        <g key={`${w.key}-inner`} stroke="currentColor">
          <ellipse cx={w.cx + w.innerDx} cy={w.cy} rx={w.rx} ry={w.ry} fill="var(--world-bg)" strokeWidth="1.25" />
          <path d={`M${w.cx} ${w.cy + w.ry}H${w.cx + w.innerDx}M${w.cx} ${w.cy - w.ry}H${w.cx + w.innerDx}`} strokeWidth="1.2" />
        </g>
      ))}

      {/* Main bus shell (side + wrapped front fascia in 3/4 perspective) */}
      <path
        d={`M54 289V162Q54 156 64 154L328 92Q428 91 ${frontTopR[0]} ${frontTopR[1]}Q521 117 521 129L520 242Q520 278 517 315Q515 327 501 330Q424 342 350 340Q333 340 326 333L260 326A25 46 -6 0 0 210 317L116 300A19 33 -6 0 0 78 293L60 290Q54 289 54 289Z`}
        fill="var(--world-bg)"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Side A-pillar & curved corner edge dividing side plane from front face */}
      <path d="M328 96Q321 172 324 244Q324 294 329 335" stroke="currentColor" strokeWidth="1" opacity=".55" />

      {/* Left side windows (receding in perspective) + driver quarter window */}
      <g stroke="currentColor" strokeLinejoin="round">
        {BUS_SIDE_WINDOWS.map((win) => (
          <g key={win.key}>
            <path d={win.d} strokeWidth=".9" opacity=".8" />
            <path d={win.sash} strokeWidth=".6" opacity=".4" />
          </g>
        ))}
        <path d={`M${quarterTL[0]} ${quarterTL[1]}L${quarterTR[0]} ${quarterTR[1]}L${quarterBR[0]} ${quarterBR[1]}L${quarterBL[0]} ${quarterBL[1]}Z`} strokeWidth="1.05" />
      </g>

      {/* Side waist beltline, luggage bay seams & rear side vent */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${beltL[0]} ${beltL[1]}L${beltR[0]} ${beltR[1]}`} strokeWidth=".85" opacity=".55" />
        <path d="M56 266L208 286M262 294L325 304" strokeWidth=".65" opacity=".4" />
        {BUS_LUGGAGE_DIVIDERS.map((div) => (
          <path key={div.x} d={div.d} strokeWidth=".7" opacity=".45" />
        ))}
        <path d={`M${ventTL[0]} ${ventTL[1]}L${ventTR[0]} ${ventTR[1]}L${ventBR[0]} ${ventBR[1]}L${ventBL[0]} ${ventBL[1]}Z`} strokeWidth=".85" opacity=".7" />
        {[0.25, 0.5, 0.75].map((f) => {
          const y0 = ventTL[1] + (ventBL[1] - ventTL[1]) * f;
          const y1 = ventTR[1] + (ventBR[1] - ventTR[1]) * f;
          return <path key={f} d={`M${ventTL[0]} ${y0.toFixed(1)}L${ventTR[0]} ${y1.toFixed(1)}`} strokeWidth=".6" opacity=".45" />;
        })}
        <ellipse cx="290" cy="272" rx="3" ry="1.8" strokeWidth=".75" opacity=".6" />
      </g>

      {/* Panoramic front windshield, subtle interior & twin wipers */}
      <g stroke="currentColor" strokeLinejoin="round">
        <path
          d="M337 109Q428 103 507 118Q515 120 515 129L514 234Q432 248 334 238Q331 174 337 109Z"
          strokeWidth="1.25"
        />
        <path d="M337 120Q428 114 513 128" strokeWidth=".6" opacity=".35" />
        {/* Subtle interior passenger seats & dashboard contour */}
        <g opacity=".32" strokeWidth=".75">
          <path d="M352 216Q430 222 498 212" />
          <path d="M394 188Q402 174 414 184V212M426 186Q436 172 448 184V211M460 189Q469 176 479 187V210" />
          <path d="M356 196L382 190L390 218" />
          <path d="M362 146L398 116M452 204L492 162" strokeWidth=".6" />
        </g>
        {/* Twin windshield wipers */}
        <path d="M354 240L422 227M496 237L432 226" strokeWidth="1.35" strokeLinecap="round" opacity=".8" />
      </g>

      {/* Front fascia: swept wrap-around headlamps, chrome grille bar, lower intake & fog lamps */}
      <g stroke="currentColor" strokeLinejoin="round">
        <path d="M330 245Q428 258 516 242" strokeWidth=".75" opacity=".5" />
        {/* Left triple-projector headlamp cluster */}
        <path d="M338 263L392 272Q395 277 391 284L352 280Q336 276 338 263Z" strokeWidth="1.15" />
        <circle cx="350" cy="272" r="3.6" strokeWidth=".8" opacity=".8" />
        <circle cx="364" cy="275" r="4" strokeWidth=".8" opacity=".8" />
        <circle cx="378" cy="277" r="4.3" strokeWidth=".8" opacity=".8" />
        {/* Center horizontal chrome trim bar */}
        <path d="M392 273Q436 279 478 271L478 277Q436 285 392 280Z" fill="var(--world-bg)" strokeWidth="1.15" />
        {/* Right swept wrap-around headlamp cluster */}
        <path d="M478 271Q500 267 516 259Q517 268 509 274L478 277Z" strokeWidth="1.15" />
        <circle cx="486" cy="273" r="3.8" strokeWidth=".8" opacity=".8" />
        <circle cx="498" cy="270" r="3.3" strokeWidth=".8" opacity=".8" />
        <circle cx="508" cy="266" r="2.7" strokeWidth=".8" opacity=".8" />
        {/* Upper grille trapezoid */}
        <path d="M384 280L486 277L472 302Q434 308 398 303Z" strokeWidth="1.1" />
        <path d="M392 288H479M396 295H475" strokeWidth=".65" opacity=".5" />
        {/* Swept fog lamps, license plate & lower air dam */}
        <path d="M340 296Q355 301 365 316Q350 322 338 311Z" strokeWidth=".95" opacity=".8" />
        <circle cx="351" cy="310" r="3.5" strokeWidth=".8" opacity=".75" />
        <path d="M513 291Q503 296 497 310Q508 314 514 303Z" strokeWidth=".95" opacity=".8" />
        <circle cx="505" cy="303" r="2.9" strokeWidth=".8" opacity=".75" />
        <rect x="422" y="308" width="24" height="9" rx="1.5" strokeWidth=".85" opacity=".75" />
        <path d="M374 324L492 317L484 327Q434 332 382 330Z" strokeWidth="1" opacity=".8" />
      </g>

      {/* Left A-pillar mirror & right overhanging transit mirror */}
      <g stroke="currentColor" strokeLinejoin="round">
        <path d="M312 184H302M312 206H302" strokeWidth="1" />
        <rect x="290" y="180" width="12" height="31" rx="2.5" fill="var(--world-bg)" strokeWidth="1.15" />
        <path d="M511 122Q537 112 552 122V144M513 134Q535 126 550 136" strokeWidth="1.25" fill="none" />
        <rect x="544" y="143" width="16" height="42" rx="3" fill="var(--world-bg)" strokeWidth="1.35" />
      </g>

      {/* Rear & front perspective elliptical wheels */}
      {BUS_WHEEL_SPECS.map((w) => (
        <g key={w.key} stroke="currentColor">
          <ellipse cx={w.cx} cy={w.cy} rx={w.rx} ry={w.ry} fill="var(--world-bg)" strokeWidth="1.65" />
          <ellipse cx={w.cx} cy={w.cy} rx={w.rx * 0.78} ry={w.ry * 0.8} strokeWidth=".6" opacity=".55" />
          <ellipse cx={w.cx} cy={w.cy} rx={w.rx * 0.58} ry={w.ry * 0.6} strokeWidth="1.15" />
          {Array.from({ length: w.lugs }, (_, i) => {
            const a = (i / w.lugs) * Math.PI * 2;
            const lx = w.cx + Math.cos(a) * w.rx * 0.4;
            const ly = w.cy + Math.sin(a) * w.ry * 0.42;
            return <circle key={i} cx={lx.toFixed(1)} cy={ly.toFixed(1)} r={w.key === "front" ? 1.5 : 1.1} strokeWidth=".75" opacity=".75" />;
          })}
          <ellipse cx={w.cx} cy={w.cy} rx={w.rx * 0.22} ry={w.ry * 0.23} fill="var(--world-bg)" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

const MAP_GRID_X = [70, 120, 170, 220];
const MAP_GRID_Y = [84, 121, 158];

function PicmybusMapCard() {
  return (
    <svg viewBox="0 0 290 245" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Live PicMyBus corridor map showing bus KL-15 moving along NH544 past Palakkad and Thrissur toward Kochi">
      {/* Card shell */}
      <rect x="8" y="8" width="274" height="229" rx="6" fill="var(--world-bg)" stroke="currentColor" strokeWidth="1.2" />

      {/* Header bar */}
      <circle cx="24" cy="27" r="2.8" fill="var(--signal)" />
      <text x="32" y="30" fill="currentColor" fontSize="8.5" fontWeight="600" letterSpacing=".7">LIVE MAP</text>
      <text x="268" y="30" textAnchor="end" fill="currentColor" fontSize="8" opacity=".6">64 KM/H</text>
      <path d="M20 40h250" stroke="currentColor" strokeWidth=".75" opacity=".45" />

      {/* Map grid & corner crop brackets */}
      <g stroke="currentColor" strokeWidth=".5" opacity=".12">
        {MAP_GRID_X.map((x) => (
          <path key={x} d={`M${x} 48V194`} />
        ))}
        {MAP_GRID_Y.map((y) => (
          <path key={y} d={`M20 ${y}H270`} />
        ))}
      </g>
      <path d="M20 56V48h8M262 48h8v8M20 186v8h8M262 194h8v-8" stroke="currentColor" strokeWidth=".85" opacity=".45" />

      {/* Subtle coastal/backwater & secondary arterial road contours */}
      <g stroke="currentColor" strokeWidth=".7" opacity=".18">
        <path d="M42 48Q54 96 36 142T48 194" />
        <path d="M20 106Q112 92 178 114T270 98" />
        <path d="M88 48Q104 122 138 194" />
      </g>

      {/* Remaining NH544 corridor route ahead */}
      <path
        d="M136 132C116 144 98 156 82 174"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="4 3.5"
        strokeLinecap="round"
        opacity=".5"
      />

      {/* Active traversed highway route in signal */}
      <path
        d="M244 62C228 78 208 82 194 92C178 104 164 114 148 124L136 132"
        stroke="var(--signal)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Route waypoints: Palakkad -> Thrissur -> Kochi */}
      <g fill="currentColor" fontSize="6.8" letterSpacing=".4">
        <circle cx="194" cy="92" r="3" />
        <text x="186" y="88" textAnchor="end" opacity=".75">PALAKKAD</text>

        <circle cx="148" cy="124" r="3" fill="var(--signal)" />
        <text x="140" y="118" textAnchor="end" opacity=".85">THRISSUR</text>

        <circle cx="82" cy="174" r="6" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".4" />
        <circle cx="82" cy="174" r="3.2" fill="var(--world-bg)" stroke="currentColor" strokeWidth="1.2" />
        <text x="93" y="177" fontSize="7.4" fontWeight="600">KOCHI</text>
      </g>

      {/* Live GPS bus beacon & radar ring */}
      <circle cx="136" cy="132" r="22" stroke="var(--signal)" strokeWidth=".7" strokeDasharray="2.5 2.5" opacity=".32" />
      <circle className="mesa-map-halo" cx="136" cy="132" r="9.5" stroke="var(--signal)" strokeWidth="1.1" fill="var(--signal)" fillOpacity=".14" />
      <circle cx="136" cy="132" r="4.5" fill="var(--signal)" stroke="var(--world-bg)" strokeWidth="1.2" />

      {/* Technical callout tag revealed when thread arrives */}
      <g className="mesa-delivery-status">
        <path d="M141 135L164 152H178" stroke="var(--signal)" strokeWidth=".9" />
        <rect x="178" y="141" width="64" height="22" rx="2" fill="var(--world-fg)" />
        <text x="210" y="150.5" textAnchor="middle" fill="var(--world-bg)" fontSize="6.5" fontWeight="600" letterSpacing=".5">KL-15</text>
        <text x="210" y="159" textAnchor="middle" fill="var(--signal)" fontSize="5.8" letterSpacing=".4">LIVE GPS</text>
      </g>

      {/* Footer telemetry */}
      <path d="M20 202h250" stroke="currentColor" strokeWidth=".75" opacity=".45" />
      <text x="20" y="217" fill="currentColor" fontSize="7" opacity=".55">10.0159° N · 76.3419° E</text>
      <text x="20" y="229" fill="currentColor" fontSize="8" fontWeight="600" letterSpacing=".5">NH544 CORRIDOR</text>
      <text className="mesa-delivery-status" x="270" y="224" textAnchor="end" fill="var(--signal)" fontSize="8" fontWeight="600" letterSpacing=".5">ON ROUTE</text>
    </svg>
  );
}

const PICMYBUS_ARRIVALS = [
  { code: "KL-15", route: "Thrissur Fast", eta: "2 MIN", status: "ON TIME" },
  { code: "KA-01", route: "BLR Sleeper", eta: "14 MIN", status: "LIVE GPS" },
  { code: "KL-07", route: "Palakkad Exp", eta: "28 MIN", status: "SCHED" },
];

function PicmybusScheduleCard() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mesa-schedule">
      <div className="mesa-schedule-head">
        <span className="mesa-schedule-live">
          <span className="mesa-schedule-dot" aria-hidden="true" />
          LIVE ARRIVALS
        </span>
        <span className="mesa-schedule-hub">VYTILLA HUB</span>
      </div>
      <div className="mesa-schedule-list">
        {PICMYBUS_ARRIVALS.map((bus, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={bus.code}
              type="button"
              className={`mesa-schedule-row${isActive ? " is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="mesa-schedule-code">{bus.code}</span>
              <span className="mesa-schedule-route">{bus.route}</span>
              <span className="mesa-schedule-eta">{bus.eta}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Toggle individual project visibility without deleting project code.
const VISIBLE_PROJECTS = {
  eigna: true, // 01 / Motorcycle Platform (Redline Garage)
  orbit: true, // 02 / Calisthenics Skill Tree (Island)
  mesa: true, // 03 / Transit Intelligence (PicMyBus)
  papertrail: false, // 04 / Backend Engineering (Spring Boot APIs)
  scribe: false, // 05 / Android Engineering (Android Architecture)
  creditflow: false, // 06 / Application Development (Mobile Systems)
};

export default function Projects() {
  return (
    <div className="project-worlds" id="projects">
      {VISIBLE_PROJECTS.eigna && (
        <article id="eigna" className="project-world world-eigna world-light" data-world="eigna" data-thread-scene="world-eigna" aria-labelledby="eigna-title"><p className="world-kicker">01{/*   */} / {/*   */}Motorcycle Platform</p><p className="world-description"><span className="project-statement-desktop">Explore motorcycle specifications, compare performance figures<br/>and discover bikes through a dedicated Android experience.</span><span className="project-statement-mobile"><span>Explore motorcycle specifications,</span><span>compare performance figures and</span><span>discover bikes through a dedicated Android experience.</span></span></p><div className="world-composition"><div className="eigna-objects" aria-label="One connected property record: occupied flat, signed lease, inspection, completed wall repair, rent, financials and tax"><div className="world-object eigna-flat" data-eigna="property" data-thread-scrub="true"><svg className="eigna-tyre-spray" viewBox="0 0 1024 682" fill="var(--black)" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 3, pointerEvents: "none" }}>{EIGNA_MUD_GRANULES.map((g) => (<g key={g.id} className="eigna-mud-grain" opacity="0">{g.shape ? <path d={g.shape} /> : <circle cx="0" cy="0" r={g.r} />}</g>))}</svg><div className="eigna-rear-wheel-clip" style={{ position: "absolute", left: "4.4189%", top: "46.9941%", width: "29.6875%", height: "44.5748%", transform: "scale(0.9899, 1.0034)", transformOrigin: "50% 50%", zIndex: 1, pointerEvents: "none" }}><img className="eigna-rear-wheel" src={motorcycleRearWheelImg} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", display: "block", transformOrigin: "50% 50%", willChange: "transform" }} /></div><img src={motorcycleChassisImg} alt="Honda CB300R Motorcycle Drawing" style={{ position: "relative", zIndex: 2, width: "100%", height: "auto", display: "block" }} /></div><div className="world-object eigna-gauge"><svg viewBox="0 0 370 225" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Motorcycle dual gauge showing 157 km/h speed and 7,500 RPM"><path d="M164 68Q185 74 206 68M164 138Q185 132 206 138" stroke="currentColor" strokeWidth=".85" opacity=".55" /><g><circle cx="96" cy="103" r="76" fill="var(--world-bg)" stroke="currentColor" strokeWidth=".95" /><circle cx="96" cy="103" r="70" stroke="currentColor" strokeWidth=".5" opacity=".35" /><path d="M51.45 147.55A63 63 0 1 1 140.55 147.55" stroke="currentColor" strokeWidth=".6" opacity=".4" /><path d="M51.45 147.55L57.11 141.89M35.15 119.31L42.87 117.24M35.15 86.69L42.87 88.76M51.45 58.45L57.11 64.11M79.69 42.15L81.76 49.87M112.31 42.15L110.24 49.87M140.55 58.45L134.89 64.11M156.85 86.69L149.13 88.76M156.85 119.31L149.13 117.24M140.55 147.55L134.89 141.89" stroke="currentColor" strokeWidth="1.1" /><path d="M41.44 134.50L45.34 132.25M33.00 103.00L37.50 103.00M41.44 71.50L45.34 73.75M64.50 48.44L66.75 52.34M96.00 40.00L96.00 44.50M127.50 48.44L125.25 52.34M150.56 71.50L146.66 73.75M159.00 103.00L154.50 103.00M150.56 134.50L146.66 132.25" stroke="currentColor" strokeWidth=".65" opacity=".6" /><g fill="currentColor" fontSize="7.2" opacity=".85"><text x="63.83" y="137.67" textAnchor="middle">0</text><text x="52.05" y="117.28" textAnchor="middle">20</text><text x="52.05" y="93.72" textAnchor="middle">40</text><text x="63.83" y="73.33" textAnchor="middle">60</text><text x="84.22" y="61.55" textAnchor="middle">80</text><text x="107.78" y="61.55" textAnchor="middle">100</text><text x="128.17" y="73.33" textAnchor="middle">120</text><text x="139.95" y="93.72" textAnchor="middle">140</text><text x="139.95" y="117.28" textAnchor="middle">160</text><text x="128.17" y="137.67" textAnchor="middle">180</text></g><text x="96" y="79" textAnchor="middle" fill="currentColor" fontSize="6.2" letterSpacing=".9" opacity=".55">SPEED</text><rect x="73" y="128" width="46" height="28" rx="2" stroke="currentColor" strokeWidth=".55" opacity=".3" /><text className="eigna-speed-value" x="96" y="144" textAnchor="middle" fill="currentColor" fontSize="14.5" fontWeight="600" style={{ fontVariantNumeric: "tabular-nums" }}>157</text><text x="96" y="153" textAnchor="middle" fill="currentColor" fontSize="5.8" letterSpacing=".6" opacity=".6">KM/H</text><path className="eigna-speed-needle" d="M83.22 100.63L95.60 105.16L147.13 112.48L96.40 100.84Z" fill="currentColor" /><circle cx="96" cy="103" r="5.5" fill="var(--world-bg)" stroke="currentColor" strokeWidth="1.1" /><circle cx="96" cy="103" r="2" fill="currentColor" /></g><g><circle cx="274" cy="103" r="76" fill="var(--world-bg)" stroke="currentColor" strokeWidth=".95" /><circle cx="274" cy="103" r="70" stroke="currentColor" strokeWidth=".5" opacity=".35" /><path d="M229.45 147.55A63 63 0 1 1 335.79 115.29" stroke="currentColor" strokeWidth=".6" opacity=".4" /><path d="M333.83 114.9A61 61 0 0 1 317.13 146.13" stroke="var(--signal)" strokeWidth="3.5" opacity=".88" /><path d="M229.45 147.55L235.11 141.89M215.8 127.11L223.19 124.05M211.0 103.0L219.0 103.0M215.8 78.89L223.19 81.95M229.45 58.45L235.11 64.11M249.89 44.8L252.95 52.19M274.0 40.0L274.0 48.0M298.11 44.8L295.05 52.19M318.55 58.45L312.89 64.11M332.2 78.89L324.81 81.95M337.0 103.0L329.0 103.0" stroke="currentColor" strokeWidth="1.1" /><path d="M221.62 138.0L225.36 135.5M212.21 115.29L216.62 114.41M212.21 90.71L216.62 91.59M221.62 68.0L225.36 70.5M239.0 50.62L241.5 54.36M261.71 41.21L262.59 45.62M286.29 41.21L285.41 45.62M309.0 50.62L306.5 54.36M326.38 68.0L322.64 70.5M335.79 90.71L331.38 91.59" stroke="currentColor" strokeWidth=".65" opacity=".6" /><path d="M332.2 127.11L324.81 124.05M318.55 147.55L312.89 141.89" stroke="var(--signal)" strokeWidth="1.2" /><path d="M335.79 115.29L331.38 114.41M326.38 138.0L322.64 135.5" stroke="var(--signal)" strokeWidth=".75" /><g fill="currentColor" fontSize="7.2" opacity=".85"><text x="241.83" y="137.67" textAnchor="middle">0</text><text x="231.96" y="122.91" textAnchor="middle">1</text><text x="228.5" y="105.5" textAnchor="middle">2</text><text x="231.96" y="88.09" textAnchor="middle">3</text><text x="241.83" y="73.33" textAnchor="middle">4</text><text x="256.59" y="63.46" textAnchor="middle">5</text><text x="274.0" y="60.0" textAnchor="middle">6</text><text x="291.41" y="63.46" textAnchor="middle">7</text><text x="306.17" y="73.33" textAnchor="middle">8</text><text x="316.04" y="88.09" textAnchor="middle">9</text><text x="319.5" y="105.5" textAnchor="middle">10</text></g><g fill="var(--signal)" fontSize="7.2" fontWeight="600"><text x="316.04" y="122.91" textAnchor="middle">11</text><text x="306.17" y="137.67" textAnchor="middle">12</text></g><text x="274" y="79" textAnchor="middle" fill="currentColor" fontSize="6.2" letterSpacing=".9" opacity=".55">RPM</text><text x="274" y="87" textAnchor="middle" fill="currentColor" fontSize="4.8" letterSpacing=".5" opacity=".45">×1000</text><rect x="250" y="128" width="48" height="28" rx="2" stroke="currentColor" strokeWidth=".55" opacity=".3" /><text className="eigna-rpm-value" x="274" y="144" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600" style={{ fontVariantNumeric: "tabular-nums" }}>7,500</text><text x="274" y="153" textAnchor="middle" fill="currentColor" fontSize="5.8" letterSpacing=".6" opacity=".6">RPM</text><path className="eigna-rpm-needle" d="M266.78 113.81L275.83 104.22L302.89 59.76L272.17 101.78Z" fill="var(--signal)" /><circle cx="274" cy="103" r="5.5" fill="var(--world-bg)" stroke="currentColor" strokeWidth="1.1" /><circle cx="274" cy="103" r="2.2" fill="var(--signal)" /></g><g fill="currentColor" fontSize="10.5" letterSpacing=".8" opacity=".75"><text x="96" y="204" textAnchor="middle">SPEEDOMETER</text><text x="274" y="204" textAnchor="middle">TACHOMETER</text></g></svg></div><div className="world-object eigna-torque"><svg viewBox="0 0 205 218" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Honda CB300R torque curve graph, peak torque 27.5 Nm at 7,500 RPM"><defs><linearGradient id="redline-torque-fill" x1="0" y1="124" x2="0" y2="184" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="currentColor" stopOpacity="0.14" /><stop offset="100%" stopColor="currentColor" stopOpacity="0" /></linearGradient><clipPath id="redline-torque-clip"><rect className="eigna-torque-clip-rect" x="34" y="120" width="150" height="66" /></clipPath></defs><path d="M1 1h203v216H1Z" fill="var(--world-bg)" stroke="currentColor" strokeWidth=".85" /><path d="M20 56h165M20 109h165" stroke="currentColor" strokeWidth=".6" opacity=".4" /><g fill="currentColor"><text x="20" y="29" fontSize="12">TORQUE CURVE</text><g fontSize="8" opacity=".6"><text x="20" y="45">CB300R</text><text x="185" y="45" textAnchor="end">286 CC</text><text x="20" y="72">PEAK TORQUE</text><text x="185" y="72" textAnchor="end">DYNO</text></g><text x="20" y="97" fontSize="20" style={{ fontVariantNumeric: "tabular-nums" }}><tspan className="eigna-torque-value">27.5</tspan> Nm</text><text x="185" y="97" textAnchor="end" fontSize="8.5" opacity=".6">@ 7.5K RPM</text></g><g stroke="currentColor" strokeWidth=".5" opacity=".16"><path d="M34 124h151M34 154h151" /><path d="M75 122v62M108 122v62M141 122v62M174 122v62" /></g><path d="M34 122v62h151" stroke="currentColor" strokeWidth=".75" opacity=".55" /><g fill="currentColor" fontSize="7" opacity=".55"><text x="30" y="127" textAnchor="end">30</text><text x="30" y="157" textAnchor="end">20</text><text x="30" y="186" textAnchor="end">10</text><text x="42" y="195" textAnchor="middle">2K</text><text x="75" y="195" textAnchor="middle">4K</text><text x="108" y="195" textAnchor="middle">6K</text><text x="141" y="195" textAnchor="middle">8K</text><text x="174" y="195" textAnchor="middle">10K</text><text x="34" y="208">RPM</text></g><text x="185" y="208" textAnchor="end" fontSize="7" fill="var(--signal)">REDLINE 10.5K</text><path clipPath="url(#redline-torque-clip)" d="M36 169C54 157 74 146 98 138C114 133 124 131.5 133 131.5C145 131.5 158 135 181 149V184H36Z" fill="url(#redline-torque-fill)" /><path className="eigna-torque-drop" d="M133 131.5V184" stroke="var(--signal)" strokeWidth=".7" strokeDasharray="2 2" opacity=".7" /><path className="eigna-torque-curve" pathLength="1" strokeDasharray="1" strokeDashoffset="0" d="M36 169C54 157 74 146 98 138C114 133 124 131.5 133 131.5C145 131.5 158 135 181 149" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle className="eigna-torque-tracer" cx="36" cy="169" r="2" fill="var(--signal)" opacity="0" /><g className="eigna-torque-peak"><circle cx="133" cy="131.5" r="5.5" stroke="var(--signal)" strokeWidth=".75" opacity=".55" /><circle cx="133" cy="131.5" r="2.4" fill="var(--signal)" /></g></svg></div><div className="world-object eigna-lease" data-eigna="lease" data-thread-scrub="true" aria-hidden="true" style={{ visibility: "hidden", pointerEvents: "none" }}><svg viewBox="0 0 205 218" aria-hidden="true" /></div><div className="world-object eigna-inspection" data-eigna="inspection" data-thread-scrub="true" aria-hidden="true" style={{ visibility: "hidden", pointerEvents: "none" }}><svg viewBox="0 0 370 225" aria-hidden="true" /></div><div className="world-object eigna-repair" data-eigna="repair" data-thread-scrub="true"><svg viewBox="0 0 400 275" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Motorcycle workshop spanner wrench"><g className="eigna-wrench" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" transform="translate(-9 5) rotate(-12 180 100)"><path d="M40 169 204 49C201 22 224 4 253 9L235 39 248 62 274 62 292 32C308 59 297 87 270 95C259 98 249 97 239 93L62 215C31 231 10 187 40 169Z" fill="var(--world-bg)" /><circle cx="49" cy="193" r="10" /><path d="M69 185 215 76M72 193 219 84M227 32l-6 9 20 34h39l6-10" opacity=".45" /></g></svg></div><div className="world-object eigna-book"><svg viewBox="0 0 720 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Honda CB300R Owner Workshop Manual and Spec Sheet: Wheelbase 1,406 mm, Seat Height 799 mm, Kerb Weight 146 kg, Max Power 31.1 BHP at 9,000 RPM, 0-60 km/h 5.7 seconds, 6-speed transmission."><g stroke="currentColor" strokeWidth=".85" fill="var(--world-bg)"><path d="M7 15 342 6Q358 7 365 14Q374 8 393 10L712 13 719 265 377 265Q362 260 349 264L1 263Z" /><path d="m12 9 332-5q13 0 21 10q13-8 28-8l315 2 6 251-337 1q-15-6-28 0L6 257Z" /><path d="M18 1 342 1Q357 2 365 12Q378 3 393 3L703 3 707 252 382 253Q371 251 365 257Q356 251 343 252L12 250Z" /><path d="M365 12v245m-5-239v231m11-235v234" opacity=".45" /></g><g stroke="currentColor" strokeWidth=".6" opacity=".5"><path d="M43 58h283M43 189h283M402 58h270M402 189h270" /></g><g fill="currentColor" fontSize="12"><text className="manual-header" x="43" y="37">CB300R / 286CC</text><text className="manual-header" x="402" y="37">SPEC / 01</text></g><g data-eigna="ledger" data-thread-scrub="true"><defs><pattern id="cb300r-bp-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke="currentColor" strokeWidth=".35" opacity=".13" /></pattern></defs><rect x="84" y="64" width="198" height="100" fill="url(#cb300r-bp-grid)" /><path d="M84 70V64H90M276 64H282V70M84 158V164H90M276 164H282V158" stroke="currentColor" strokeWidth=".55" opacity=".35" /><path d="M50 164.2H282" stroke="currentColor" strokeWidth=".55" opacity=".35" strokeDasharray="3 2" /><g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><circle cx="125.4" cy="139.7" r="23.2" strokeWidth="1.05" fill="var(--world-bg)" /><circle cx="125.4" cy="139.7" r="20.6" strokeWidth=".4" opacity=".35" /><circle cx="125.4" cy="139.7" r="16.6" strokeWidth=".7" /><path d="M128.8 140.5L141.9 141.6M128.8 140.5L140.9 145.8M125.6 143.2L128.7 156.0M125.6 143.2L124.4 156.3M122.2 141.0L110.9 147.9M122.2 141.0L109.3 143.9M123.2 137.0L113.2 128.5M123.2 137.0L116.5 125.7M127.3 136.7L132.3 124.6M127.3 136.7L135.9 126.9" strokeWidth=".5" opacity=".55" /><circle cx="125.4" cy="139.7" r="8.6" strokeWidth=".55" strokeDasharray="1.6 1.2" opacity=".7" /><circle cx="125.4" cy="139.7" r="3" strokeWidth=".75" fill="var(--world-bg)" /><circle cx="231.0" cy="140.8" r="23.4" strokeWidth="1.05" fill="var(--world-bg)" /><circle cx="231.0" cy="140.8" r="20.8" strokeWidth=".4" opacity=".35" /><circle cx="231.0" cy="140.8" r="17.0" strokeWidth=".7" /><path d="M234.0 142.7L246.5 147.9M234.0 142.7L244.1 151.6M230.2 144.2L229.1 157.7M230.2 144.2L224.8 156.6M227.5 141.0L214.3 144.2M227.5 141.0L214.0 139.8M229.7 137.6L222.6 126.0M229.7 137.6L226.7 124.3M233.7 138.6L242.5 128.3M233.7 138.6L245.3 131.7" strokeWidth=".5" opacity=".55" /><circle cx="231.0" cy="140.8" r="12.2" strokeWidth=".55" strokeDasharray="1.6 1.2" opacity=".75" /><circle cx="231.0" cy="140.8" r="3" strokeWidth=".75" fill="var(--world-bg)" /><path d="M197.7 109.4L167.3 125.4L158.3 116.2L193.2 103.4L197.7 109.4M167.3 125.4L166.3 135.4L178.5 124.2L184.6 107.2L194.5 111.0" strokeWidth=".7" opacity=".8" /><path d="M165.7 109.4L157.7 116.2L143.3 108.2M151.0 114.2L137.8 121.0L147.4 120.3L151.0 114.2" strokeWidth=".6" opacity=".65" /><path d="M153.8 118.1L157.4 126.1" strokeWidth="1.1" strokeDasharray="1.2 1.2" opacity=".7" /><path d="M177.8 117.8L194.2 115.8L198.6 129.9L183.9 133.4ZM167.3 145.9L171.4 150.4L192.6 150.4L197.4 145.9L194.8 141.4L187.1 144.3L173.0 144.3Z" strokeWidth=".75" fill="var(--world-bg)" /><path d="M179.8 121.3L194.5 119.4M181.4 125.1L195.8 123.2M182.6 129.0L197.4 127.0" strokeWidth=".45" opacity=".55" /><circle cx="179.8" cy="135.0" r="5.8" strokeWidth=".75" fill="var(--world-bg)" /><circle cx="179.8" cy="135.0" r="3.5" strokeWidth=".5" opacity=".55" /><path d="M164.1 138.6L123.1 140.2L123.1 137.3L161.5 132.5Z" strokeWidth=".75" fill="var(--world-bg)" /><path d="M159.0 129.3L167.0 133.4L163.4 143.0L160.2 141.8Z" strokeWidth=".6" fill="var(--world-bg)" opacity=".8" /><path d="M198.3 126.1Q196.4 137.9 187.8 144.0Q178.5 147.2 161.2 147.2" strokeWidth=".85" /><path d="M159.9 146.9L126.3 129.3L127.9 121.0L147.8 132.2L160.2 144.6Z" strokeWidth=".85" fill="var(--world-bg)" /><path d="M146.5 131.5L144.2 138.6" strokeWidth=".55" opacity=".6" /><path d="M123.4 100.5L102.3 104.6L102.3 105.9L110.6 106.2L100.7 122.6L99.4 122.2L106.5 107.2L122.2 104.0" strokeWidth=".65" opacity=".85" /><path d="M168.9 100.2Q166.6 103.4 159.6 103.7Q150.3 104.0 143.3 100.8L141.7 96.3Q140.1 94.1 136.9 94.1L120.6 93.8L117.7 95.7L127.0 101.8L143.3 108.8L165.7 109.4L170.5 101.1" strokeWidth=".85" fill="var(--world-bg)" /><path d="M119.9 95.4L137.8 101.8L143.3 106.6L168.2 107.5" strokeWidth=".5" opacity=".5" /><path d="M168.9 100.2Q168.9 95.7 174.3 92.5Q182.3 88.0 187.8 88.6Q197.0 89.6 201.8 93.1L208.2 99.5L196.7 102.1L189.7 100.2L170.5 101.1Z" strokeWidth=".9" fill="var(--world-bg)" /><path d="M170.2 96.0Q180.4 91.8 184.6 91.8L192.9 100.2M184.6 91.8L198.6 91.8" strokeWidth=".55" opacity=".55" /><path d="M192.2 100.2L196.7 102.1L210.2 101.8L211.1 106.9L204.4 127.4L198.3 123.5L195.4 112.6L192.2 107.5Z" strokeWidth=".8" fill="var(--world-bg)" /><path d="M206.3 133.4Q211.8 120.3 225.8 116.5Q235.8 115.2 240.9 118.7Q230.3 119.0 218.2 123.8Q210.8 128.6 206.3 133.4Z" strokeWidth=".75" fill="var(--world-bg)" /><path d="M218.5 117.0L231.0 140.8M219.4 116.5L231.8 140.2" strokeWidth=".7" /><path d="M207.9 95.0L211.1 93.8L220.1 116.2L216.9 117.8Z" strokeWidth=".85" fill="var(--world-bg)" /><path d="M218.2 134.7L221.4 134.4L223.0 142.7L219.4 143.0Z" strokeWidth=".65" fill="var(--world-bg)" /><path d="M218.5 94.1L222.6 94.4Q225.2 100.8 223.3 108.2L219.8 109.4L217.2 108.5Z" strokeWidth=".8" fill="var(--world-bg)" /><path d="M222.6 95.0Q224.6 100.8 223.0 107.5" strokeWidth=".5" opacity=".55" /><path d="M212.7 87.4L217.8 88.3L216.6 91.8L211.4 90.9Z" strokeWidth=".65" fill="var(--world-bg)" /><path d="M210.5 94.1L205.0 85.4L200.2 81.6L198.0 83.8L203.1 88.3L207.9 94.1" strokeWidth=".75" fill="var(--world-bg)" /><path d="M205.7 82.2L205.0 71.7Q203.8 66.6 202.2 67.5Q200.6 71.0 200.9 73.6L204.7 74.9L205.0 71.7" strokeWidth=".65" fill="var(--world-bg)" /></g><g stroke="var(--signal)" strokeWidth=".7" opacity=".9"><path d="M74 103.7H153.2M74 164.2H100M78 103.7V164.2" /><path d="M76 107.2L78 103.7L80 107.2M76 160.7L78 164.2L80 160.7" fill="none" /><path d="M125.4 144.7V179M231.0 145.8V179M125.4 175H231.0" /><path d="M129.4 173L125.4 175L129.4 177M227.0 173L231.0 175L227.0 177" fill="none" /><circle cx="181.0" cy="129.9" r="4.2" fill="none" /><path d="M181.0 124.4V135.4M175.5 129.9H186.5" strokeWidth=".55" /><path d="M184.5 126.4L224 85H282" /></g><g fill="var(--signal)" fontSize="7.5"><text className="manual-dim" x="71" y="136.4" textAnchor="end">799 MM</text><text className="manual-dim" x="178.2" y="184.5" textAnchor="middle">1,406 MM</text><text className="manual-dim" x="285" y="87.5">146 KG</text></g><g className="manual-spec-row" fill="currentColor" fontSize="9.5"><text x="43" y="205" opacity=".65">WHEELBASE</text><text x="326" y="205" textAnchor="end">1,406 MM</text><text x="43" y="221" opacity=".65">SEAT HEIGHT</text><text x="326" y="221" textAnchor="end">799 MM</text><text x="43" y="237" opacity=".65">KERB WEIGHT</text><text x="326" y="237" textAnchor="end">146 KG</text></g></g><g data-eigna="tax" data-thread-scrub="true"><g className="manual-tabs" fill="currentColor" fontSize="8.5"><text x="402" y="78" opacity=".48">OVERVIEW</text><text x="497" y="78" textAnchor="middle" opacity=".48">PERFORMANCE</text><text x="568" y="78" textAnchor="middle" fontWeight="600">SPECS</text><text x="672" y="78" textAnchor="end" opacity=".48">ACCESSORIES</text></g><path d="M555 83H581" stroke="var(--signal)" strokeWidth="1.5" /><path d="M402 88h270M402 122h270M402 155h270" stroke="currentColor" strokeWidth=".5" opacity=".22" /><g className="manual-telemetry" fill="currentColor" fontSize="11"><text x="402" y="112" opacity=".65">MAX POWER</text><text x="672" y="112" textAnchor="end">31.1 BHP @ 9,000 RPM</text><text x="402" y="145" opacity=".65">0–60 KM/H</text><text x="672" y="145" textAnchor="end">5.7 S</text><text x="402" y="178" opacity=".65">TRANSMISSION</text><text x="672" y="178" textAnchor="end">6-SPEED</text></g></g><g stroke="currentColor" strokeWidth=".8" fill="var(--world-bg)"><ellipse cx="356" cy="39" rx="3" ry="5"></ellipse><ellipse cx="375" cy="39" rx="3" ry="5"></ellipse><path d="M356 39c-7-10 25-10 19 0m-19 0c-4-5 22-5 19 0" /></g><g stroke="currentColor" strokeWidth=".8" fill="var(--world-bg)"><ellipse cx="356" cy="123" rx="3" ry="5"></ellipse><ellipse cx="375" cy="123" rx="3" ry="5"></ellipse><path d="M356 123c-7-10 25-10 19 0m-19 0c-4-5 22-5 19 0" /></g><g stroke="currentColor" strokeWidth=".8" fill="var(--world-bg)"><ellipse cx="356" cy="210" rx="3" ry="5"></ellipse><ellipse cx="375" cy="210" rx="3" ry="5"></ellipse><path d="M356 210c-7-10 25-10 19 0m-19 0c-4-5 22-5 19 0" /></g></svg><div className="eigna-geography" role="group" aria-label="Specifications category"><button type="button" aria-pressed="true">ENGINE</button><span aria-hidden="true">/</span><button type="button" aria-pressed="false">PERFORMANCE</button></div></div></div><h3 id="eigna-title" className="world-title"><a data-cursor="VIEW" href="/work/eigna#main-content" aria-label="REDLINE GARAGE">REDLINE</a></h3><div className="world-title eigna-garage-title" aria-hidden="true">GARAGE</div></div><a className="world-link interaction-link" aria-label="Explore project: REDLINE GARAGE" data-cursor="VIEW" href="/work/eigna#main-content">EXPLORE PROJECT <span className="interaction-arrow" aria-hidden="true"><svg className="navigation-arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 20 20 4M7 4h13v13" /></svg></span></a></article>
      )}
      {VISIBLE_PROJECTS.orbit && (
        <article id="orbit" className="project-world world-orbit" data-world="orbit" data-thread-scene="world-orbit" aria-labelledby="orbit-title"><p className="world-kicker">02{/*   */} / {/*   */}Calisthenics Skill Tree</p><p className="world-description"><span className="project-statement-desktop">Explore calisthenics skill trees, trace prerequisite unlock paths<br/>and track 78 bodyweight progressions across a radial Android experience.</span><span className="project-statement-mobile"><span>Explore calisthenics skill trees,</span><span>trace prerequisite unlock paths and</span><span>track 78 progressions on Android.</span></span></p><div className="world-composition"><div className="world-object orbit-tracks"><svg viewBox="0 0 1100 490" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="550" cy="245" rx="520" ry="195" transform="rotate(-8 550 245)" stroke="currentColor" strokeDasharray="18 18" opacity=".35"></ellipse></svg></div><div className="world-object orbit-handstand"><img src={handstandImg} alt="Muscular calisthenics athlete holding a freestanding handstand in fine ink line art" style={{ width: "100%", height: "auto", display: "block" }} /></div><div className="world-object orbit-fragment orbit-mail" data-orbit="0"><svg viewBox="0 0 250 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="1" y="1" width="248" height="218" rx="3" fill="var(--world-bg)" stroke="currentColor" strokeWidth=".8" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="22" y="19" width="17" height="19"><circle cx="12" cy="12" r="2.5" /><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8" /></svg><text x="49" y="32" fill="currentColor" fontSize="10" letterSpacing=".8">PUSH LANE</text><path d="M22 46h206M22 176h206" stroke="currentColor" opacity=".25" /><g fill="currentColor"><text x="22" y="68" fontSize="13"><tspan x="22" dy="0">Category 01 / Push</tspan></text><text x="22" y="104" fontSize="9" opacity=".6">13 SKILLS · LEVEL 0–5</text><text x="22" y="130" fontSize="11"><tspan x="22" dy="0">Wall push-up → Dip</tspan><tspan x="22" dy="16">Chest-to-wall HS</tspan><tspan x="22" dy="16">Handstand push-up</tspan></text><text x="22" y="198" fontSize="9" letterSpacing=".5">8 LANES TOTAL</text></g></svg></div><div className="world-object orbit-fragment orbit-document" data-orbit="1"><HandstandSkillTree /></div><div className="world-object orbit-fragment orbit-brief" data-orbit="2"><svg viewBox="0 0 250 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="1" y="1" width="248" height="218" rx="3" fill="var(--world-bg)" stroke="currentColor" strokeWidth=".8" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="22" y="19" width="17" height="19"><path d="M4 18h16M6 12h12l-2-4H8z" /></svg><text x="49" y="32" fill="currentColor" fontSize="10" letterSpacing=".8">PLANCHE</text><path d="M22 46h206M22 176h206" stroke="currentColor" opacity=".25" /><g fill="currentColor"><text x="22" y="68" fontSize="13"><tspan x="22" dy="0">Straddle planche</tspan></text><text x="22" y="104" fontSize="9" opacity=".6">LEVEL 4 · EXPERT</text><text x="22" y="130" fontSize="11"><tspan x="22" dy="0">Target  10s hold</tspan><tspan x="22" dy="16">Prereq  Tuck planche</tspan><tspan x="22" dy="16">Unlocks Full planche</tspan></text><text x="22" y="198" fontSize="9" letterSpacing=".5">8 PROGRESSION NODES</text></g></svg></div><div className="world-object orbit-assistant" data-assistant="true"><svg viewBox="0 0 630 402" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Island maps 78 calisthenics skills across 8 lanes and 6 progression levels in a zoomable radial skill tree with prerequisite unlock paths."><path d="M1 1h628v400H1z" fill="var(--world-fg)" stroke="var(--world-bg)" strokeWidth=".8" /><g fill="var(--world-bg)"><text x="28" y="43" fontFamily="var(--font-display)" fontWeight="800" fontSize="22">ISLAND</text><text x="602" y="43" textAnchor="end" fontSize="10">8 Lanes. 78 Skills. One Radial Tree.</text></g><g stroke="var(--world-bg)" opacity=".5"><path d="M28 63h574M28 174h574M28 282h574" /></g><g color="var(--world-fg)"><circle cx="54" cy="121" r="24" fill="var(--world-bg)" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="43" y="110" width="22" height="22"><circle cx="12" cy="12" r="2.8" /><path d="M12 3v4.2M12 16.8V21M3 12h4.2M16.8 12H21M5.6 5.6l3 3M15.4 15.4l3 3M18.4 5.6l-3 3M8.6 15.4l-3 3" /></svg></g><g color="var(--world-fg)"><circle cx="54" cy="229" r="24" fill="var(--world-bg)" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="43" y="218" width="22" height="22"><circle cx="5" cy="18" r="2.2" /><circle cx="12" cy="12" r="2.2" /><circle cx="19" cy="6" r="2.2" /><path d="M6.8 16.4l3.4-2.8M13.8 10.4l3.4-2.8" /></svg></g><g color="var(--world-fg)"><circle cx="54" cy="337" r="24" fill="var(--world-bg)" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="43" y="326" width="22" height="22"><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12l2.5 2.5L15.8 9.5" /></svg></g><g fill="var(--world-bg)" fontSize="18"><text x="112" y="103"><tspan x="112">Navigate interconnected calisthenics skills,</tspan><tspan x="112" dy="25">trace prerequisite unlock paths, and</tspan><tspan x="112" dy="25">progress from Foundation to Elite.</tspan></text><text x="112" y="225">Planche Lean → Tuck → Straddle → Full</text><text x="112" y="332">Skill tree mapped</text></g><g fill="var(--world-bg)" fontSize="12" opacity=".75"><text x="112" y="250">PUSH · PULL · HANDSTAND · PLANCHE · LEVERS</text><text x="112" y="355">6 TIERS · VECTOR SILHOUETTES · ANDROID</text></g><g className="orbit-ready"><rect x="426" y="316" width="174" height="49" rx="5" stroke="var(--world-bg)" opacity=".7" /><circle cx="451" cy="340" r="13" fill="var(--world-bg)" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="443" y="332" width="16" height="16" color="var(--world-fg)"><path d="M5 12l5 5L20 6" /></svg><text x="474" y="345" fill="var(--world-bg)" fontSize="13">Explore Tree →</text></g></svg></div><h3 id="orbit-title" className="world-title"><a data-cursor="VIEW" href="/work/orbit#main-content">ISLAND</a></h3></div><a className="world-link interaction-link" aria-label="Explore project: ISLAND" data-cursor="VIEW" href="/work/orbit#main-content">EXPLORE PROJECT <span className="interaction-arrow" aria-hidden="true"><svg className="navigation-arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 20 20 4M7 4h13v13" /></svg></span></a></article>
      )}
      {VISIBLE_PROJECTS.mesa && (
        <article id="mesa" className="project-world world-mesa world-light" data-world="mesa" data-thread-scene="world-mesa" aria-labelledby="mesa-title"><p className="world-kicker">03{/*   */} / {/*   */}Transit Intelligence</p><p className="world-description"><span className="project-statement-desktop">Discover bus schedules, track live GPS<br/>locations through WebSocket-powered<br/>updates, and monitor bus arrivals in real time</span><span className="project-statement-mobile"><span>Discover bus schedules, track</span><span>live GPS locations through</span><span>WebSocket-powered updates, and</span><span>monitor bus arrivals in real time</span></span></p><div className="world-composition"><div className="world-object mesa-plate" data-meal="plate"><PicmybusBusIllustration /></div><div className="world-object mesa-map" data-meal="map"><PicmybusMapCard /></div><div className="world-object mesa-wallet" data-meal="wallet" data-thread-scrub="true" role="group" aria-label="Live bus route tracking from Bangalore to Kochi"><div className="mesa-track-head"><span className="mesa-track-live"><span className="mesa-track-pulse" aria-hidden="true" />LIVE TRACKING</span><span className="mesa-track-eta">KL-15 · <span className="mesa-track-dist">3.2 km</span></span></div><div className="mesa-track-route"><div className="mesa-track-point mesa-track-origin"><span className="mesa-track-code">BANGALORE</span><small className="mesa-track-time">DEP 21:00</small></div><div className="mesa-track-bar" aria-hidden="true"><div className="mesa-track-rail"><span className="mesa-track-fill" /><span className="mesa-track-node mesa-track-node-origin" /><span className="mesa-track-node mesa-track-node-stop is-passed" data-stop="0.34" style={{ left: "34%" }} /><span className="mesa-track-node mesa-track-node-stop is-passed" data-stop="0.60" style={{ left: "60%" }} /><span className="mesa-track-beacon"><span className="mesa-track-beacon-ring" /><span className="mesa-track-beacon-core" /></span><span className="mesa-track-node mesa-track-node-dest" /></div></div><div className="mesa-track-point mesa-track-dest"><span className="mesa-track-code">KOCHI</span><small className="mesa-track-time">ETA 06:30</small></div></div></div><div className="world-object mesa-ticket" data-meal="ticket"><svg viewBox="0 0 240 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fast Passenger schedule pass from Kochi at 08:40 to Thrissur at 10:15"><path d="M0 8L5 2L10 8L15 2L20 8L25 2L30 8L35 2L40 8L45 2L50 8L55 2L60 8L65 2L70 8L75 2L80 8L85 2L90 8L95 2L100 8L105 2L110 8L115 2L120 8L125 2L130 8L135 2L140 8L145 2L150 8L155 2L160 8L165 2L170 8L175 2L180 8L185 2L190 8L195 2L200 8L205 2L210 8L215 2L220 8L225 2L230 8L235 2L240 8V302L235 308L230 302L225 308L220 302L215 308L210 302L205 308L200 302L195 308L190 302L185 308L180 302L175 308L170 302L165 308L160 302L155 308L150 302L145 308L140 302L135 308L130 302L125 308L120 302L115 308L110 302L105 308L100 302L95 308L90 302L85 308L80 302L75 308L70 302L65 308L60 302L55 308L50 302L45 308L40 302L35 308L30 302L25 308L20 302L15 308L10 302L5 308L0 302Z" fill="var(--world-bg)" stroke="color-mix(in srgb, var(--world-fg) 12%, var(--world-bg))" strokeWidth=".6" /><g fill="var(--world-fg)" fontSize="12"><text x="23" y="47" fontWeight="500">ROUTE CONFIRMED</text><text x="23" y="97">Fast Passenger</text><text x="23" y="137">Kochi</text><text x="217" y="137" textAnchor="end">08:40</text><text x="23" y="163">Thrissur</text><text x="217" y="163" textAnchor="end">10:15</text><text x="23" y="249">Safe journey.</text></g><path d="M23 67h23M23 188h194" stroke="var(--world-fg)" strokeWidth=".7" /></svg></div><div className="world-object mesa-dashboard" data-meal="dashboard" data-thread-scrub="true" role="group" aria-label="PicMyBus live bus arrival schedule"><PicmybusScheduleCard /></div><h3 id="mesa-title" className="world-title"><a data-cursor="VIEW" href="/work/mealops#main-content">PICMYBUS</a></h3></div><a className="world-link interaction-link" aria-label="Explore project: PICMYBUS" data-cursor="VIEW" href="/work/mealops#main-content">EXPLORE PROJECT <span className="interaction-arrow" aria-hidden="true"><svg className="navigation-arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 20 20 4M7 4h13v13" /></svg></span></a></article>
      )}
      {VISIBLE_PROJECTS.papertrail && (
        <article id="papertrail" className="project-world papertrail-scan" data-world="papertrail" data-thread-scene="world-papertrail" aria-labelledby="papertrail-scan-title"><p className="world-kicker">04{/*   */} / {/*   */}Backend Engineering</p><div className="world-composition"><div className="scan-ledger scan-ledger-top"><svg viewBox="0 0 760 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="currentColor" strokeWidth=".8"><path d="M1 1h758v418H1zM1 63h758M1 105h758M485 1v62M398 63v356M461 63v356M548 63v356M688 63v356" /><path d="M1 150h758" /><path d="M1 193h758" /><path d="M1 236h758" /><path d="M1 279h758" /><path d="M1 322h758" /><path d="M1 365h758" /></g><g fill="currentColor" fontSize="14"><text x="24" y="38" fontSize="20">INVOICE</text><text x="575" y="38">No.</text><text x="28" y="89">DESCRIPTION</text><text x="416" y="89">QTY</text><text x="480" y="89">UNIT</text><text x="597" y="89">AMOUNT</text></g></svg></div><div className="scan-ledger scan-ledger-bottom"><svg viewBox="0 0 700 250" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="currentColor" strokeWidth=".8"><path d="M1 1h698v248H1zM1 50h698M1 95h698M1 140h698M395 1v248M443 1v248M680 1v248" /></g><g fill="currentColor" fontSize="14"><text x="20" y="32">SUBTOTAL</text><text x="20" y="78">TAX</text><text x="20" y="124">TOTAL</text><text x="501" y="32">1,280.00</text><text x="534" y="78">0.00</text><text x="501" y="124">1,280.00</text></g></svg></div><h3 className="world-title" id="papertrail-scan-title"><a data-cursor="VIEW" href="/work/papertrail#main-content">SPRING BOOT APIS</a></h3><div className="scan-paper scan-paper-acme"><svg viewBox="0 0 400 540" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ACME SUPPLY invoice"><path d="M1 1h398v538H1z" fill="var(--sheet)" stroke="var(--sheet-edge)" strokeWidth=".8" /><g fill="var(--black)"><text x="36" y="39" fontSize="14" fontWeight="500">ACME SUPPLY</text><text x="36" y="49" fontSize="5.5" letterSpacing="1" opacity=".6">TRADING CO.</text><g fontSize="6.5"><text x="313" y="41">SUPPLIES</text><text x="313" y="51">EQUIPMENT</text><text x="313" y="61">SOLUTIONS</text></g><text x="36" y="108" fontSize="26" fontFamily="var(--font-display)" fontWeight="650" letterSpacing="1.4">INVOICE</text></g><g stroke="var(--black)" strokeWidth=".6" opacity=".65"><path d="M36 77h328M36 125h328M36 190h328v103H36zM36 210h328M172 190v103M211 190v103M278 190v103" /></g><g fill="var(--black)" opacity=".28"><path d="M36 139h73v5H36z M36 150h46v5H36z M36 161h54v5H36z" /><path d="M253 140h110v4H253z M253 151h97v4H253z M253 162h83v4H253z" /><path d="M40 221h88v5H40z M181 221h16v5h-16z M225 221h28v5h-28z M302 221h30v5H302z M40 239h62v5H40z M181 239h16v5h-16z M225 239h28v5h-28z M302 239h43v5H302z M40 257h88v5H40z M181 257h16v5h-16z M225 257h28v5h-28z M302 257h30v5H302z M40 275h62v5H40z M181 275h16v5h-16z M225 275h28v5h-28z M302 275h43v5H302z" /><path d="M176 376h93v4H176z M176 387h80v4H176z M176 398h67v4H176z" /></g><g fill="var(--black)" fontSize="7.5" letterSpacing=".5"><text x="39" y="204">DESCRIPTION</text><text x="181" y="204">QTY</text><text x="227" y="204">UNIT</text><text x="303" y="204">AMOUNT</text></g><g fill="var(--black)" opacity=".25"><path d="M36 330h126v5H36z M36 350h97v5H36z M36 370h97v5H36z M36 390h126v5H36z M36 410h97v5H36z M36 430h97v5H36z M200 330h126v5H200z M200 350h97v5H200z M200 370h97v5H200z M200 390h126v5H200z M200 410h97v5H200z M200 430h97v5H200z" /></g></svg></div><div className="scan-paper scan-paper-river"><svg viewBox="0 0 400 540" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RIVER &amp; CO. invoice"><path d="M1 1h398v538H1z" fill="var(--sheet)" stroke="var(--sheet-edge)" strokeWidth=".8" /><g fill="var(--black)"><text x="36" y="39" fontSize="14" fontWeight="500">RIVER &amp; CO.</text><text x="36" y="49" fontSize="5.5" letterSpacing="1" opacity=".6">TRADING CO.</text><g fontSize="6.5"><text x="313" y="41">SUPPLIES</text><text x="313" y="51">EQUIPMENT</text><text x="313" y="61">SOLUTIONS</text></g><text x="36" y="108" fontSize="26" fontFamily="var(--font-display)" fontWeight="650" letterSpacing="1.4">INVOICE</text></g><g stroke="var(--black)" strokeWidth=".6" opacity=".65"><path d="M36 77h328M36 125h328M36 190h328v103H36zM36 210h328M172 190v103M211 190v103M278 190v103" /></g><g fill="var(--black)" opacity=".28"><path d="M36 139h73v5H36z M36 150h46v5H36z M36 161h54v5H36z" /><path d="M253 140h110v4H253z M253 151h97v4H253z M253 162h83v4H253z" /><path d="M40 221h88v5H40z M181 221h16v5h-16z M225 221h28v5h-28z M302 221h30v5H302z M40 239h62v5H40z M181 239h16v5h-16z M225 239h28v5h-28z M302 239h43v5H302z M40 257h88v5H40z M181 257h16v5h-16z M225 257h28v5h-28z M302 257h30v5H302z M40 275h62v5H40z M181 275h16v5h-16z M225 275h28v5h-28z M302 275h43v5H302z" /><path d="M176 376h93v4H176z M176 387h80v4H176z M176 398h67v4H176z" /></g><g fill="var(--black)" fontSize="7.5" letterSpacing=".5"><text x="39" y="204">DESCRIPTION</text><text x="181" y="204">QTY</text><text x="227" y="204">UNIT</text><text x="303" y="204">AMOUNT</text></g><g fill="var(--black)" opacity=".25"><path d="M36 330h126v5H36z M36 350h97v5H36z M36 370h97v5H36z M36 390h126v5H36z M36 410h97v5H36z M36 430h97v5H36z M200 330h126v5H200z M200 350h97v5H200z M200 370h97v5H200z M200 390h126v5H200z M200 410h97v5H200z M200 430h97v5H200z" /></g></svg></div><div className="scan-paper scan-paper-river scan-paper-river-cover" aria-hidden="true"><svg viewBox="0 0 400 540" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RIVER &amp; CO. invoice"><path d="M1 1h398v538H1z" fill="var(--sheet)" stroke="var(--sheet-edge)" strokeWidth=".8" /><g fill="var(--black)"><text x="36" y="39" fontSize="14" fontWeight="500">RIVER &amp; CO.</text><text x="36" y="49" fontSize="5.5" letterSpacing="1" opacity=".6">TRADING CO.</text><g fontSize="6.5"><text x="313" y="41">SUPPLIES</text><text x="313" y="51">EQUIPMENT</text><text x="313" y="61">SOLUTIONS</text></g><text x="36" y="108" fontSize="26" fontFamily="var(--font-display)" fontWeight="650" letterSpacing="1.4">INVOICE</text></g><g stroke="var(--black)" strokeWidth=".6" opacity=".65"><path d="M36 77h328M36 125h328M36 190h328v103H36zM36 210h328M172 190v103M211 190v103M278 190v103" /></g><g fill="var(--black)" opacity=".28"><path d="M36 139h73v5H36z M36 150h46v5H36z M36 161h54v5H36z" /><path d="M253 140h110v4H253z M253 151h97v4H253z M253 162h83v4H253z" /><path d="M40 221h88v5H40z M181 221h16v5h-16z M225 221h28v5h-28z M302 221h30v5H302z M40 239h62v5H40z M181 239h16v5h-16z M225 239h28v5h-28z M302 239h43v5H302z M40 257h88v5H40z M181 257h16v5h-16z M225 257h28v5h-28z M302 257h30v5H302z M40 275h62v5H40z M181 275h16v5h-16z M225 275h28v5h-28z M302 275h43v5H302z" /><path d="M176 376h93v4H176z M176 387h80v4H176z M176 398h67v4H176z" /></g><g fill="var(--black)" fontSize="7.5" letterSpacing=".5"><text x="39" y="204">DESCRIPTION</text><text x="181" y="204">QTY</text><text x="227" y="204">UNIT</text><text x="303" y="204">AMOUNT</text></g><g fill="var(--black)" opacity=".25"><path d="M36 330h126v5H36z M36 350h97v5H36z M36 370h97v5H36z M36 390h126v5H36z M36 410h97v5H36z M36 430h97v5H36z M200 330h126v5H200z M200 350h97v5H200z M200 370h97v5H200z M200 390h126v5H200z M200 410h97v5H200z M200 430h97v5H200z" /></g></svg></div><div className="scan-paper scan-paper-front"><svg viewBox="0 0 400 540" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1 1h398v538H1z" fill="var(--sheet)" stroke="var(--sheet-edge)" strokeWidth=".8" /><g fill="var(--black)"><text x="36" y="39" fontSize="14" fontWeight="500"></text><text x="36" y="49" fontSize="5.5" letterSpacing="1" opacity=".6">TRADING CO.</text><g fontSize="6.5"><text x="313" y="41">SUPPLIES</text><text x="313" y="51">EQUIPMENT</text><text x="313" y="61">SOLUTIONS</text></g><text x="36" y="108" fontSize="26" fontFamily="var(--font-display)" fontWeight="650" letterSpacing="1.4">INVOICE</text></g><g stroke="var(--black)" strokeWidth=".6" opacity=".65"><path d="M36 77h328M36 125h328M36 190h328v103H36zM36 210h328M172 190v103M211 190v103M278 190v103" /></g><g fill="var(--black)" opacity=".28"><path d="M36 139h73v5H36z M36 150h46v5H36z M36 161h54v5H36z" /><path d="M253 140h110v4H253z M253 151h97v4H253z M253 162h83v4H253z" /><path d="M40 221h88v5H40z M181 221h16v5h-16z M225 221h28v5h-28z M302 221h30v5H302z M40 239h62v5H40z M181 239h16v5h-16z M225 239h28v5h-28z M302 239h43v5H302z M40 257h88v5H40z M181 257h16v5h-16z M225 257h28v5h-28z M302 257h30v5H302z M40 275h62v5H40z M181 275h16v5h-16z M225 275h28v5h-28z M302 275h43v5H302z" /><path d="M176 376h93v4H176z M176 387h80v4H176z M176 398h67v4H176z" /></g><g fill="var(--black)" fontSize="7.5" letterSpacing=".5"><text x="39" y="204">DESCRIPTION</text><text x="181" y="204">QTY</text><text x="227" y="204">UNIT</text><text x="303" y="204">AMOUNT</text></g><g fill="var(--black)" opacity=".25"><path d="M36 330h126v5H36z M36 350h97v5H36z M36 370h97v5H36z M36 390h126v5H36z M36 410h97v5H36z M36 430h97v5H36z M200 330h126v5H200z M200 350h97v5H200z M200 370h97v5H200z M200 390h126v5H200z M200 410h97v5H200z M200 430h97v5H200z" /></g></svg></div><div className="scan-paper scan-paper-main"><svg viewBox="0 0 400 455" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Northridge invoice INV-1042, total 1,280.00, verified"><path d="M1 1h398v453H1z" fill="var(--sheet)" stroke="var(--sheet-edge)" strokeWidth=".8" /><g fill="var(--black)"><text x="36" y="39" fontSize="14" fontWeight="500">NORTHRIDGE</text><text x="36" y="49" fontSize="5.5" letterSpacing="1" opacity=".6">TRADING CO.</text><g fontSize="6.5"><text x="313" y="41">SUPPLIES</text><text x="313" y="51">EQUIPMENT</text><text x="313" y="61">SOLUTIONS</text></g><text x="36" y="108" fontSize="26" fontFamily="var(--font-display)" fontWeight="650" letterSpacing="1.4">INVOICE</text></g><g stroke="var(--black)" strokeWidth=".6" opacity=".65"><path d="M36 77h328M36 125h328M36 190h328v103H36zM36 210h328M172 190v103M211 190v103M278 190v103" /></g><g fill="var(--black)" opacity=".28"><path d="M36 139h73v5H36z M36 150h46v5H36z M36 161h54v5H36z" /><path d="M253 140h110v4H253z M253 151h97v4H253z M253 162h83v4H253z" /><path d="M40 221h88v5H40z M181 221h16v5h-16z M225 221h28v5h-28z M302 221h30v5H302z M40 239h62v5H40z M181 239h16v5h-16z M225 239h28v5h-28z M302 239h43v5H302z M40 257h88v5H40z M181 257h16v5h-16z M225 257h28v5h-28z M302 257h30v5H302z M40 275h62v5H40z M181 275h16v5h-16z M225 275h28v5h-28z M302 275h43v5H302z" /><path d="M176 376h93v4H176z M176 387h80v4H176z M176 398h67v4H176z" /></g><g fill="var(--black)" fontSize="7.5" letterSpacing=".5"><text x="39" y="204">DESCRIPTION</text><text x="181" y="204">QTY</text><text x="227" y="204">UNIT</text><text x="303" y="204">AMOUNT</text></g><g className="scan-fields" fill="var(--black)"><text x="132" y="142" fontSize="9">RESOURCE ID</text><text x="132" y="166" fontSize="16">INV-1042</text><text x="292" y="311" fontSize="9">RESPONSE DATA</text><text x="292" y="333" fontSize="14">1,280.00</text><text x="36" y="374" fontSize="9">RESPONSE STATUS</text><text x="36" y="399" fontSize="14">SUCCESS</text></g><g className="scan-field-boxes" fill="none" stroke="var(--signal)" strokeWidth="1.4"><path pathLength="1" data-scan-field="invoice" d="M124 146h128v30H124z" /><path pathLength="1" data-scan-field="total" d="M287 297h90v45h-90z" /><path pathLength="1" data-scan-field="status" d="M31 381h88v27H31z" /></g><g className="scan-invoice-beam" aria-hidden="true"><path d="M0 2v451" stroke="var(--signal)" strokeWidth="1.5" /></g></svg></div><div className="scan-paper scan-paper-rejected"><svg viewBox="0 0 400 540" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HARBOR LTD. invoice, rejected"><path d="M1 1h398v538H1z" fill="var(--sheet)" stroke="var(--sheet-edge)" strokeWidth=".8" /><g fill="var(--black)"><text x="36" y="39" fontSize="14" fontWeight="500">HARBOR LTD.</text><text x="36" y="49" fontSize="5.5" letterSpacing="1" opacity=".6">TRADING CO.</text><g fontSize="6.5"><text x="313" y="41">SUPPLIES</text><text x="313" y="51">EQUIPMENT</text><text x="313" y="61">SOLUTIONS</text></g><text x="36" y="108" fontSize="26" fontFamily="var(--font-display)" fontWeight="650" letterSpacing="1.4">INVOICE</text></g><g stroke="var(--black)" strokeWidth=".6" opacity=".65"><path d="M36 77h328M36 125h328M36 190h328v103H36zM36 210h328M172 190v103M211 190v103M278 190v103" /></g><g fill="var(--black)" opacity=".28"><path d="M36 139h73v5H36z M36 150h46v5H36z M36 161h54v5H36z" /><path d="M253 140h110v4H253z M253 151h97v4H253z M253 162h83v4H253z" /><path d="M40 221h88v5H40z M181 221h16v5h-16z M225 221h28v5h-28z M302 221h30v5H302z M40 239h62v5H40z M181 239h16v5h-16z M225 239h28v5h-28z M302 239h43v5H302z M40 257h88v5H40z M181 257h16v5h-16z M225 257h28v5h-28z M302 257h30v5H302z M40 275h62v5H40z M181 275h16v5h-16z M225 275h28v5h-28z M302 275h43v5H302z" /><path d="M176 376h93v4H176z M176 387h80v4H176z M176 398h67v4H176z" /></g><g fill="var(--black)" fontSize="7.5" letterSpacing=".5"><text x="39" y="204">DESCRIPTION</text><text x="181" y="204">QTY</text><text x="227" y="204">UNIT</text><text x="303" y="204">AMOUNT</text></g><g fill="var(--black)" opacity=".25"><path d="M36 330h126v5H36z M36 350h97v5H36z M36 370h97v5H36z M36 390h126v5H36z M36 410h97v5H36z M36 430h97v5H36z M200 330h126v5H200z M200 350h97v5H200z M200 370h97v5H200z M200 390h126v5H200z M200 410h97v5H200z M200 430h97v5H200z" /></g><g transform="translate(97 343) rotate(-12)" stroke="var(--signal)" fill="none"><rect x="0" y="0" width="208" height="55" rx="2" strokeWidth="2" /><rect x="5" y="5" width="198" height="45" rx="1" strokeWidth=".6" /><text x="104" y="36" textAnchor="middle" fill="var(--signal)" stroke="none" fontFamily="var(--font-display)" fontSize="28" fontWeight="700">REJECTED</text></g></svg></div><div className="scan-overlay"><svg viewBox="0 0 1488 1058" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="none"><g className="scan-frame"><text className="scan-state-scanning" x="728" y="424" fill="var(--ivory)" fontSize="14">SCANNING...</text></g><g className="scan-connectors" fill="none" stroke="var(--signal)" strokeWidth="1" strokeDasharray="5 4"><path data-scan-connector="invoice" /><path data-scan-connector="total" /><path data-scan-connector="status" /></g></svg></div><div className="scan-extracted" aria-label="Extracted invoice values"><p>API RESPONSE</p><dl><div data-scan-result="invoice"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2h8l4 4v16H6z M14 2v5h4M9 12h6m-6 4h6" /></svg><dt>RESOURCE ID</dt><dd>INV-1042</dd></div><div data-scan-result="total"><svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" /><path d="M25 12c-3-4-12-2-11 3 1 4 11 3 12 8 1 5-8 8-13 3M20 8v24" stroke="currentColor" strokeWidth="1.5" /></svg><dt>RESPONSE DATA</dt><dd>1,280.00</dd></div><div data-scan-result="status"><svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.5" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="8" y="8" width="24" height="24"><path d="M5 12l5 5L20 6" /></svg></svg><dt>RESPONSE STATUS</dt><dd>SUCCESS</dd></div></dl></div></div><p className="world-description"><span className="project-statement-desktop">Build REST APIs with Spring Boot, structured data models<br/>and PostgreSQL persistence for mobile applications.</span><span className="project-statement-mobile"><span>Build REST APIs with Spring Boot,</span><span>structured data models and PostgreSQL</span><span>persistence for mobile applications.</span></span></p><a className="world-link interaction-link" aria-label="Explore project: SPRING BOOT APIS" data-cursor="VIEW" href="/work/papertrail#main-content">EXPLORE PROJECT <span className="interaction-arrow" aria-hidden="true"><svg className="navigation-arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 20 20 4M7 4h13v13" /></svg></span></a></article>
      )}
      {VISIBLE_PROJECTS.scribe && (
        <article id="scribe" className="project-world world-scribe world-light" data-world="scribe" data-thread-scene="world-scribe" aria-labelledby="scribe-title"><p className="world-kicker">05{/*   */} / {/*   */}Android Engineering</p><p className="world-description"><span className="project-statement-desktop">Develop maintainable Android applications using Kotlin, Jetpack Compose,<br/>dependency injection and repository-based data flows.</span><span className="project-statement-mobile"><span>Develop maintainable Android applications</span><span>using Kotlin, Jetpack Compose, dependency injection</span><span>and repository-based data flows.</span></span></p><div className="world-composition"><div className="scribe-objects" aria-label="Scribe turns a meeting recording into a structured, revisable document"><div className="world-object scribe-audio" data-scribe="recording" data-thread-scrub="true"><svg viewBox="0 0 440 122" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Meeting recording playback: Kickoff.mp4, 24 minutes 16 seconds."><rect x="1" y="1" width="438" height="120" rx="3" stroke="currentColor" fill="var(--world-bg)" /><circle cx="45" cy="61" r="24" fill="currentColor" /><path className="scribe-play-icon" d="m39 52 16 9-16 9z" fill="var(--world-bg)" /><path className="scribe-pause-icon" d="M38 52h5v18h-5zM47 52h5v18h-5z" fill="var(--world-bg)" /><g fill="currentColor" fontSize="13"><text x="96" y="37">Kickoff.mp4</text><text x="402" y="37" textAnchor="end" opacity=".6">00:00</text></g><defs><clipPath id="scribe-waveform-clip"><rect x="97" y="46" width="0" height="54" /></clipPath></defs><g stroke="currentColor" strokeWidth="2" opacity="0.25"><path d="M98 63v20 M102.7 59.5v27 M107.4 64.5v17 M112.1 58v30 M116.8 59v28 M121.5 62.5v21 M126.2 56.5v33 M130.9 61.5v23 M135.6 62.5v21 M140.3 58.5v29 M145 66v14 M149.7 63.5v19 M154.4 63v20 M159.1 69.5v7 M163.8 64v18 M168.5 66.5v13 M173.2 69v8 M177.9 62v22 M182.60000000000002 66.5v13 M187.3 64.5v17 M192 59.5v27 M196.7 65v16 M201.4 59.5v27 M206.10000000000002 58v30 M210.8 63v20 M215.5 56.5v33 M220.2 60.5v25 M224.9 63v20 M229.6 58v30 M234.3 65v16 M239 64v18 M243.70000000000002 62v22 M248.4 69v8 M253.1 64.5v17 M257.8 65.5v15 M262.5 69.5v7 M267.20000000000005 63v20 M271.9 66.5v13 M276.6 66.5v13 M281.3 60v26 M286 65v16 M290.70000000000005 61v24 M295.4 58v30 M300.1 63v20 M304.8 57.5v31 M309.5 59v28 M314.20000000000005 63v20 M318.9 57.5v31 M323.6 63.5v19 M328.3 64.5v17 M333 60.5v25 M337.70000000000005 68v10 M342.4 65v16 M347.1 64.5v17 M351.8 70v6 M356.5 63.5v19 M361.2 66v14 M365.90000000000003 67.5v11 M370.6 60.5v25 M375.3 65v16 M380 62.5v21 M384.7 58v30 M389.40000000000003 63.5v19 M394.1 58.5v29 M398.8 58v30" /></g><g stroke="currentColor" strokeWidth="2" opacity="1" clipPath="url(#scribe-waveform-clip)"><path d="M98 63v20 M102.7 59.5v27 M107.4 64.5v17 M112.1 58v30 M116.8 59v28 M121.5 62.5v21 M126.2 56.5v33 M130.9 61.5v23 M135.6 62.5v21 M140.3 58.5v29 M145 66v14 M149.7 63.5v19 M154.4 63v20 M159.1 69.5v7 M163.8 64v18 M168.5 66.5v13 M173.2 69v8 M177.9 62v22 M182.60000000000002 66.5v13 M187.3 64.5v17 M192 59.5v27 M196.7 65v16 M201.4 59.5v27 M206.10000000000002 58v30 M210.8 63v20 M215.5 56.5v33 M220.2 60.5v25 M224.9 63v20 M229.6 58v30 M234.3 65v16 M239 64v18 M243.70000000000002 62v22 M248.4 69v8 M253.1 64.5v17 M257.8 65.5v15 M262.5 69.5v7 M267.20000000000005 63v20 M271.9 66.5v13 M276.6 66.5v13 M281.3 60v26 M286 65v16 M290.70000000000005 61v24 M295.4 58v30 M300.1 63v20 M304.8 57.5v31 M309.5 59v28 M314.20000000000005 63v20 M318.9 57.5v31 M323.6 63.5v19 M328.3 64.5v17 M333 60.5v25 M337.70000000000005 68v10 M342.4 65v16 M347.1 64.5v17 M351.8 70v6 M356.5 63.5v19 M361.2 66v14 M365.90000000000003 67.5v11 M370.6 60.5v25 M375.3 65v16 M380 62.5v21 M384.7 58v30 M389.40000000000003 63.5v19 M394.1 58.5v29 M398.8 58v30" /></g><path className="scribe-playhead" d="M97 51v44" stroke="var(--signal)" strokeWidth="2" /></svg></div><div className="world-object scribe-analysis" data-scribe="analysis"><svg viewBox="0 0 405 100" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI analyzes the meeting to identify goals, owners and decisions"><rect x="1" y="1" width="403" height="98" rx="5" fill="var(--world-fg)" /><g color="var(--world-bg)"><path d="M35 38q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12Z" stroke="currentColor" strokeWidth="1.5" /><g fill="currentColor" fontSize="13" letterSpacing="1"><text className="scribe-analysis-pending" x="69" y="35">AI ANALYSIS / READY</text><text className="scribe-analysis-complete" x="69" y="35">AI ANALYSIS / COMPLETE</text></g><path d="M69 51h251" stroke="currentColor" opacity=".45" /><text x="69" y="77" fill="currentColor" fontSize="14">Goals · Owners · Decisions</text><g className="scribe-analysis-complete"><circle cx="367" cy="50" r="16" stroke="currentColor" /><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="355" y="38" width="24" height="24"><path d="M5 12l5 5L20 6" /></svg></g></g></svg></div><div className="world-object scribe-charter" data-scribe="document" data-thread-scrub="true"><svg viewBox="0 0 440 430" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generated project charter: goal, owners and key decisions. A revision adds the approval requirement."><path d="M1 8h432v421H1Z" fill="var(--world-bg)" stroke="currentColor" /><path d="M8 1h431v421H8Z" fill="var(--world-bg)" stroke="currentColor" /><g fill="currentColor" fontSize="12"><text x="35" y="37">PROJECT CHARTER</text><text x="252" y="37">CHARTER</text><text x="310" y="37" opacity=".5">/ SOP / BRD</text></g><path d="M252 46h46" stroke="currentColor" /><path d="M35 62h373M35 159h373M35 258h373M35 361h373" stroke="currentColor" opacity=".35" /><g className="scribe-document-content" fill="currentColor"><g className="scribe-generated-line" data-writing-delay="0.12"><text x="35" y="96" fontSize="14">1. GOAL</text><path className="scribe-writing-cursor" d="M35 82v17" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="0.36"><text x="61" y="119" fontSize="12">Simplify access approval for external</text><path className="scribe-writing-cursor" d="M61 107v15" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="0.6"><text x="61" y="137" fontSize="12">partners before product launch.</text><path className="scribe-writing-cursor" d="M61 125v15" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="0.9"><text x="35" y="192" fontSize="14">2. OWNERS</text><path className="scribe-writing-cursor" d="M35 178v17" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="1.14"><text x="61" y="218" fontSize="12">Operations owns the approval process</text><path className="scribe-writing-cursor" d="M61 206v15" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="1.38"><text x="61" y="236" fontSize="12">and rollout.</text><path className="scribe-writing-cursor" d="M61 224v15" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="1.68"><text x="35" y="289" fontSize="14">3. KEY DECISIONS</text><path className="scribe-writing-cursor" d="M35 275v17" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-generated-line" data-writing-delay="1.92"><text x="61" y="316" fontSize="12">Next, review the workflow and timing.</text><path className="scribe-writing-cursor" d="M61 304v15" stroke="var(--signal)" strokeWidth="1.5" /></g><g className="scribe-revised-line" fontSize="12"><path d="M59 325h327v19H59Z" fill="var(--signal)" opacity=".13" /><text x="61" y="339">Approval required before launch.</text></g></g><g className="scribe-document-footer"><g fill="currentColor" fontSize="10" opacity=".65"><text className="scribe-version-initial" x="35" y="391">v1.0 / Draft ready</text><text className="scribe-version-revised" x="35" y="391">v2.0 / Updated</text><text x="278" y="391">Generated by Scribe</text></g><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="409" y="380" width="14" height="14"><path d="M5 12l5 5L20 6" /></svg></g></svg></div><div className="world-object scribe-request" data-scribe="request"><svg viewBox="0 0 244 78" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Revision request: Add an approval step."><path d="M8 1h228q7 0 7 7v48q0 7-7 7H28L11 76l2-13H8q-7 0-7-7V8q0-7 7-7Z" fill="var(--world-fg)" /><text x="25" y="37" fill="var(--world-bg)" fontSize="15">Add an approval step.</text></svg></div><div className="world-object scribe-reply" data-scribe="revision"><svg viewBox="0 0 232 78" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scribe replies: Updated in version 2."><path d="M8 1h216q7 0 7 7v48q0 7-7 7H43L27 76V63H8q-7 0-7-7V8q0-7 7-7Z" fill="var(--world-bg)" stroke="currentColor" /><path d="M28 22q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z" stroke="currentColor" strokeWidth="1.4" /><text x="54" y="37" fill="currentColor" fontSize="15">Updated in v2.</text><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" x="197" y="23" width="18" height="18"><path d="M5 12l5 5L20 6" /></svg></svg></div></div><h3 id="scribe-title" className="world-title"><a data-cursor="VIEW" href="/work/scribe#main-content">ANDROID ARCHITECTURE</a></h3></div><a className="world-link interaction-link" aria-label="Explore project: ANDROID ARCHITECTURE" data-cursor="VIEW" href="/work/scribe#main-content">EXPLORE PROJECT <span className="interaction-arrow" aria-hidden="true"><svg className="navigation-arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 20 20 4M7 4h13v13" /></svg></span></a></article>
      )}
      {VISIBLE_PROJECTS.creditflow && (
        <article id="creditflow" className="project-world creditflow-world" data-world="creditflow" data-thread-scene="world-creditflow" aria-labelledby="creditflow-title"><div className="credit-field"><p className="world-kicker">06{/*   */} / {/*   */}Application Development</p><p className="world-description"><span className="project-statement-desktop">Connect mobile interfaces, backend APIs and persistent<br/>data to deliver complete application workflows.</span><span className="project-statement-mobile"><span>Connect mobile interfaces,</span><span>backend APIs and persistent data to deliver</span><span>complete application workflows.</span></span></p><p className="sr-only">Application flow: user interaction, data validation, API requests, persistence and UI state management.</p><div className="world-composition"><div className="credit-document credit-pan" data-credit-pan="true"><svg viewBox="0 0 300 160" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PAN identity card with masked personal details"><rect x="1" y="1" width="298" height="158" rx="5" className="credit-paper" /><g fill="currentColor"><text className="credit-paper-heading" x="20" y="39" fontSize="30">PAN</text><g fontSize="8" textAnchor="end"><text x="280" y="25">PERMANENT ACCOUNT</text><text x="280" y="38">NUMBER</text></g><text x="90" y="77" fontSize="7" opacity=".55">ACCOUNT HOLDER</text><text x="90" y="93" fontSize="11">NAME WITHHELD</text><text x="90" y="119" fontSize="16" letterSpacing="1">•••••1234•</text><text x="90" y="140" fontSize="7" opacity=".55">IDENTITY RECORD</text></g><path d="M20 53h260" className="credit-paper-rule" /><rect x="20" y="69" width="51" height="71" rx="1" fill="currentColor" opacity=".06" /><g fill="currentColor" opacity=".24"><circle cx="45.5" cy="92" r="11" /><path d="M27 127v-7a18.5 18.5 0 0 1 37 0v7z" /></g><g className="credit-scan" aria-hidden="true"><path d="M0 6v148" stroke="var(--signal)" strokeWidth="1.5" /></g></svg></div><div className="credit-document credit-gst" data-credit-gst="true"><svg viewBox="0 0 270 390" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GST return with filing period, masked GSTIN and tax summary"><rect x="1" y="1" width="268" height="388" className="credit-paper" /><g fill="currentColor"><text className="credit-paper-heading" x="24" y="54" fontSize="40">GST</text><g fontSize="9" textAnchor="end"><text x="246" y="30">TAX RETURN</text><text x="246" y="46">GSTR 3B</text></g><g fontSize="8" opacity=".55"><text x="24" y="99">RETURN PERIOD</text><text x="246" y="99" textAnchor="end">FILING STATUS</text><text x="24" y="162">GSTIN</text></g><g fontSize="13"><text x="24" y="119">FY 2024/25</text><text x="246" y="119" textAnchor="end">FILED</text><text x="24" y="184" letterSpacing="2">•••••••••••••••</text></g><text x="24" y="222" fontSize="11" fontWeight="500">RETURN SUMMARY</text><g fontSize="8" opacity=".55"><text x="24" y="247">PARTICULARS</text><text x="246" y="247" textAnchor="end">AMOUNT</text></g><g fontSize="11"><text x="24" y="272">Outward supplies</text><text x="246" y="272" textAnchor="end">•••</text></g><g fontSize="11"><text x="24" y="299">Input tax credit</text><text x="246" y="299" textAnchor="end">•••</text></g><g fontSize="11"><text x="24" y="326">Tax paid</text><text x="246" y="326" textAnchor="end">•••</text></g><text x="24" y="370" fontSize="8" opacity=".55">MONTHLY RETURN</text><text x="246" y="370" fontSize="8" textAnchor="end" opacity=".55">01 / 01</text></g><path d="M24 72h222M24 139h222M24 233h222M24 348h222" className="credit-paper-rule" /><g className="credit-scan" aria-hidden="true"><path d="M0 10v378" stroke="var(--signal)" strokeWidth="1.5" /></g></svg></div><div className="credit-application"><p>API / REQUEST FLOW</p><div><span>REQUEST PAYLOAD</span><strong>₹25L</strong></div></div><div className="credit-assessment" data-credit-assessment="true"><p>DATA VALIDATION</p><dl><div><dt>REQUEST</dt><dd data-credit-value="true">₹1.42CR</dd><dd className="credit-period"><small>Annual</small></dd></div><div><dt>RESPONSE</dt><dd data-credit-value="true">₹18.6L</dd><dd className="credit-period"><small>Annual</small></dd></div><div><dt>NETWORK STATUS</dt><dd data-credit-value="true">SUCCESS</dd><dd className="credit-period"><small>6 Months</small></dd></div><div><dt>API STATUS</dt><dd data-credit-value="true">742</dd><dd className="credit-period"><small>RESPONSE CODE</small></dd></div></dl></div><h3 id="creditflow-title" className="credit-title"><a data-cursor="VIEW" href="/work/crediflow#main-content">MOBILE SYSTEMS</a></h3><div className="credit-document credit-itr" data-credit-itr="true"><svg viewBox="0 0 420 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three years of income tax returns"><g transform="translate(-10 -20) rotate(-6 210 165)"><path d="M1 23H168V8q0-7 7-7h65q7 0 7 7v15H419V309H1Z" className="credit-paper-back" /><text x="181" y="17" fill="currentColor" fontSize="9">AY {/*   */}22/23</text></g><g transform="translate(-2 -10) rotate(-3 210 165)"><path d="M1 23H247V8q0-7 7-7h65q7 0 7 7v15H419V309H1Z" className="credit-paper-middle" /><text x="260" y="17" fill="currentColor" fontSize="9">AY {/*   */}23/24</text></g><g><path d="M1 23H326V8q0-7 7-7h65q7 0 7 7v15H419V309H1Z" className="credit-paper" /><text x="339" y="17" fill="currentColor" fontSize="9">AY {/*   */}24/25</text></g><g fill="currentColor"><text className="credit-paper-heading" x="32" y="73" fontSize="31">ITR</text><g fontSize="9"><text x="283" y="59">INCOME TAX RETURN</text><text x="320" y="76">3 YEARS</text><text x="32" y="126">ASSESSEE</text><text x="32" y="157">ITR TYPE</text><text x="32" y="188">STATUS</text><text x="139" y="188">FILED</text></g></g><path d="M32 93h360M124 128h190M124 159h112m12 0h112M32 204h360" className="credit-paper-rule" /><rect x="32" y="221" width="290" height="6" fill="currentColor" opacity=".16" /><rect x="32" y="234" width="328" height="6" fill="currentColor" opacity=".16" /><rect x="32" y="247" width="317" height="6" fill="currentColor" opacity=".16" /><rect x="32" y="260" width="245" height="6" fill="currentColor" opacity=".16" /><rect x="32" y="273" width="167" height="6" fill="currentColor" opacity=".16" /><g className="credit-scan" aria-hidden="true"><path d="M0 28v272" stroke="var(--signal)" strokeWidth="1.5" /></g></svg></div><div className="credit-document credit-bank" data-credit-bank="true"><svg viewBox="0 0 680 390" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six months of business bank statements"><rect x="1" y="9" width="670" height="380" transform="translate(-14 -14) rotate(5 336 199)" className="credit-paper-back" /><rect x="1" y="9" width="670" height="380" transform="translate(-6 -7) rotate(2.5 336 199)" className="credit-paper-middle" /><rect x="1" y="9" width="670" height="380" className="credit-paper" /><g fill="currentColor"><text className="credit-paper-heading" x="33" y="70" fontSize="27">BANK STATEMENT</text><g fontSize="9"><text x="465" y="69">BUSINESS ACCOUNT STATEMENT</text><text x="33" y="108">ACCOUNT TYPE</text><text x="348" y="108">PERIOD</text><text x="33" y="128" fontSize="11">Current Account</text><text x="348" y="128" fontSize="11">Last 6 Months</text><text x="33" y="173">DATE</text><text x="119" y="173">DESCRIPTION</text><text x="358" y="173">DEBIT</text><text x="468" y="173">API STATUS</text><text x="562" y="173">BALANCE</text></g></g><path d="M33 84h607M33 150h607M33 185h607M331 96v40M104 150v205M345 150v205M454 150v205M549 150v205" className="credit-paper-rule" /><g fill="currentColor" opacity=".16"><path d="M33 201h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="194" width="37" height="8" /><rect x="119" y="194" width="128" height="8" /><rect x="365" y="194" width="37" height="8" /><rect x="470" y="194" width="37" height="8" /><rect x="566" y="194" width="37" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 221h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="214" width="47" height="8" /><rect x="119" y="214" width="153" height="8" /><rect x="365" y="214" width="47" height="8" /><rect x="470" y="214" width="47" height="8" /><rect x="566" y="214" width="47" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 241h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="234" width="37" height="8" /><rect x="119" y="234" width="178" height="8" /><rect x="365" y="234" width="37" height="8" /><rect x="470" y="234" width="37" height="8" /><rect x="566" y="234" width="37" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 261h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="254" width="47" height="8" /><rect x="119" y="254" width="128" height="8" /><rect x="365" y="254" width="47" height="8" /><rect x="470" y="254" width="47" height="8" /><rect x="566" y="254" width="47" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 281h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="274" width="37" height="8" /><rect x="119" y="274" width="153" height="8" /><rect x="365" y="274" width="37" height="8" /><rect x="470" y="274" width="37" height="8" /><rect x="566" y="274" width="37" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 301h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="294" width="47" height="8" /><rect x="119" y="294" width="178" height="8" /><rect x="365" y="294" width="47" height="8" /><rect x="470" y="294" width="47" height="8" /><rect x="566" y="294" width="47" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 321h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="314" width="37" height="8" /><rect x="119" y="314" width="128" height="8" /><rect x="365" y="314" width="37" height="8" /><rect x="470" y="314" width="37" height="8" /><rect x="566" y="314" width="37" height="8" /></g><g fill="currentColor" opacity=".16"><path d="M33 341h607" stroke="currentColor" strokeWidth=".6" /><rect x="33" y="334" width="47" height="8" /><rect x="119" y="334" width="153" height="8" /><rect x="365" y="334" width="47" height="8" /><rect x="470" y="334" width="47" height="8" /><rect x="566" y="334" width="47" height="8" /></g><g className="credit-scan" aria-hidden="true"><path d="M0 10v378" stroke="var(--signal)" strokeWidth="1.5" /></g></svg></div><div className="credit-outcome" data-credit-eligible="true"><p className="credit-outcome-label" data-credit-value="true">REQUEST SUCCESSFUL</p><span className="credit-up-to">DATA RETRIEVED</span><strong data-credit-value="true">200 OK</strong><div className="credit-approval" data-credit-approved="true"><span data-credit-value="true">REQUESTED</span><span data-credit-value="true" data-credit-sanction="true">VALIDATED</span><span data-credit-value="true" data-credit-disbursed="true">COMPLETED</span></div></div></div><a className="world-link interaction-link" aria-label="Explore project: MOBILE SYSTEMS" data-cursor="VIEW" href="/work/crediflow#main-content">EXPLORE PROJECT <span className="interaction-arrow" aria-hidden="true"><svg className="navigation-arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false"><path d="M4 20 20 4M7 4h13v13" /></svg></span></a></div></article>
      )}
    </div>
  );
}
