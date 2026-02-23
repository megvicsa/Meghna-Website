import { motion } from 'framer-motion';
import '../styles/Skills.css';

const skills = [
  {
    category: 'Languages',
    icon: '💻',
    variant: 'technical',
    items: [
      'Java', 'JavaScript', 'Python', 'C', 'C++',
      'SQL', 'x86-64', 'HTML', 'CSS', 'R',
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: '⚙️',
    variant: 'product',
    items: [
      'React.js', 'React Native', 'Node.js', 'Django',
      'PyTorch', 'Puppeteer.js', 'Flask',
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    variant: 'soft',
    items: [
      'Git', 'VS Code', 'Visual Studio', 'PyCharm', 'IntelliJ',
      'ServiceNow', 'Microsoft Azure', 'Azure Data Factory',
      'Power BI', 'MS Office', 'Linux',
    ],
  },
  {
    category: 'Product & Delivery',
    icon: '📐',
    variant: 'product',
    items: [
      'Requirements Gathering', 'User Stories', 'Stakeholder Management',
      'Prioritization', 'Roadmap Support', 'KPI & Metrics Tracking',
      'Product Lifecycle', 'Incident Triage', 'ETL Pipelines', 'EDI Integration',
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function Skills() {
  return (
    <motion.section
      className="skills page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="skills-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Skills</p>
          <h2 className="section-title">What I bring to the table</h2>
        </motion.div>

        <div className="skills-grid">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              className="skill-card"
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover={{ y: -4 }}
            >
              <div className={`skill-card-icon ${group.variant}`}>
                {group.icon}
              </div>
              <h3>{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
