// Botanical ornaments drawn in code: palm fronds, leaves, the lotus mandala,
// gold sparkles, a pink lotus, tropical leaves and soft waves. They sit in the
// empty parts of sections, behind the content, and never take pointer events.

type OrnProps = { className?: string; style?: React.CSSProperties };

const n1 = (v: number) => Math.round(v * 10) / 10;
const deg = (r: number) => (r * 180) / Math.PI;

function svgProps(viewBox: string, { className, style }: OrnProps) {
  return {
    viewBox,
    className: `orn ${className ?? ""}`,
    style,
    "aria-hidden": true,
    focusable: false,
  } as const;
}

/* a long narrow leaf pointing along +x */
function leafletPath(l: number, w: number) {
  return `M0 0C${n1(l * 0.3)} ${n1(-w)} ${n1(l * 0.72)} ${n1(-w * 0.75)} ${n1(l)} 0C${n1(l * 0.72)} ${n1(w * 0.45)} ${n1(l * 0.3)} ${n1(w * 0.6)} 0 0Z`;
}

/* a lotus petal pointing up from its base at the origin */
function petalUp(len: number, w: number) {
  return `M0 0C${n1(-w)} ${n1(-len * 0.35)} ${n1(-w * 0.6)} ${n1(-len * 0.8)} 0 ${n1(-len)}C${n1(w * 0.6)} ${n1(-len * 0.8)} ${n1(w)} ${n1(-len * 0.35)} 0 0Z`;
}

/* ---------------------------------------------------------------- palm */
export function PalmFrond(props: OrnProps) {
  const P0 = [20, 300];
  const C = [210, 70];
  const P2 = [520, 40];
  const at = (t: number) => [
    (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P2[0],
    (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P2[1],
  ];
  const tangent = (t: number) =>
    Math.atan2(2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P2[1] - C[1]), 2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P2[0] - C[0]));

  const N = 22;
  const leaflets = [];
  for (let i = 0; i < N; i++) {
    const t = 0.07 + (0.9 * i) / (N - 1);
    const [x, y] = at(t);
    const a = deg(tangent(t));
    const l = 205 * (1 - 0.62 * t) * (i < 2 ? 0.75 : 1);
    const spread = 58 - 26 * t;
    for (const side of [-1, 1]) {
      // leaflets droop a little under their own weight
      const rot = n1(a + side * spread + (side > 0 ? 6 : 10));
      leaflets.push({ x: n1(x), y: n1(y), rot, l: n1(l), w: n1(l * 0.17), k: `${i}${side}` });
    }
  }
  const stem = `M${P0[0]} ${P0[1]}Q${C[0]} ${C[1]} ${P2[0]} ${P2[1]}`;

  return (
    <svg {...svgProps("-30 -130 620 540", props)}>
      <g className="orn__sway">
        {leaflets.map((f) => (
          <g key={f.k} transform={`translate(${f.x} ${f.y}) rotate(${f.rot})`}>
            <path d={leafletPath(f.l, f.w)} fill="var(--sage)" fillOpacity="0.55" />
            <path d={`M0 0L${n1(f.l * 0.96)} 0`} stroke="var(--sage-deep)" strokeOpacity="0.35" strokeWidth="1" />
          </g>
        ))}
        <path d={stem} fill="none" stroke="var(--sage-deep)" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- leaf */
export function Leaf({ tone = "sage", ...props }: OrnProps & { tone?: "sage" | "rose" }) {
  const fill = tone === "sage" ? "var(--sage)" : "var(--rose)";
  const vein = tone === "sage" ? "var(--sage-deep)" : "var(--rose-deep)";
  return (
    <svg {...svgProps("0 0 60 30", props)}>
      <g className="orn__float">
        <path d="M2 15C15 2 42 2 58 15C42 27 15 28 2 15Z" fill={fill} fillOpacity="0.75" />
        <path d="M3 15Q30 13 56 15" fill="none" stroke={vein} strokeOpacity="0.6" strokeWidth="1" />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- mandala */
function ring(n: number, r0: number, r1: number, w: number, off: number) {
  const d = `M${r0} 0C${n1(r0 + (r1 - r0) * 0.35)} ${-w} ${n1(r0 + (r1 - r0) * 0.8)} ${n1(-w * 0.55)} ${r1} 0C${n1(r0 + (r1 - r0) * 0.8)} ${n1(w * 0.55)} ${n1(r0 + (r1 - r0) * 0.35)} ${w} ${r0} 0Z`;
  return Array.from({ length: n }, (_, i) => (
    <path key={i} d={d} transform={`rotate(${n1(off + (360 / n) * i)})`} />
  ));
}

export function Mandala(props: OrnProps) {
  return (
    <svg {...svgProps("-210 -210 420 420", props)}>
      <circle r="196" fill="none" stroke="var(--gold)" strokeOpacity="0.7" strokeWidth="3" strokeDasharray="0 11" strokeLinecap="round" />
      <g className="orn__spin" fill="var(--rose)" fillOpacity="0.14" stroke="var(--rose-deep)" strokeOpacity="0.55" strokeWidth="1.3">
        {ring(8, 44, 180, 50, 0)}
        {ring(8, 40, 140, 38, 22.5)}
        {ring(16, 32, 98, 15, 11.25)}
        <circle r="30" />
        <circle r="13" />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- sparkle */
function star(cx: number, cy: number, s: number) {
  const k = s * 0.14;
  return `M${cx} ${cy - s}Q${cx + k} ${cy - k} ${cx + s} ${cy}Q${cx + k} ${cy + k} ${cx} ${cy + s}Q${cx - k} ${cy + k} ${cx - s} ${cy}Q${cx - k} ${cy - k} ${cx} ${cy - s}Z`;
}
function diamond(cx: number, cy: number, s: number) {
  return `M${cx} ${cy - s}L${cx + s * 0.6} ${cy}L${cx} ${cy + s}L${cx - s * 0.6} ${cy}Z`;
}

export function Sparkle(props: OrnProps) {
  return (
    <svg {...svgProps("0 0 40 170", props)}>
      <g stroke="var(--gold)" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M20 40V166" strokeOpacity="0.7" />
        <path className="orn__twinkle" d={star(20, 20, 18)} fill="var(--gold)" fillOpacity="0.25" />
        <path d={diamond(20, 72, 8)} fill="var(--blush)" />
        <path d={diamond(20, 102, 6)} fill="var(--blush)" />
      </g>
    </svg>
  );
}

/* a single four-point star, for scattering */
export function Twinkle(props: OrnProps) {
  return (
    <svg {...svgProps("0 0 40 40", props)}>
      <path className="orn__twinkle" d={star(20, 20, 18)} fill="var(--gold)" fillOpacity="0.3" stroke="var(--gold)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------------------------------------------------------- pink lotus */
export function LotusBloom(props: OrnProps) {
  const petals = [
    { a: -62, l: 64, w: 22, o: 0.65 },
    { a: 62, l: 64, w: 22, o: 0.65 },
    { a: -32, l: 82, w: 25, o: 0.8 },
    { a: 32, l: 82, w: 25, o: 0.8 },
    { a: 0, l: 96, w: 27, o: 0.95 },
  ];
  return (
    <svg {...svgProps("0 0 180 330", props)}>
      <g className="orn__sway">
        <path d="M86 132C80 190 70 250 60 330" fill="none" stroke="var(--sage-deep)" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
        <path d="M132 178C126 230 112 280 96 330" fill="none" stroke="var(--sage-deep)" strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" />
        <g transform="translate(76 232) rotate(-128)">
          <path d={leafletPath(78, 20)} fill="var(--sage)" fillOpacity="0.7" />
          <path d="M0 0L74 0" stroke="var(--sage-deep)" strokeOpacity="0.5" />
        </g>
        <g transform="translate(70 276) rotate(-24)">
          <path d={leafletPath(70, 18)} fill="var(--sage)" fillOpacity="0.6" />
          <path d="M0 0L66 0" stroke="var(--sage-deep)" strokeOpacity="0.5" />
        </g>
        <g transform="translate(86 134)" stroke="var(--rose-deep)" strokeWidth="1.2" strokeOpacity="0.8">
          {petals.map((p) => (
            <path key={p.a} d={petalUp(p.l, p.w)} transform={`rotate(${p.a})`} fill="var(--rose)" fillOpacity={p.o} />
          ))}
        </g>
        {/* a closed bud on the second stem */}
        <g transform="translate(132 180)" stroke="var(--rose-deep)" strokeWidth="1.2" strokeOpacity="0.8">
          <path d={petalUp(48, 13)} transform="rotate(-10)" fill="var(--rose)" fillOpacity="0.75" />
          <path d={petalUp(44, 11)} transform="rotate(14)" fill="var(--rose)" fillOpacity="0.9" />
        </g>
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- tropical leaves */
function veinedLeaf(L: number, W: number) {
  const outline = `M0 0C${n1(L * 0.25)} ${-W} ${n1(L * 0.7)} ${n1(-W * 0.9)} ${L} 0C${n1(L * 0.7)} ${n1(W * 0.9)} ${n1(L * 0.25)} ${W} 0 0Z`;
  const veins: string[] = [];
  for (let k = 1; k < 9; k++) {
    const x = (L * k) / 9;
    const half = W * Math.sin((Math.PI * x) / L) * 0.82;
    veins.push(`M${n1(x)} 0L${n1(x + L * 0.07)} ${n1(-half)}M${n1(x)} 0L${n1(x + L * 0.07)} ${n1(half)}`);
  }
  return { outline, veins: veins.join("") };
}

export function TropicalLeaves(props: OrnProps) {
  const leaves = [
    { rot: -112, L: 250, W: 46 },
    { rot: -146, L: 270, W: 50 },
    { rot: -170, L: 200, W: 40 },
  ];
  return (
    <svg {...svgProps("0 0 320 340", props)}>
      <g className="orn__sway orn__sway--slow">
        {leaves.map((f) => {
          const { outline, veins } = veinedLeaf(f.L, f.W);
          return (
            <g key={f.rot} transform={`translate(312 336) rotate(${f.rot})`}>
              <path d={outline} fill="var(--sage)" fillOpacity="0.55" />
              <path d={`M0 0L${f.L} 0${veins}`} fill="none" stroke="var(--sage-deep)" strokeOpacity="0.4" strokeWidth="1.1" />
            </g>
          );
        })}
        <g transform="translate(150 150)" stroke="var(--rose-deep)" strokeWidth="1.1" strokeOpacity="0.8">
          <path d="M6 4C10 60 30 120 60 186" fill="none" stroke="var(--sage-deep)" strokeOpacity="0.55" strokeWidth="2" />
          <path d={petalUp(44, 12)} transform="rotate(-18)" fill="var(--rose)" fillOpacity="0.75" />
          <path d={petalUp(40, 10)} transform="rotate(6)" fill="var(--rose)" fillOpacity="0.9" />
        </g>
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- lines, waves */
export function CurvedLine(props: OrnProps) {
  return (
    <svg {...svgProps("0 0 600 200", props)}>
      <path d="M0 196C150 170 300 130 420 70S560 6 600 -4" fill="none" stroke="var(--gold)" strokeOpacity="0.7" strokeWidth="1.3" />
      <g transform="translate(470 40) rotate(-35)">
        <path d={leafletPath(46, 10)} fill="var(--rose)" fillOpacity="0.8" />
      </g>
    </svg>
  );
}

export function Waves(props: OrnProps) {
  return (
    <svg {...svgProps("0 0 1440 140", props)} preserveAspectRatio="none">
      <path d="M0 74C240 26 480 118 720 74S1200 30 1440 84V140H0Z" fill="var(--rose)" fillOpacity="0.3" />
      <path d="M0 104C300 66 600 132 900 98S1300 74 1440 108V140H0Z" fill="var(--rose)" fillOpacity="0.45" />
    </svg>
  );
}

export function Dots(props: OrnProps) {
  return (
    <svg {...svgProps("0 0 40 80", props)}>
      <g fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeOpacity="0.8">
        <circle cx="12" cy="10" r="4" />
        <circle cx="28" cy="40" r="3" />
        <circle cx="10" cy="68" r="2.4" />
      </g>
    </svg>
  );
}

/* a small outlined lotus for the divider */
export function MiniLotus(props: OrnProps) {
  return (
    <svg {...svgProps("-26 -24 52 28", props)}>
      <g fill="var(--rose)" fillOpacity="0.35" stroke="var(--rose-deep)" strokeWidth="1.2">
        <path d={petalUp(16, 9)} transform="rotate(-58)" />
        <path d={petalUp(16, 9)} transform="rotate(58)" />
        <path d={petalUp(19, 9)} transform="rotate(-28)" />
        <path d={petalUp(19, 9)} transform="rotate(28)" />
        <path d={petalUp(22, 9)} />
      </g>
    </svg>
  );
}
