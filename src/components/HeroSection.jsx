import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Github, Linkedin, Mail, ChevronDown, X, Check } from 'lucide-react';
import meImg from '../assets/me.png';

const pressButton = {
  rest: { y: 0, boxShadow: '4px 4px 0 #0A3323' },
  hover: { y: 4, boxShadow: '0px 0px 0 #0A3323' },
  tap: { y: 4, boxShadow: '0px 0px 0 #0A3323' },
};
const pressIcon = {
  rest: { y: 0, boxShadow: '2px 2px 0 #0A3323' },
  hover: { y: 3, boxShadow: '0px 0px 0 #0A3323' },
  tap: { y: 3, boxShadow: '0px 0px 0 #0A3323' },
};

function MagneticWrap({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: 'inline-block' }}
      onMouseMove={e => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

function StickyNote() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState('Open to\nwork!');
  const [draft, setDraft] = useState(text);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);

  const openNote = () => { if (!isDragging) { setIsOpen(true); setDraft(text); } };
  const closeNote = (e) => { e.stopPropagation(); setIsOpen(false); setIsEditing(false); };
  const saveNote = (e) => { e.stopPropagation(); setText(draft); setIsEditing(false); };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div className="font-sketch" onClick={openNote}
            drag dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setTimeout(() => setIsDragging(false), 80)}
            initial={{ opacity: 0, scale: 0.6, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 5 }}
            exit={{ opacity: 0, scale: 0.4, rotate: 20, transition: { duration: 0.25 } }}
            whileHover={{ rotate: 8, scale: 1.08, boxShadow: '4px 6px 12px rgba(10,51,35,0.25)', transition: { duration: 0.15 } }}
            style={{
              position: 'absolute', top: '0px', right: '-4px', zIndex: 20,
              width: '72px', height: '68px', padding: '8px',
              background: '#839958', color: '#F7F4D5',
              border: '1.5px solid #0A3323', boxShadow: '2px 3px 8px rgba(10,51,35,0.2)',
              fontSize: '11px', fontWeight: 700, textAlign: 'center', lineHeight: 1.35,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'grab', userSelect: 'none',
              clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)',
            }}
          >
            <svg style={{ position: 'absolute', top: 0, right: 0, width: '14px', height: '14px' }} viewBox="0 0 14 14">
              <path d="M14 0 L14 14 L0 0 Z" fill="rgba(0,0,0,0.15)" />
            </svg>
            <span style={{ whiteSpace: 'pre-line', lineHeight: 1.3 }}>{text}</span>
            <span style={{ fontSize: '8px', opacity: 0.6, marginTop: '3px' }}>click to edit</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div ref={dragRef} drag dragMomentum={false} className="font-sketch"
            initial={{ scale: 0.4, opacity: 0, rotate: 5 }}
            animate={{ scale: 1, opacity: 1, rotate: -1 }}
            exit={{ scale: 0.4, opacity: 0, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            style={{
              position: 'fixed', top: '120px', right: '60px', zIndex: 999,
              width: '200px', background: '#839958',
              border: '2px solid #0A3323', boxShadow: '6px 8px 0 #0A3323',
              cursor: 'grab', userSelect: 'none',
              clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)',
            }}
          >
            <svg style={{ position: 'absolute', top: 0, right: 0, width: '24px', height: '24px', zIndex: 2 }} viewBox="0 0 24 24">
              <path d="M24 0 L24 24 L0 0 Z" fill="rgba(0,0,0,0.18)" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px 6px', borderBottom: '1.5px solid rgba(10,51,35,0.2)' }}>
              <span style={{ fontSize: '10px', color: '#F7F4D5', opacity: 0.7, fontWeight: 600 }}>📌 sticky note</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {isEditing && (
                  <motion.button onClick={saveNote} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                    style={{ background: '#F7F4D5', border: '1px solid #0A3323', borderRadius: '2px', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#0A3323' }}>
                    <Check size={11} />
                  </motion.button>
                )}
                <motion.button onClick={closeNote} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                  style={{ background: '#8D5F67', border: '1px solid #0A3323', borderRadius: '2px', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#F7F4D5' }}>
                  <X size={11} />
                </motion.button>
              </div>
            </div>
            <div style={{ padding: '10px' }}>
              {isEditing ? (
                <textarea autoFocus value={draft} onChange={e => setDraft(e.target.value)}
                  onClick={e => e.stopPropagation()} onMouseDown={e => e.stopPropagation()}
                  style={{ width: '100%', minHeight: '80px', background: 'transparent', border: 'none', outline: 'none', resize: 'none', fontFamily: 'Caveat, cursive', fontSize: '16px', fontWeight: 600, color: '#F7F4D5', lineHeight: 1.45 }} />
              ) : (
                <p onClick={e => { e.stopPropagation(); setIsEditing(true); setDraft(text); }}
                  style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#F7F4D5', lineHeight: 1.45, whiteSpace: 'pre-line', cursor: 'text', minHeight: '60px' }}>
                  {text}
                </p>
              )}
              {[0, 1, 2].map(l => <div key={l} style={{ height: '1px', background: 'rgba(247,244,213,0.15)', margin: '8px 0' }} />)}
              {!isEditing && <p style={{ margin: '6px 0 0', fontSize: '10px', color: 'rgba(247,244,213,0.55)', fontStyle: 'italic' }}>tap text to edit · drag to move</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const avatarRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });

  const avatarY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const avatarRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const avatarScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.88]);
  const leftX = useTransform(scrollYProgress, [0, 0.5], [0, -40]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const barWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const stiltX = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const stiltY = useSpring(tiltY, { stiffness: 120, damping: 18 });

  const handleAvatarMove = (e) => {
    const rect = avatarRef.current?.getBoundingClientRect();
    if (!rect) return;
    tiltX.set(((e.clientY - rect.top) / rect.height - 0.5) * 10);
    tiltY.set(-((e.clientX - rect.left) / rect.width - 0.5) * 10);
  };
  const handleAvatarLeave = () => { tiltX.set(0); tiltY.set(0); };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="grid-paper min-h-screen flex items-center relative overflow-hidden"
      style={{
        background: '#F7F4D5',
        paddingTop: '96px',      // keep navbar clearance
        paddingBottom: '60px',
        paddingLeft: '40px',     // ← matches About + Skills
        paddingRight: '40px',
      }}
    >
      {/* Scroll progress bar */}
      <motion.div style={{ position: 'fixed', bottom: 0, left: 0, height: '3px', background: 'linear-gradient(90deg, #D3968C, #105666, #839958)', width: barWidth, zIndex: 100, originX: 0 }} />

      {/* ════ CONTAINER CARD — fills the padded section ════ */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        style={{
          width: '100%',
          background: 'rgba(247, 244, 213, 0.6)',
          border: '2.5px solid #0A3323',
          boxShadow: '8px 8px 0 #0A3323',
          padding: '40px 48px',
          position: 'relative',
        }}
      >
        {/* Corner accent dots */}
        {[
          { top: '-6px', left: '-6px' },
          { top: '-6px', right: '-6px' },
          { bottom: '-6px', left: '-6px' },
          { bottom: '-6px', right: '-6px' },
        ].map((pos, i) => (
          <div key={i} style={{ position: 'absolute', width: '10px', height: '10px', background: '#D3968C', border: '2px solid #0A3323', ...pos }} />
        ))}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>

          {/* ══ LEFT ══ */}
          <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '16px', x: leftX, opacity: leftOpacity }}>

            <motion.p className="font-sketch"
              style={{ fontSize: '22px', fontWeight: 700, color: '#105666', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
            >
              Hi there!{' '}
              <motion.span animate={{ rotate: [0, 20, -10, 20, 0] }} transition={{ delay: 1.4, duration: 0.8, repeat: Infinity, repeatDelay: 4 }}>👋</motion.span>
            </motion.p>

            <motion.div
              style={{ fontSize: '48px', fontWeight: 900, lineHeight: 1.1, color: '#0A3323', margin: 0 }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              <div>I'm Sanjana Vichare</div>
            </motion.div>

            {/* Role chips */}
            <motion.div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              {[
                { label: 'Developer', bg: '#839958', color: '#F7F4D5' },
                { label: 'Flutter Dev', bg: '#105666', color: '#F7F4D5' },
                { label: 'Game Dev', bg: '#8D5F67', color: '#F7F4D5' },
              ].map(({ label, bg, color }, i) => (
                <motion.span key={label} className="font-mono"
                  style={{ background: bg, color, border: '2px solid #0A3323', boxShadow: '2px 2px 0 #0A3323', padding: '2px 12px', fontSize: '11px', fontWeight: 700, cursor: 'default' }}
                  whileHover={{ y: -3, boxShadow: '4px 4px 0 #0A3323' }}
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 + i * 0.08, type: 'spring' }}>
                  {label}
                </motion.span>
              ))}
            </motion.div>

            {/* Bio */}
            <motion.p style={{ fontSize: '15px', lineHeight: 1.8, color: '#0A3323', opacity: 0.85, margin: 0, maxWidth: '400px' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              Full Stack developer by day, game creator by night —{' '}
              <span style={{ fontWeight: 700, color: '#105666' }}>crafting interactive, human-centred tech.</span>
            </motion.p>

            <br />

            {/* Socials + CTA */}
            <motion.div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', paddingTop: '4px' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              {[
                { icon: <Github size={16} />, href: 'https://github.com/SanjanaVichare' },
                { icon: <Linkedin size={16} />, href: 'https://linkedin.com/' },
                { icon: <Mail size={16} />, href: 'mailto:sanjanastudys@gmail.com' },
              ].map(({ icon, href }, i) => (
                <MagneticWrap key={i} strength={0.4}>
                  <motion.a href={href} target="_blank" rel="noopener noreferrer"
                    variants={pressIcon} initial="rest" whileHover="hover" whileTap="tap"
                    style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #0A3323', boxShadow: '2px 2px 0 #0A3323', color: '#0A3323', background: '#F7F4D5', textDecoration: 'none' }}>
                    {icon}
                  </motion.a>
                </MagneticWrap>
              ))}

              <div style={{ position: 'relative', marginLeft: '10px' }}>
                <svg width="60" height="32" viewBox="0 0 60 32"
                  style={{ position: 'absolute', top: '-32px', left: '10px', opacity: 0.4, pointerEvents: 'none' }}>
                  <path d="M8 28 Q18 6 48 5" stroke="#0A3323" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M43 1 L48 5 L43 9" stroke="#0A3323" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="font-sketch" style={{ position: 'absolute', top: '-43px', left: '60px', fontSize: '20px', color: '#8D5F67', transform: 'rotate(-5deg)', whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none' }}>
                  hire me!
                </span>
                <MagneticWrap strength={0.25}>
                  <motion.button className="font-mono"
                    variants={pressButton} initial="rest" whileHover="hover" whileTap="tap"
                    style={{ padding: '10px 24px', fontWeight: 700, fontSize: '14px', background: '#105666', color: '#F7F4D5', border: '2px solid #0A3323', boxShadow: '4px 4px 0 #0A3323', cursor: 'pointer' }}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                    Get in Touch!
                  </motion.button>
                </MagneticWrap>
              </div>
            </motion.div>

            <motion.button className="font-mono"
              style={{ fontSize: '12px', fontWeight: 700, color: '#8D5F67', textDecoration: 'underline', textUnderlineOffset: '4px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              whileHover={{ x: 3 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              → View Projects
            </motion.button>
          </motion.div>

          {/* ══ RIGHT: Avatar ══ */}
          <motion.div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '36px 40px', y: avatarY }}>
            <StickyNote />

            <motion.div ref={avatarRef} onMouseMove={handleAvatarMove} onMouseLeave={handleAvatarLeave}
              style={{ rotateX: stiltX, rotateY: stiltY, scale: avatarScale, rotate: avatarRotate, transformStyle: 'preserve-3d', perspective: 800 }}>
              <div style={{ position: 'relative', width: '280px', background: '#105666', border: '3px solid #0A3323', boxShadow: '8px 8px 0 #0A3323', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible', paddingBottom: '20px' }}>
                <motion.img src={meImg} alt="Sanjana Vichare"
                  style={{ width: '100%', height: '280px', objectFit: 'cover', objectPosition: 'top center', display: 'block', borderBottom: '2px solid rgba(247,244,213,0.15)' }}
                  whileHover={{ scale: 1.04 }} transition={{ duration: 0.3 }} />
                <div style={{ padding: '12px 16px 0', textAlign: 'center' }}>
                  <span className="font-sketch" style={{ color: '#F7F4D5', fontSize: '16px', fontWeight: 700 }}>Sanjana Vichare</span>
                  <br />
                  <span className="font-mono" style={{ color: '#D3968C', fontSize: '11px', fontWeight: 600 }}>@sanjana.vichare</span>
                </div>
                <motion.div className="font-mono"
                  style={{ position: 'absolute', bottom: '-16px', right: '-12px', padding: '6px 12px', fontSize: '11px', fontWeight: 700, background: '#D3968C', color: '#F7F4D5', border: '2px solid #0A3323', boxShadow: '3px 3px 0 #0A3323' }}
                  animate={{ rotate: [0, 2, -2, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                  Full-Stack Dev
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
      {/* ════ END CONTAINER ════ */}

      {/* Scroll cue */}
      <motion.div
        style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
        animate={{ y: [0, 7, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
        <span className="font-sketch" style={{ fontSize: '12px', color: '#839958' }}>scroll down</span>
        <ChevronDown size={16} style={{ color: '#839958' }} />
      </motion.div>
    </section>
  );
}