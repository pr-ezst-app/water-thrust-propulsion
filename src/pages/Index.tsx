import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/icon";

const STEPS = [
  {
    id: "01",
    title: "Pressurization",
    subtitle: "Compressed Air Stored",
    formula: "P·V = n·R·T",
    formulaLabel: "Ideal Gas Law",
    desc: "A bicycle pump forces air into the bottle, compressing it above atmospheric pressure. The water fills roughly 1/3 of the bottle — this ratio is critical for maximum thrust.",
    stat: "~60–100 PSI",
    statLabel: "Operating Pressure",
    color: "#00b4d8",
    icon: "Wind",
  },
  {
    id: "02",
    title: "Release & Thrust",
    subtitle: "Newton's 3rd Law",
    formula: "F = ṁ · v_e",
    formulaLabel: "Thrust Equation",
    desc: "When released, compressed air expands and forces water out the nozzle at high velocity. By Newton's 3rd Law: every action (water expelled down) has an equal and opposite reaction (rocket pushed up).",
    stat: "~30–80 N",
    statLabel: "Peak Thrust Force",
    color: "#f4a261",
    icon: "Zap",
  },
  {
    id: "03",
    title: "Bernoulli Effect",
    subtitle: "Fluid Dynamics Phase",
    formula: "P + ½ρv² = const",
    formulaLabel: "Bernoulli's Principle",
    desc: "Water accelerates through the nozzle as pressure converts to kinetic energy. The narrow nozzle dramatically increases exit velocity — maximizing momentum transfer per unit mass.",
    stat: "~15–25 m/s",
    statLabel: "Water Exit Velocity",
    color: "#4cc9f0",
    icon: "Droplets",
  },
  {
    id: "04",
    title: "Ballistic Phase",
    subtitle: "Unpowered Flight",
    formula: "h = v₀²·sin²(θ) / 2g",
    formulaLabel: "Projectile Motion",
    desc: "Once all water is expelled, the rocket enters unpowered ballistic flight. Fins provide aerodynamic stability, keeping the nose pointed forward. The rocket follows a parabolic trajectory.",
    stat: "30–100+ m",
    statLabel: "Altitude Achieved",
    color: "#a855f7",
    icon: "TrendingUp",
  },
];

function RocketDiagram({ phase }: { phase: number }) {
  const s = STEPS[phase];
  return (
    <div className="relative w-full flex justify-center items-end" style={{ height: 280 }}>
      <div className="relative flex flex-col items-center" style={{
        transform: phase === 3 ? 'translateY(-30px)' : 'translateY(0)',
        transition: 'transform 1.5s cubic-bezier(0.2,0,0.1,1)',
      }}>
        {/* Nose cone */}
        <div style={{
          width: 0, height: 0,
          borderLeft: '18px solid transparent',
          borderRight: '18px solid transparent',
          borderBottom: `50px solid ${s.color}`,
          filter: `drop-shadow(0 0 8px ${s.color}88)`,
          transition: 'border-bottom-color 0.5s ease',
        }} />

        {/* Body tube */}
        <div style={{
          width: 36, height: 90,
          background: `linear-gradient(to bottom, ${s.color}22, rgba(0,180,216,0.05))`,
          border: `1px solid ${s.color}66`,
          position: 'relative',
          transition: 'border-color 0.5s ease',
        }}>
          {/* Water fill */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: phase === 0 ? '60%' : phase === 1 ? '30%' : phase === 2 ? '5%' : '0%',
            background: 'linear-gradient(to top, rgba(0,180,216,0.5), rgba(76,201,240,0.2))',
            transition: 'height 0.8s ease',
          }} />
          {phase <= 1 && [0,1,2,3,4,5].map(i => (
            <div key={i} style={{
              position: 'absolute',
              width: 3, height: 3, borderRadius: '50%',
              background: 'rgba(255,255,255,0.4)',
              top: `${10 + (i * 12)}%`,
              left: `${20 + (i % 2) * 50}%`,
              animation: `blink ${0.8 + i * 0.15}s step-end infinite`,
            }} />
          ))}
          <div className="nasa-label absolute" style={{ right: -58, top: 6, whiteSpace: 'nowrap' }}>BOTTLE</div>
          {phase <= 1 && <div className="nasa-label absolute" style={{ right: -52, top: 24, color: '#4cc9f0', whiteSpace: 'nowrap' }}>WATER</div>}
        </div>

        {/* Fins */}
        <div style={{ position: 'relative', width: 36, height: 14 }}>
          <div style={{ position: 'absolute', left: -14, top: 0, width: 0, height: 0, borderRight: `14px solid ${s.color}88`, borderTop: '14px solid transparent', transition: 'border-right-color 0.5s' }} />
          <div style={{ position: 'absolute', right: -14, top: 0, width: 0, height: 0, borderLeft: `14px solid ${s.color}88`, borderTop: '14px solid transparent', transition: 'border-left-color 0.5s' }} />
          <div style={{ width: 36, height: 14, background: `${s.color}33`, border: `1px solid ${s.color}44` }} />
        </div>

        {/* Nozzle */}
        <div style={{ width: 14, height: 10, background: `${s.color}44`, border: `1px solid ${s.color}` }} />

        {/* Thrust */}
        {(phase === 1 || phase === 2) && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 2 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                width: 6 - i, height: 12,
                background: phase === 1 ? `rgba(244,162,97,${0.9 - i*0.2})` : `rgba(76,201,240,${0.9 - i*0.2})`,
                borderRadius: '0 0 50% 50%',
                marginTop: -2,
                animation: `thrust-pulse ${0.3 + i * 0.1}s ease-in-out infinite alternate`,
                filter: `blur(${i}px)`,
              }} />
            ))}
          </div>
        )}
      </div>

      {/* Ground line */}
      <div style={{
        position: 'absolute', bottom: 0, left: '10%', right: '10%', height: 1,
        background: 'linear-gradient(to right, transparent, rgba(0,180,216,0.3), transparent)',
      }} />
    </div>
  );
}

function PhysicsCard({ label, value, unit, color }: { label: string; value: string; unit: string; color: string }) {
  return (
    <div className="border p-3 relative overflow-hidden" style={{ borderColor: `${color}33`, background: `${color}08` }}>
      <div className="nasa-label mb-1" style={{ color: `${color}99` }}>{label}</div>
      <div className="mono text-xl font-bold" style={{ color }}>{value}</div>
      <div className="nasa-label" style={{ color: `${color}66` }}>{unit}</div>
    </div>
  );
}

function DataStream() {
  const data = [
    "PRESSURE_PSI......082.4",
    "WATER_MASS_g......333.0",
    "AIR_TEMP_C........022.5",
    "NOZZLE_DIA_mm.....009.5",
    "THRUST_N..........047.2",
    "EXIT_VEL_m/s......018.6",
    "IMPULSE_Ns........002.8",
    "ALT_EST_m.........041.0",
    "DRAG_COEF.........000.3",
    "STABILITY_cal.....001.8",
    "MASS_RATIO........001.6",
    "BURN_TIME_ms......600.0",
  ];
  return (
    <div className="flex flex-col" style={{ height: 200 }}>
      <div className="nasa-label mb-2" style={{ color: 'rgba(0,180,216,0.5)' }}>TELEMETRY</div>
      <div style={{ overflow: 'hidden', flex: 1 }}>
        <div style={{ animation: 'data-scroll 8s linear infinite' }}>
          {[...data, ...data].map((line, i) => (
            <div key={i} className="mono text-xs" style={{
              color: i % 3 === 0 ? 'rgba(0,180,216,0.6)' : 'rgba(255,255,255,0.2)',
              lineHeight: '1.6', whiteSpace: 'nowrap',
            }}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  const [activeStep, setActiveStep] = useState(0);
  const [visible, setVisible] = useState<Set<number>>(new Set([0]));
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % STEPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observers = stepRefs.current.map((ref, i) => {
      if (!ref) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setVisible(v => new Set([...v, i])); },
        { threshold: 0.15 }
      );
      obs.observe(ref);
      return obs;
    });
    return () => observers.forEach(obs => obs?.disconnect());
  }, []);

  const step = STEPS[activeStep];

  return (
    <div className="min-h-screen blueprint-bg" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>

      {/* Top bar */}
      <div className="border-b flex items-center justify-between px-6 py-2" style={{ borderColor: 'rgba(0,180,216,0.15)' }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00b4d8', boxShadow: '0 0 8px #00b4d8' }} />
          <span className="mono text-xs" style={{ color: 'rgba(0,180,216,0.7)' }}>WATER ROCKET PROPULSION STUDY</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span className="nasa-label" style={{ color: 'rgba(255,255,255,0.25)' }}>REF: WRP-2026-001</span>
          <span className="nasa-label" style={{ color: 'rgba(0,180,216,0.5)' }}>STATUS: NOMINAL</span>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* Corner brackets */}
        {[
          'top-4 left-4 border-t border-l',
          'top-4 right-4 border-t border-r',
          'bottom-4 left-4 border-b border-l',
          'bottom-4 right-4 border-b border-r',
        ].map((cls, i) => (
          <div key={i} className={`absolute ${cls} w-6 h-6`} style={{ borderColor: 'rgba(0,180,216,0.3)' }} />
        ))}

        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-[1fr_auto_1fr] gap-16 items-center w-full">

          {/* Left */}
          <div>
            <div className="nasa-label mb-4">Technical Overview — Propulsion Systems</div>
            <h1 className="orbitron font-black leading-none mb-6" style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              color: '#ffffff', letterSpacing: '-0.02em',
            }}>
              WATER<br />
              <span style={{ color: '#00b4d8', textShadow: '0 0 30px rgba(0,180,216,0.5)' }}>ROCKET</span><br />
              SCIENCE
            </h1>
            <p className="text-base mb-8 leading-relaxed max-w-sm" style={{ color: 'rgba(255,255,255,0.55)', fontWeight: 300 }}>
              Compressed air. Expelled water. Newton's Third Law in its purest form — a 2-liter bottle becomes a working rocket.
            </p>
            <div className="flex items-center gap-6 flex-wrap">
              {[
                { val: '4', label: 'Physics Phases', color: '#00b4d8' },
                { val: '100+', label: 'Meters Altitude', color: '#f4a261' },
                { val: '0', label: 'Fuel Cost', color: '#a855f7' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6">
                  {i > 0 && <div style={{ width: 1, height: 40, background: 'rgba(0,180,216,0.2)' }} />}
                  <div>
                    <div className="mono text-3xl font-bold" style={{ color: item.color }}>{item.val}</div>
                    <div className="nasa-label" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center — diagram */}
          <div className="hidden lg:block border p-8" style={{
            borderColor: 'rgba(0,180,216,0.15)',
            background: 'rgba(0,180,216,0.02)',
            minWidth: 240, position: 'relative',
          }}>
            <div className="nasa-label text-center mb-4">SIM: PHASE {activeStep + 1} — {step.title.toUpperCase()}</div>
            <RocketDiagram phase={activeStep} />
            <div className="nasa-label text-center mt-4" style={{ color: `${step.color}99` }}>{step.formulaLabel}</div>
            <div className="mono text-center text-lg font-bold mt-1" style={{ color: step.color }}>{step.formula}</div>
            <div className="nasa-label absolute top-1 right-2" style={{ color: 'rgba(0,180,216,0.3)', fontSize: '0.55rem' }}>FIG. A</div>
          </div>

          {/* Right — telemetry */}
          <div className="hidden lg:block">
            <DataStream />
            <div className="mt-6 border p-4" style={{ borderColor: 'rgba(0,180,216,0.15)', background: 'rgba(0,180,216,0.03)' }}>
              <div className="nasa-label mb-3">PHASE INDICATORS</div>
              {STEPS.map((s, i) => (
                <button key={i} onClick={() => setActiveStep(i)}
                  className="w-full flex items-center gap-3 py-2 text-left transition-all"
                  style={{ borderBottom: '1px solid rgba(0,180,216,0.08)', background: 'none', cursor: 'pointer' }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%',
                    background: activeStep === i ? s.color : 'rgba(255,255,255,0.15)',
                    boxShadow: activeStep === i ? `0 0 8px ${s.color}` : 'none',
                    transition: 'all 0.3s', flexShrink: 0,
                  }} />
                  <span className="mono text-xs" style={{ color: activeStep === i ? s.color : 'rgba(255,255,255,0.35)' }}>
                    {s.id} {s.title.toUpperCase()}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-16 border-b pb-6" style={{ borderColor: 'rgba(0,180,216,0.15)' }}>
          <div className="nasa-label mb-2">SECTION 02 — PROPULSION MECHANICS</div>
          <h2 className="orbitron font-bold text-3xl" style={{ color: '#fff' }}>HOW IT WORKS</h2>
        </div>

        <div className="space-y-24">
          {STEPS.map((s, i) => (
            <div key={i}
              ref={el => { stepRefs.current[i] = el; }}
              className="grid lg:grid-cols-[80px_1fr_1fr] gap-8 items-start"
              style={{
                opacity: visible.has(i) ? 1 : 0,
                transform: visible.has(i) ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
                transitionDelay: `${i * 0.05}s`,
              }}>

              {/* Step number */}
              <div className="flex flex-col items-center gap-2">
                <div className="orbitron font-black text-5xl" style={{ color: `${s.color}22`, lineHeight: 1 }}>{s.id}</div>
                <div style={{ width: 1, flex: 1, background: `linear-gradient(to bottom, ${s.color}44, transparent)`, minHeight: 60 }} />
              </div>

              {/* Content */}
              <div>
                <div className="nasa-label mb-2" style={{ color: `${s.color}99` }}>{s.subtitle}</div>
                <h3 className="orbitron font-bold text-2xl mb-4" style={{ color: '#fff' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 420, fontWeight: 300 }}>
                  {s.desc}
                </p>
                <div className="border p-4 inline-block relative" style={{ borderColor: `${s.color}33`, background: `${s.color}08` }}>
                  <div className="nasa-label mb-1" style={{ color: `${s.color}77` }}>{s.formulaLabel}</div>
                  <div className="mono text-2xl font-bold" style={{ color: s.color }}>{s.formula}</div>
                  <div className="nasa-label absolute top-1 right-2" style={{ color: `${s.color}33`, fontSize: '0.55rem' }}>EQ.{i + 1}</div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3">
                <PhysicsCard label={s.statLabel} value={s.stat.split(' ')[0]} unit={s.stat.split(' ').slice(1).join(' ')} color={s.color} />
                {i === 0 && <>
                  <PhysicsCard label="Optimal Fill Ratio" value="1/3" unit="of bottle volume" color={s.color} />
                  <PhysicsCard label="Bottle Burst Limit" value="~150" unit="PSI max" color={s.color} />
                </>}
                {i === 1 && <>
                  <PhysicsCard label="Reaction Time" value="< 1" unit="millisecond" color={s.color} />
                  <PhysicsCard label="Impulse Duration" value="~600" unit="milliseconds" color={s.color} />
                </>}
                {i === 2 && <>
                  <PhysicsCard label="Nozzle Diameter" value="9.5" unit="mm standard" color={s.color} />
                  <PhysicsCard label="Flow Regime" value="Turbulent" unit="Re > 4000" color={s.color} />
                </>}
                {i === 3 && <>
                  <PhysicsCard label="Optimal Angle" value="45°" unit="for max range" color={s.color} />
                  <PhysicsCard label="Fin Stability" value="> 1.0" unit="calibers (Barrowman)" color={s.color} />
                </>}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Energy conversion chain */}
      <div className="border-t border-b" style={{ borderColor: 'rgba(0,180,216,0.1)', background: 'rgba(0,0,0,0.3)' }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="nasa-label mb-6">SUMMARY — ENERGY CONVERSION CHAIN</div>
          <div className="flex flex-wrap items-center gap-0">
            {[
              { label: 'Potential Energy', sub: 'compressed air', color: '#00b4d8' },
              { label: 'Kinetic Energy', sub: 'water momentum', color: '#f4a261' },
              { label: 'Thrust Force', sub: "Newton's 3rd Law", color: '#4cc9f0' },
              { label: 'Ballistic Flight', sub: 'parabolic arc', color: '#a855f7' },
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <div className="border p-4" style={{ borderColor: `${item.color}33`, background: `${item.color}08`, minWidth: 140 }}>
                  <div className="mono text-sm font-bold mb-1" style={{ color: item.color }}>{item.label}</div>
                  <div className="nasa-label" style={{ color: `${item.color}66` }}>{item.sub}</div>
                </div>
                {i < 3 && (
                  <div className="flex items-center px-2">
                    <div style={{ width: 20, height: 1, background: 'rgba(255,255,255,0.15)' }} />
                    <div style={{ width: 0, height: 0, borderTop: '4px solid transparent', borderBottom: '4px solid transparent', borderLeft: '6px solid rgba(255,255,255,0.15)' }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Optimization Variables */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="nasa-label mb-2">SECTION 04 — DESIGN VARIABLES</div>
        <h2 className="orbitron font-bold text-2xl mb-12" style={{ color: '#fff' }}>WHAT AFFECTS PERFORMANCE</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { var: 'V_water', label: 'Water Volume', note: 'Optimal: 33% of bottle. Too much = heavy, too little = short burn.', color: '#00b4d8' },
            { var: 'P₀', label: 'Initial Pressure', note: 'Higher pressure → more thrust. Bottle limited to ~150 PSI.', color: '#f4a261' },
            { var: 'A_nozzle', label: 'Nozzle Area', note: 'Smaller nozzle = higher velocity, longer burn. Trade-off with thrust.', color: '#4cc9f0' },
            { var: 'm_rocket', label: 'Rocket Mass', note: 'Lighter is better. Minimize nose, fin, and body tube dry mass.', color: '#a855f7' },
            { var: 'C_D', label: 'Drag Coefficient', note: 'Streamlined shape reduces drag. Smooth surface and pointed nose help.', color: '#e63946' },
            { var: 'θ_launch', label: 'Launch Angle', note: '45° maximizes range. 80–85° maximizes altitude. Pick your goal.', color: '#06d6a0' },
          ].map((item, i) => (
            <div key={i} className="border p-5" style={{ borderColor: `${item.color}22`, background: 'rgba(0,0,0,0.2)' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="mono text-lg font-bold italic" style={{ color: item.color }}>{item.var}</div>
                <div className="nasa-label" style={{ color: `${item.color}55`, fontSize: '0.55rem' }}>VAR.{i + 1}</div>
              </div>
              <div className="text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.8)' }}>{item.label}</div>
              <div className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 300 }}>{item.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t px-6 py-6 flex items-center justify-between flex-wrap gap-3" style={{ borderColor: 'rgba(0,180,216,0.1)' }}>
        <span className="mono text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>WATER ROCKET PROPULSION STUDY — REF: WRP-2026-001</span>
        <span className="nasa-label" style={{ color: 'rgba(0,180,216,0.3)' }}>ALL PHYSICS PRINCIPLES VERIFIED</span>
      </div>

    </div>
  );
}
