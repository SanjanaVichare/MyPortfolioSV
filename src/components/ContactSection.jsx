import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

/*
  Brand palette:
  Dark green     #0A3323
  Moss green     #839958
  Beige          #F7F4D5
  Rosy brown     #D3968C
  Midnight green #105666
  Mauve          #8D5F67
*/

// ── 3D tilt card wrapper ──────────────────────────────
function TiltCard({ children, style, href, target }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const scale = useSpring(1, { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    rx.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 10);
    ry.set(-((e.clientX - (r.left + r.width / 2)) / r.width) * 10);
    scale.set(1.025);
  };
  const onLeave = () => { rx.set(0); ry.set(0); scale.set(1); };

  const Tag = href ? motion.a : motion.div;
  const extra = href ? { href, target, rel: 'noopener noreferrer' } : {};

  return (
    <Tag
      ref={ref}
      {...extra}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: srx,
        rotateY: sry,
        scale,
        transformStyle: 'preserve-3d',
        perspective: 600,
        textDecoration: 'none',
        display: 'block',
        cursor: href ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

// ── Typing animation for terminal CTA ────────────────
function TypingText({ lines }) {
  const [displayed, setDisplayed] = useState('');
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (lineIdx >= lines.length) { setDone(true); return; }
    const line = lines[lineIdx];
    if (charIdx < line.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => prev + line[charIdx]);
        setCharIdx(c => c + 1);
      }, 45);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed(prev => prev + '\n');
        setLineIdx(l => l + 1);
        setCharIdx(0);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [charIdx, lineIdx, lines, done]);

  return (
    <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.7, color: '#839958' }}>
      {displayed}
      {!done && <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.6, repeat: Infinity }}>▋</motion.span>}
    </pre>
  );
}

// ── Cursor-follow glow ────────────────────────────────
function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0,
        x: sx, y: sy,
        translateX: '-50%', translateY: '-50%',
        width: '320px', height: '320px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(131,153,88,0.10) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

// ── Floating background orbs ──────────────────────────
function FloatingOrb({ x, y, size, color, duration }) {
  return (
    <motion.div
      style={{
        position: 'absolute', left: x, top: y,
        width: size, height: size,
        borderRadius: '50%',
        background: color,
        opacity: 0.06,
        pointerEvents: 'none',
        zIndex: 0,
      }}
      animate={{ y: [0, -18, 0], x: [0, 8, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

// ── Data ──────────────────────────────────────────────
const contactCards = [
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    sub: '@sanjanavichare',
    href: 'https://github.com/',
    bg: '#F7F4D5',
    accent: '#0A3323',
    tag: 'code',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    sub: 'Sanjana Vichare',
    href: 'https://linkedin.com/',
    bg: '#105666',
    accent: '#F7F4D5',
    tag: 'connect',
  },
  {
    icon: <Mail size={20} />,
    label: 'Email',
    sub: 'sanjanastudys@gmail.com',
    href: 'mailto:sanjanastudys@gmail.com',
    bg: '#D3968C',
    accent: '#0A3323',
    tag: 'ping',
  },
];

const TERMINAL_LINES = [
  '> initializing contact...',
  '> status: open_to_work ✓',
  '> availability: freelance + collab',
  '> ping_me() — I respond fast!',
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// ── Main component ────────────────────────────────────
export default function ContactSection() {
  const [terminalVisible, setTerminalVisible] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <section
      id="contact"
      className="grid-paper"
      style={{ background: '#F7F4D5', minHeight: '100vh', padding: '40px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Cursor glow */}
      <CursorGlow />

      {/* Floating background orbs */}
      <FloatingOrb x="5%" y="15%" size="200px" color="#839958" duration={7} />
      <FloatingOrb x="75%" y="60%" size="260px" color="#105666" duration={9} />
      <FloatingOrb x="45%" y="75%" size="180px" color="#D3968C" duration={11} />

      {/* Outer container */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{
          border: '2.5px solid #0A3323',
          boxShadow: '8px 8px 0 #0A3323',
          background: 'rgba(247, 244, 213, 0.85)',
          padding: '40px 48px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Corner dots */}
        {[{ top: '-6px', left: '-6px' }, { top: '-6px', right: '-6px' }, { bottom: '-6px', left: '-6px' }, { bottom: '-6px', right: '-6px' }].map((pos, i) => (
          <div key={i} style={{ position: 'absolute', width: '10px', height: '10px', background: '#D3968C', border: '2px solid #0A3323', ...pos }} />
        ))}

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '36px' }}
        >
          <div className="font-mono" style={{ display: 'inline-block', background: '#0A3323', color: '#F7F4D5', padding: '4px 16px', fontSize: '13px', fontWeight: 900, letterSpacing: '0.1em', boxShadow: '3px 3px 0 #839958' }}>
            CONTACT
          </div>
          <div style={{ width: '80px', height: '4px', background: '#839958', border: '1px solid #0A3323', marginTop: '10px' }} />
        </motion.div>

        {/* Two-col grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>

          {/* ── LEFT ── */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

            {/* Headline */}
            <motion.div variants={fadeUp}>
              <h2 style={{ fontSize: '46px', fontWeight: 900, lineHeight: 1.1, color: '#0A3323', margin: 0 }}>
                Let's build<br />
                something{' '}
                <span style={{ color: '#105666', position: 'relative', display: 'inline-block' }}>
                  amazing
                  <motion.svg
                    style={{ position: 'absolute', bottom: '-3px', left: 0, width: '100%' }}
                    height="8" viewBox="0 0 200 8"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.9 }}
                  >
                    <path d="M0 4 Q50 7 100 3 Q150 0 200 4" stroke="#D3968C" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </motion.svg>
                </span>
                <br />together.
              </h2>
              <p className="font-sketch" style={{ color: '#8D5F67', fontSize: '17px', marginTop: '16px', lineHeight: 1.65 }}>
                Whether it's a wild idea, a collab, or just saying hi
                — my inbox is always open.
              </p>
            </motion.div>

            {/* Availability badge */}
            <motion.div variants={fadeUp}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#0A3323', border: '2px solid #0A3323', boxShadow: '3px 3px 0 #839958', padding: '10px 18px' }}>
                <span style={{ position: 'relative', display: 'inline-flex', width: '10px', height: '10px', flexShrink: 0 }}>
                  <motion.span
                    style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#839958' }}
                    animate={{ scale: [1, 2, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#839958', display: 'block', position: 'relative' }} />
                </span>
                <span className="font-mono" style={{ fontSize: '12px', fontWeight: 700, color: '#F7F4D5', letterSpacing: '0.06em' }}>
                  OPEN TO WORK
                </span>
              </div>
              <p style={{ fontSize: '12px', color: '#8D5F67', marginTop: '8px', fontWeight: 600 }}>
                Available for freelance & open-source collaborations
              </p>
            </motion.div>


            {/* Footer */}
            <motion.div variants={fadeUp} style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1.5px dashed rgba(10,51,35,0.2)' }}>
              <p className="font-sketch" style={{ fontSize: '14px', color: '#839958', lineHeight: 1.7 }}>
                Designed & Built by{' '}
                <span style={{ fontWeight: 700, color: '#0A3323' }}>Sanjana Vichare</span>
                <br />with love, React & too much chai
              </p>
              <p className="font-mono" style={{ fontSize: '11px', marginTop: '6px', color: '#839958', opacity: 0.5 }}>
                © 2026 SV
              </p>
            </motion.div>
          </motion.div>

          {/* ── RIGHT ── */}
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

            {/* 3D tilt contact cards */}
            {contactCards.map((card, i) => (
              <motion.div key={card.label} variants={fadeUp}>
                <TiltCard href={card.href} target="_blank">
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    padding: '18px 20px',
                    background: card.bg,
                    border: '2.5px solid #0A3323',
                    boxShadow: '4px 4px 0 #0A3323',
                    position: 'relative', overflow: 'hidden',
                  }}>
                    {/* Subtle corner tag */}
                    <div style={{
                      position: 'absolute', top: '8px', right: '10px',
                      fontSize: '9px', fontWeight: 700, fontFamily: 'monospace',
                      color: card.accent, opacity: 0.4, letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}>
                      .{card.tag}()
                    </div>

                    {/* Icon box */}
                    <div style={{
                      width: '44px', height: '44px', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: card.bg === '#F7F4D5' ? '#0A3323' : 'rgba(255,255,255,0.15)',
                      border: `1.5px solid ${card.accent === '#F7F4D5' ? 'rgba(247,244,213,0.25)' : 'rgba(10,51,35,0.3)'}`,
                    }}>
                      <span style={{ color: card.bg === '#F7F4D5' ? '#F7F4D5' : card.accent }}>
                        {card.icon}
                      </span>
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1 }}>
                      <p className="font-mono" style={{ fontWeight: 900, fontSize: '14px', margin: 0, color: card.accent }}>
                        {card.label}
                      </p>
                      <p className="font-mono" style={{ fontSize: '11px', margin: '3px 0 0', opacity: 0.7, color: card.accent }}>
                        {card.sub}
                      </p>
                    </div>

                    {/* Animated arrow */}
                    <motion.div
                      style={{ color: card.accent, opacity: 0.55, flexShrink: 0 }}
                      whileHover={{ x: 4, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <ArrowRight size={15} />
                    </motion.div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}

            {/* Developer CTA */}
            <motion.div variants={fadeUp}>
              <div style={{
                background: '#0A3323',
                border: '2.5px solid #0A3323',
                boxShadow: '4px 4px 0 #839958',
                marginTop: '4px',
                position: 'relative',
                overflow: 'hidden',
              }}>

                {/* Titlebar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderBottom: '1px solid rgba(131,153,88,0.2)' }}>
                  {['#D3968C', '#839958', '#105666'].map((c, i) => (
                    <span key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, border: '1px solid rgba(10,51,35,0.4)', display: 'block' }} />
                  ))}
                  <span className="font-mono" style={{ fontSize: '10px', color: 'rgba(247,244,213,0.4)', marginLeft: '8px' }}>
                    collab.exe
                  </span>
                </div>

                {/* Body */}
                <div style={{ padding: '6px', textAlign: 'center' }}>
                  <p className="font-sketch" style={{ fontSize: '19px', color: '#D3968C', marginBottom: '8px', fontWeight: 700 }}>
                    Ready to collaborate?
                  </p>

                  <motion.a
                    href="mailto:sanjanastudys@gmail.com"
                    className="font-mono"
                    onHoverStart={() => setCtaHovered(true)}
                    onHoverEnd={() => setCtaHovered(false)}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      padding: '10px 22px', fontSize: '13px', fontWeight: 700,
                      background: ctaHovered ? '#839958' : 'transparent',
                      color: '#F7F4D5',
                      border: '2px solid #839958',
                      boxShadow: ctaHovered ? '0px 0px 0 rgba(131,153,88,0.4)' : '3px 3px 0 rgba(131,153,88,0.4)',
                      textDecoration: 'none',
                      transition: 'background 0.2s, box-shadow 0.15s',
                    }}
                    whileHover={{ y: 3 }}
                    whileTap={{ y: 3 }}
                  >
                    <span style={{ color: '#839958', marginRight: '2px' }}>&gt;</span>
                    {ctaHovered ? 'ping_me()' : 'start_collaboration()'}
                  </motion.a>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}