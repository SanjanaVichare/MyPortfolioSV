import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

const categoryConfig = {
  Languages: { accent: '#839958', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  Frameworks: { accent: '#D3968C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
  Tools: { accent: '#105666', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  Development: { accent: '#8D5F67', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
};

const deviconMap = {
  'Python': 'python', 'Dart': 'dart', 'Java': 'java', 'PHP': 'php', 'JavaScript': 'javascript',
  'TypeScript': 'typescript', 'SQL': 'mysql', 'HTML': 'html5', 'CSS': 'css3',
  'React': 'react', 'Flutter': 'flutter', 'Flask': 'flask',
  'Tailwind CSS': 'tailwindcss', 'Express.js': 'express',
  'Git': 'git', 'MongoDB': 'mongodb', 'SQLite': 'sqlite',
  'Figma': 'figma', 'VS Code': 'vscode',
  'REST APIs': null, 'Full-Stack': null, 'Mobile Dev': null,
  'Game Dev': null, 'Computer Vision': null, 'NLP': null,
};

// Palette colors cycled across chips
const HOVER_COLORS = ['#839958', '#D3968C', '#105666', '#8D5F67'];

function deviconUrl(slug) {
  return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function Chip({ skill, globalIndex }) {
  const hoverBg = HOVER_COLORS[globalIndex % HOVER_COLORS.length];
  const slug = deviconMap[skill];

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={{
        rest: { y: 0, boxShadow: '2px 2px 0 #0A3323', backgroundColor: '#F7F4D5' },
        hover: { y: 2, boxShadow: '0px 0px 0 #0A3323', backgroundColor: hoverBg },
        tap: { y: 2, boxShadow: '0px 0px 0 #0A3323', backgroundColor: hoverBg },
      }}
      transition={{ duration: 0.12 }}
      style={{
        border: '2px solid #0A3323',
        padding: '6px 14px',
        fontSize: '13px',
        fontWeight: 700,
        fontFamily: 'monospace',
        color: '#0A3323',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        letterSpacing: '0.02em',
        userSelect: 'none',
      }}
    >
      {slug && (
        <img
          src={deviconUrl(slug)}
          alt={skill}
          style={{
            width: '16px',
            height: '16px',
            objectFit: 'contain',
            flexShrink: 0,
            filter: 'grayscale(100%) brightness(0)',  // force black & white
          }}
          onError={e => { e.target.style.display = 'none'; }}
        />
      )}
      {skill}
    </motion.div>
  );
}

export default function SkillsSection() {
  // Track global chip index across all categories for color cycling
  let globalIdx = 0;

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />

      <section
        id="skills"
        className="grid-paper"
        style={{ background: '#F7F4D5', minHeight: '100vh', padding: '40px' }}
      >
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
              SKILLS
            </div>
            <p className="font-sketch" style={{ color: '#8D5F67', fontSize: '18px', marginTop: '10px', marginBottom: '6px' }}>
              Things I love working with
            </p>
            <div style={{ width: '80px', height: '4px', background: '#839958', border: '1px solid #0A3323' }} />
          </motion.div>

          {/* Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}
          >
            {Object.entries(skills).map(([category, items], catIdx) => {
              const config = categoryConfig[category];
              return (
                <motion.div key={category} variants={fadeUp}>
                  <div style={{ background: '#ffffff', border: '2.5px solid #0A3323', boxShadow: '6px 6px 0 #0A3323', borderTop: `5px solid ${config.accent}`, padding: '24px 28px' }}>

                    {/* Category header — icon also black & white */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingBottom: '14px', borderBottom: '2px solid #0A3323' }}>
                      <img
                        src={config.icon}
                        alt={category}
                        style={{ width: '32px', height: '32px', objectFit: 'contain', filter: 'grayscale(100%) brightness(0)' }}
                      />
                      <h3 className="font-mono" style={{ fontWeight: 900, fontSize: '18px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#0A3323', margin: 0 }}>
                        {category}
                      </h3>
                    </div>

                    {/* Chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {items.map((skill) => {
                        const idx = globalIdx++;
                        return <Chip key={skill} skill={skill} globalIndex={idx} />;
                      })}
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </motion.div>
      </section>
    </>
  );
}