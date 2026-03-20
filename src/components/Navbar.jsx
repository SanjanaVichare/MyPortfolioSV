import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Stats', 'Contact'];

const pressNav = {
  rest: { y: 0, boxShadow: '3px 3px 0 #0A3323' },
  hover: { y: 3, boxShadow: '0px 0px 0 #0A3323' },
  tap: { y: 3, boxShadow: '0px 0px 0 #0A3323' },
};

export default function Navbar({ scrollProgress }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [isMobile, setIsMobile] = useState(false);
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track viewport size for responsive behaviour
  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
      setIsSmall(window.innerWidth < 640);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting)
          setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1));
      }),
      { threshold: 0.4 }
    );
    navLinks.forEach(l => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
    setActive(id);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div
        style={{
          position: 'fixed', top: 0, left: 0, height: '3px', zIndex: 9999,
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #D3968C, #105666, #839958)',
          transition: 'width 0.1s linear',
        }}
      />

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, width: '100%', boxSizing: 'border-box', overflow: 'hidden',
          paddingTop: scrolled ? '8px' : '12px',
          paddingBottom: scrolled ? '8px' : '12px',
          transition: 'padding 0.3s ease',
        }}
      >
        <div style={{ width: '100%', padding: '0 16px', boxSizing: 'border-box' }}>
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 20px',
              background: '#0A3323',
              border: '2.5px solid #0A3323',
              boxShadow: scrolled ? '4px 4px 0 #839958' : '5px 5px 0 #D3968C',
              transition: 'box-shadow 0.3s ease',
            }}
          >

            {/* ── Logo ── */}
            <motion.div
              style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
              whileHover={{ scale: 1.04 }}
              onClick={() => scrollTo('home')}
            >
              <div style={{
                width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#D3968C', border: '2px solid #F7F4D5',
                fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: '12px',
                color: '#F7F4D5', boxShadow: '2px 2px 0 #F7F4D5',
                flexShrink: 0,
              }}>
                SV
              </div>
              <span style={{
                fontFamily: 'Caveat, cursive', fontSize: '20px', fontWeight: 700,
                color: '#F7F4D5', display: 'block',
              }}>
                sanjana.dev
              </span>
            </motion.div>

            {/* ── Desktop nav links — hidden on mobile ── */}
            {!isMobile && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {navLinks.map((link) => {
                  const isActive = active === link;
                  return (
                    <motion.button
                      key={link}
                      onClick={() => scrollTo(link)}
                      style={{
                        background: isActive ? '#105666' : 'transparent',
                        color: isActive ? '#F7F4D5' : '#839958',
                        border: isActive ? '1.5px solid #F7F4D5' : '1.5px solid transparent',
                        padding: '4px 12px', fontSize: '13px', fontWeight: 600,
                        cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace',
                        transition: 'all 0.15s ease',
                        boxShadow: isActive ? '2px 2px 0 #F7F4D5' : 'none',
                      }}
                      whileHover={!isActive ? { color: '#F7F4D5', backgroundColor: 'rgba(247,244,213,0.08)' } : {}}
                      whileTap={{ scale: 0.95 }}
                    >
                      {link}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* ── CTA + hamburger ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {/* Hire Me — hidden on very small screens */}
              {!isSmall && (
                <motion.a
                  href="mailto:sanjanastudys@gmail.com"
                  variants={pressNav}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '7px 16px', fontSize: '13px', fontWeight: 700,
                    background: '#D3968C', color: '#F7F4D5',
                    border: '2px solid #F7F4D5', boxShadow: '3px 3px 0 #0A3323',
                    textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace',
                    flexShrink: 0,
                  }}
                >
                  ✉️ Hire Me
                </motion.a>
              )}

              {/* Hamburger — mobile only */}
              {isMobile && (
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  style={{
                    color: '#F7F4D5', background: 'transparent',
                    border: '1.5px solid #839958', padding: '6px',
                    cursor: 'pointer', display: 'flex',
                  }}
                >
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              )}
            </div>
          </div>

          {/* ── Mobile menu ── */}
          <AnimatePresence>
            {menuOpen && isMobile && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                style={{
                  marginTop: '4px', padding: '12px',
                  background: '#0A3323',
                  border: '2px solid #839958',
                  boxShadow: '4px 4px 0 #839958',
                  display: 'flex', flexDirection: 'column', gap: '4px',
                }}
              >
                {navLinks.map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollTo(link)}
                    style={{
                      textAlign: 'left', padding: '8px 12px',
                      fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 600,
                      color: active === link ? '#D3968C' : '#839958',
                      background: active === link ? 'rgba(211,150,140,0.1)' : 'transparent',
                      border: 'none', borderBottom: '1px dashed rgba(131,153,88,0.25)',
                      cursor: 'pointer', transition: 'color 0.15s',
                    }}
                  >
                    {active === link ? '→ ' : '   '}{link}
                  </button>
                ))}

                {/* Show Hire Me in mobile menu too if screen is very small */}
                {isSmall && (
                  <a
                    href="mailto:sanjanastudys@gmail.com"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      padding: '8px 12px', marginTop: '4px',
                      fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: 700,
                      color: '#D3968C', background: 'rgba(211,150,140,0.1)',
                      border: 'none', textDecoration: 'none',
                      borderTop: '1px solid rgba(131,153,88,0.4)',
                    }}
                  >
                    ✉️ Hire Me
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  );
}