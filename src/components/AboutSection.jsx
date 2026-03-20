import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

/*
  Brand palette:
  Dark green     #0A3323
  Moss green     #839958
  Beige          #F7F4D5
  Rosy brown     #D3968C
  Midnight green #105666
  Mauve          #8D5F67
*/

const COLORS = {
  moss: '#839958',
  rosy: '#D3968C',
  teal: '#105666',
  mauve: '#8D5F67',
};

function Highlight({ children, color = 'moss', delay = 0, direction = 'left', bold = false }) {
  const bg = COLORS[color] ?? color;
  return (
    <span
      className={`hl hl-dir-${direction}`}
      data-delay={delay}
      style={{
        backgroundImage: `linear-gradient(${bg}60, ${bg}60)`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: '0% 85%',
        backgroundPosition: direction === 'left' ? 'left center' : 'right center',
        paddingLeft: '3px',
        paddingRight: '3px',
        fontWeight: bold ? 700 : 'inherit',
        color: '#0A3323',
        borderRadius: '2px',
        display: 'inline',
      }}
    >
      {children}
    </span>
  );
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const hlOpacity = useTransform(scrollYProgress, [0.15, 0.35, 0.65, 0.85], [0, 1, 1, 0.15]);

  return (
    <>
      <style>{`
        @keyframes paint-l {
          from { background-size: 0%   85%; }
          to   { background-size: 100% 85%; }
        }
        @keyframes paint-r {
          from { background-size: 0%   85%; background-position: right center; }
          to   { background-size: 100% 85%; background-position: right center; }
        }
        .about-live .hl               { animation: paint-l 0.65s cubic-bezier(0.22,1,0.36,1) forwards; }
        .about-live .hl-dir-right     { animation-name: paint-r; }
        .about-live .hl[data-delay="0"] { animation-delay: 0.05s; }
        .about-live .hl[data-delay="1"] { animation-delay: 0.35s; }
        .about-live .hl[data-delay="2"] { animation-delay: 0.65s; }
        .about-live .hl[data-delay="3"] { animation-delay: 0.95s; }
        .about-live .hl[data-delay="4"] { animation-delay: 1.25s; }
        .about-live .hl[data-delay="5"] { animation-delay: 1.55s; }
        .about-live .hl[data-delay="6"] { animation-delay: 1.85s; }
        .about-live .hl[data-delay="7"] { animation-delay: 2.15s; }
        .about-live .hl[data-delay="8"] { animation-delay: 2.45s; }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        className={`grid-paper relative${isInView ? ' about-live' : ''}`}
        style={{ background: '#F7F4D5', minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '40px' }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            flex: 1,
            margin: '0',
            border: '2.5px solid #0A3323',
            boxShadow: '8px 8px 0 #0A3323',
            padding: '40px 48px',
            position: 'relative',
            background: 'rgba(247, 244, 213, 0.6)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Corner dots — rosy brown */}
          {[{ top: '-6px', left: '-6px' }, { top: '-6px', right: '-6px' }, { bottom: '-6px', left: '-6px' }, { bottom: '-6px', right: '-6px' }].map((pos, i) => (
            <div key={i} style={{ position: 'absolute', width: '10px', height: '10px', background: '#D3968C', border: '2px solid #0A3323', zIndex: 2, ...pos }} />
          ))}

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            style={{ marginBottom: '28px' }}
          >
            <div
              className="font-mono"
              style={{ display: 'inline-block', background: '#0A3323', color: '#F7F4D5', padding: '4px 16px', fontSize: '13px', fontWeight: 900, letterSpacing: '0.1em', boxShadow: '3px 3px 0 #839958' }}
            >
              ABOUT
            </div>
            {/* Accent bar — moss green instead of yellow */}
            <div style={{ width: '80px', height: '4px', background: '#839958', border: '1px solid #0A3323', marginTop: '10px' }} />
          </motion.div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px', alignItems: 'start', flex: 1 }}>

            {/* ── LEFT: bio card ── */}
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div
                variants={fadeUp}
                style={{
                  background: '#fff',
                  border: '2.5px solid #0A3323',
                  boxShadow: '6px 6px 0 #0A3323',
                  padding: '32px 36px',
                  position: 'relative',
                  borderLeft: '6px solid #839958', // moss green accent bar
                }}
              >
                {/* Pin — rosy brown */}
                <div style={{ position: 'absolute', top: '-16px', left: '28px', width: '28px', height: '28px', borderRadius: '50%', background: '#D3968C', border: '2px solid #0A3323', boxShadow: '2px 2px 0 #0A3323', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px' }}>
                  📌
                </div>

                <motion.div style={{ opacity: hlOpacity }}>

                  <p style={{ fontSize: '17px', lineHeight: 2.1, color: '#0A3323', margin: '8px 0 20px' }}>
                    I'm a creative developer who builds{' '}
                    <Highlight color="rosy" delay={0} direction="left" bold>mobile apps</Highlight>
                    ,{' '}
                    <Highlight color="teal" delay={1} direction="right" bold>full-stack systems</Highlight>
                    , and{' '}
                    <Highlight color="moss" delay={2} direction="left" bold>experimental games</Highlight>
                    {' '}— combining technology with creativity.
                  </p>

                  <div style={{ borderTop: '1.5px dashed rgba(10,51,35,0.2)', margin: '0 0 20px' }} />

                  <p style={{ fontSize: '17px', lineHeight: 2.1, color: '#0A3323', margin: '0 0 20px' }}>
                    Currently pursuing a{' '}
                    <Highlight color="moss" delay={3} direction="left" bold>Bachelor's in Computer Engineering</Highlight>
                    , I thrive at the intersection of design and engineering. My work spans from{' '}
                    <Highlight color="teal" delay={4} direction="right">AI-powered sign language recognition</Highlight>
                    {' '}to{' '}
                    <Highlight color="mauve" delay={5} direction="left">SQL mystery games</Highlight>
                    {' '}— every project is a chance to craft something meaningful.
                  </p>

                  <div style={{ borderTop: '1.5px dashed rgba(10,51,35,0.2)', margin: '0 0 20px' }} />

                  <p style={{ fontSize: '17px', lineHeight: 2.1, color: '#0A3323', margin: 0 }}>
                    I bring a unique blend of{' '}
                    <Highlight color="rosy" delay={6} direction="left" bold>technical expertise</Highlight>
                    ,{' '}
                    <Highlight color="teal" delay={7} direction="right" bold>creative thinking</Highlight>
                    , and genuine enthusiasm for building{' '}
                    <Highlight color="moss" delay={8} direction="left" bold>impactful software solutions</Highlight>
                    .
                  </p>

                </motion.div>
              </motion.div>
            </motion.div>

            {/* ── RIGHT: sidebar ── */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              {/* Experience card — moss green instead of yellow */}
              <motion.div
                variants={fadeUp}
                style={{ background: '#839958', border: '2.5px solid #0A3323', boxShadow: '5px 5px 0 #0A3323', padding: '18px', position: 'relative', rotate: '1deg' }}
                whileHover={{ rotate: 0, boxShadow: '8px 8px 0 #0A3323' }}
              >
                <h3 className="font-mono" style={{ fontWeight: 900, fontSize: '12px', color: '#F7F4D5', margin: '0 0 12px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Experience
                </h3>
                {[
                  { title: '🔧 Freelance Developer', sub: 'Mobile + Web systems', detail: 'Flutter · APIs · Databases · UI/UX' },
                  { title: '🎓 B.E. Computer Engineering', sub: "Bachelor's — Ongoing", detail: null },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    style={{ background: '#F7F4D5', border: '1.5px solid #0A3323', boxShadow: '2px 2px 0 #0A3323', padding: '10px', marginBottom: i === 0 ? '8px' : 0 }}
                    whileHover={{ x: 4 }}
                  >
                    <p className="font-mono" style={{ fontWeight: 700, fontSize: '12px', color: '#0A3323', margin: 0 }}>{item.title}</p>
                    <p style={{ fontSize: '11px', color: '#105666', margin: '3px 0 0', fontWeight: 600 }}>{item.sub}</p>
                    {item.detail && <p style={{ fontSize: '11px', color: '#0A3323', margin: '5px 0 0', opacity: 0.75 }}>{item.detail}</p>}
                  </motion.div>
                ))}

                {/* Badge — rosy brown */}
                <motion.div
                  className="font-mono"
                  style={{ position: 'absolute', bottom: '-13px', right: '-10px', padding: '4px 10px', fontSize: '11px', fontWeight: 700, background: '#D3968C', color: '#F7F4D5', border: '2px solid #0A3323', boxShadow: '3px 3px 0 #0A3323' }}
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  Open to Work
                </motion.div>
              </motion.div>

              {/* CTA */}
              <motion.div variants={fadeUp} style={{ position: 'relative', paddingTop: '28px' }}>
                <svg width="70" height="36" viewBox="0 0 70 36"
                  style={{ position: 'absolute', top: '2px', left: '16px', opacity: 0.4, pointerEvents: 'none' }}>
                  <path d="M8 32 Q22 8 56 6" stroke="#0A3323" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M50 2 L56 6 L50 10" stroke="#0A3323" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {/* Sketch label — mauve */}
                <span
                  className="font-sketch"
                  style={{ position: 'absolute', top: '-6px', left: '62px', fontSize: '18px', color: '#8D5F67', transform: 'rotate(-4deg)', pointerEvents: 'none', userSelect: 'none' }}
                >
                  let's collab!
                </span>
                {/* Button — midnight green */}
                <motion.button
                  className="font-mono"
                  style={{ padding: '10px 26px', fontWeight: 700, fontSize: '13px', background: '#105666', color: '#F7F4D5', border: '2px solid #0A3323', boxShadow: '4px 4px 0 #0A3323', cursor: 'pointer', marginTop: '28px', display: 'block' }}
                  whileHover={{ y: 4, boxShadow: '0px 0px 0 #0A3323' }}
                  whileTap={{ y: 4, boxShadow: '0px 0px 0 #0A3323' }}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get in Touch!
                </motion.button>
              </motion.div>
            </motion.div>

          </div>
        </motion.div>
      </section>
    </>
  );
}