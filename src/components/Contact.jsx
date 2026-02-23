import { motion } from 'framer-motion';
import '../styles/Contact.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <motion.section
      className="contact page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <p className="section-label">Contact</p>
        <h2 className="section-title">Let's connect</h2>
      </motion.div>

      <motion.form
        className="contact-form"
        onSubmit={handleSubmit}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" placeholder="What's on your mind?" />
        </div>
        <motion.button
          className="form-submit"
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Send Message
        </motion.button>
      </motion.form>

      <motion.div
        className="contact-socials"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <a
          href="https://linkedin.com/in/meghnaswaminathan0131"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="mailto:meghna.swaminathan0131@gmail.com">
          meghna.swaminathan0131@gmail.com
        </a>
      </motion.div>
    </motion.section>
  );
}
