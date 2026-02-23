import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../styles/Hero.css';

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  const navigate = useNavigate();

  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="hero-inner">
        <motion.div
          className="hero-text"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-greeting" variants={fadeUp}>
            Hello, I'm
          </motion.p>

          <motion.h1 className="hero-name" variants={fadeUp}>
            <span className="hero-name-accent">Meghna</span> Swaminathan
          </motion.h1>

          <motion.p className="hero-role" variants={fadeUp}>
            Building Products at the Intersection of Data, Systems, and People
          </motion.p>

          <motion.p className="hero-description" variants={fadeUp}>
            Purdue Computer Science graduate with experience in enterprise platforms, data integrations, and early-stage product work.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <button className="btn-pill" onClick={() => navigate('/projects')}>
              View My Work
            </button>
            <button className="btn-pill" onClick={() => navigate('/contact')}>
              Get In Touch
            </button>
          </motion.div>

          <motion.div className="hero-socials" variants={fadeUp}>
            <a
              href="https://linkedin.com/in/meghnaswaminathan0131"
              target="_blank"
              rel="noreferrer"
              className="social-circle"
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="mailto:meghna.swaminathan0131@gmail.com"
              className="social-circle"
              aria-label="Email"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        <div className="hero-photo-wrapper">
          <svg
            className="hero-photo-ring"
            viewBox="0 0 320 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.circle
              cx="160"
              cy="160"
              r="155"
              stroke="var(--accent-1)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ strokeDasharray: '974', strokeDashoffset: 974, rotate: -90 }}
              animate={{ strokeDashoffset: 0, rotate: 270 }}
              transition={{ duration: 2, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
              style={{ originX: '50%', originY: '50%' }}
            />
          </svg>
          <motion.div
            className="hero-photo"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          >
            <img src="/meghna.jpg" alt="Meghna Swaminathan" />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
