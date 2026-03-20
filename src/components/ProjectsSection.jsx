import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { projects } from '../data/portfolioData';
import { Github, ExternalLink, X } from 'lucide-react';

/*
  Brand palette:
  Dark green     #0A3323
  Moss green     #839958
  Beige          #F7F4D5
  Rosy brown     #D3968C
  Midnight green #105666
  Mauve          #8D5F67
*/

// Cycle brand accent colors across project cards
const CARD_COLORS = ['#839958', '#D3968C', '#105666', '#8D5F67'];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function ProjectsSection() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="projects"
      className="grid-paper"
      style={{ background: '#F7F4D5', minHeight: '100vh', padding: '40px' }}
    >
      {/* Outer container — matches Hero / About / Skills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{
          border: '2.5px solid #0A3323',
          boxShadow: '8px 8px 0 #0A3323',
          background: 'rgba(247, 244, 213, 0.6)',
          padding: '40px 48px',
          position: 'relative',
        }}
      >
        {/* Corner dots */}
        {[{ top: '-6px', left: '-6px' }, { top: '-6px', right: '-6px' }, { bottom: '-6px', left: '-6px' }, { bottom: '-6px', right: '-6px' }].map((pos, i) => (
          <div key={i} style={{ position: 'absolute', width: '10px', height: '10px', background: '#D3968C', border: '2px solid #0A3323', ...pos }} />
        ))}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '36px' }}
        >
          <div className="font-mono" style={{ display: 'inline-block', background: '#0A3323', color: '#F7F4D5', padding: '4px 16px', fontSize: '13px', fontWeight: 900, letterSpacing: '0.1em', boxShadow: '3px 3px 0 #839958' }}>
            PROJECTS
          </div>
          <p className="font-sketch" style={{ color: '#8D5F67', fontSize: '18px', marginTop: '10px', marginBottom: '6px' }}>
            Things I've built with love (and too much chai)
          </p>
          <div style={{ width: '80px', height: '4px', background: '#839958', border: '1px solid #0A3323' }} />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}
        >
          {projects.map((project, i) => {
            const accent = CARD_COLORS[i % CARD_COLORS.length];
            const isLight = accent === '#839958' || accent === '#D3968C';
            return (
              <motion.div
                key={project.title}
                variants={fadeUp}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                onClick={() => setSelected({ ...project, accent })}
                whileHover={{ y: -5, boxShadow: '8px 8px 0 #0A3323' }}
                initial={{ boxShadow: '4px 4px 0 #0A3323' }}
                style={{
                  background: '#ffffff',
                  border: '2.5px solid #0A3323',
                  boxShadow: '4px 4px 0 #0A3323',
                  borderTop: `5px solid ${accent}`,
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ padding: '20px 22px' }}>

                  {/* Title row */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                    <div>
                      <h3 className="font-mono" style={{ fontWeight: 900, fontSize: '13px', color: '#0A3323', margin: 0, lineHeight: 1.3 }}>
                        {project.title}
                      </h3>
                      {/* Animated underline */}
                      <motion.div
                        style={{ height: '3px', background: accent, border: '0.5px solid rgba(10,51,35,0.3)', marginTop: '4px' }}
                        animate={{ width: hovered === i ? '100%' : '40%' }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '12px', lineHeight: 1.7, color: '#0A3323', opacity: 0.8, marginBottom: '14px' }}>
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                    {project.tech.map(t => (
                      <span key={t} className="font-mono" style={{ background: accent, border: '1.5px solid #0A3323', padding: '2px 8px', fontSize: '10px', fontWeight: 700, color: '#0A3323' }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingTop: '12px', borderTop: '1.5px dashed rgba(10,51,35,0.2)' }}>
                    <motion.a href={project.github} onClick={e => e.stopPropagation()}
                      style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: '#0A3323', textDecoration: 'none' }}
                      whileHover={{ x: 3 }}>
                      <Github size={12} /> Code
                    </motion.a>
                    <motion.a href={project.live} onClick={e => e.stopPropagation()}
                      style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700, color: '#105666', textDecoration: 'none' }}
                      whileHover={{ x: 3 }}>
                      <ExternalLink size={12} /> Live
                    </motion.a>
                    <motion.span className="font-sketch"
                      style={{ marginLeft: 'auto', fontSize: '11px', color: '#839958' }}
                      animate={hovered === i ? { opacity: 1, x: 0 } : { opacity: 0, x: 8 }}
                    >
                      expand →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: 'rgba(10,51,35,0.75)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              style={{ maxWidth: '480px', width: '100%', background: 'white', border: '3px solid #0A3323', boxShadow: '10px 10px 0 #0A3323', position: 'relative' }}
              initial={{ scale: 0.75, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.75, rotate: 4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Top accent bar */}
              <div style={{ height: '6px', background: selected.accent }} />

              <div style={{ padding: '24px 28px' }}>
                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <h2 className="font-mono" style={{ fontWeight: 900, fontSize: '20px', color: '#0A3323', margin: 0 }}>
                      {selected.title}
                    </h2>
                    <div style={{ height: '4px', width: '56px', background: selected.accent, border: '0.5px solid #0A3323', marginTop: '6px' }} />
                  </div>
                  <motion.button
                    style={{ border: '2px solid #0A3323', background: '#F7F4D5', padding: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '2px 2px 0 #0A3323' }}
                    whileHover={{ rotate: 90, boxShadow: '0px 0px 0 #0A3323', y: 2 }}
                    onClick={() => setSelected(null)}
                  >
                    <X size={15} />
                  </motion.button>
                </div>

                <p style={{ fontSize: '14px', lineHeight: 1.8, color: '#0A3323', marginBottom: '20px' }}>
                  {selected.description}
                </p>

                {/* Tech stack */}
                <div style={{ marginBottom: '20px' }}>
                  <h4 className="font-mono" style={{ fontWeight: 900, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#839958', marginBottom: '10px' }}>
                    Tech Stack
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {selected.tech.map(t => (
                      <span key={t} className="font-mono" style={{ background: selected.accent, border: '1.5px solid #0A3323', boxShadow: '2px 2px 0 #0A3323', padding: '4px 12px', fontSize: '12px', fontWeight: 700, color: '#0A3323' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA buttons */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <motion.a href={selected.github}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 700, background: '#0A3323', color: '#F7F4D5', border: '2px solid #0A3323', boxShadow: '3px 3px 0 #839958', textDecoration: 'none' }}
                    whileHover={{ y: 3, boxShadow: '0px 0px 0 #839958' }}
                    whileTap={{ y: 3, boxShadow: '0px 0px 0 #839958' }}
                  >
                    <Github size={14} /> View Code
                  </motion.a>
                  <motion.a href={selected.live}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 700, background: selected.accent, color: '#0A3323', border: '2px solid #0A3323', boxShadow: '3px 3px 0 #0A3323', textDecoration: 'none' }}
                    whileHover={{ y: 3, boxShadow: '0px 0px 0 #0A3323' }}
                    whileTap={{ y: 3, boxShadow: '0px 0px 0 #0A3323' }}
                  >
                    <ExternalLink size={14} /> Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}