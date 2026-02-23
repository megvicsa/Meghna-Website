import { motion } from 'framer-motion';
import '../styles/About.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function About() {
  return (
    <motion.section
      className="about page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <p className="section-label">About</p>
        <h2 className="section-title">A bit about me</h2>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="about-text"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <p>
            I'm a{' '}
            <span className="highlight">product-minded technologist</span> who
            enjoys working at the intersection of{' '}
            <span className="highlight">data, systems, AI, and real-world impact</span>.
          </p>
          <p>
            I studied Computer Science at Purdue and have worked across
            enterprise platforms, data integrations, and early-stage products 
            partnering closely with engineers, stakeholders, and end users to
            turn complex problems into practical solutions. Through roles
            spanning{' '}
            <span className="highlight">EDI platforms</span>,{' '}
            <span className="highlight">cloud-based data pipelines</span>, and{' '}
            <span className="highlight">product projects</span>, I've learned
            how technology actually behaves in production, and how important it
            is to design systems that are reliable, usable, and grounded in real
            user needs.
          </p>
          <p>
            What I enjoy most is connecting the dots: understanding a problem
            deeply, using data and experimentation to explore options, and
            helping shape product decisions that move teams forward. I'm
            particularly interested in how{' '}
            <span className="highlight">AI and machine learning</span> can be
            applied thoughtfully within products not just as features, but as
            tools to improve decision-making, automation, and user experience in
            meaningful ways.
          </p>
          <p>
            Outside of work, I enjoy building side projects, experimenting with{' '}
            <span className="highlight">AI-driven workflows</span> and product
            ideas, and staying curious about how emerging technologies can be
            used responsibly to create better, more human-centered products.
          </p>
        </motion.div>

        <motion.div
          className="about-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="about-avatar">
            <img src="/meghna.jpg" alt="Meghna Swaminathan" />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
