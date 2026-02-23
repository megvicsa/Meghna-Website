import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Resume.css';
import '../styles/Experience.css';
import '../styles/Skills.css';

const tabs = ['Experience', 'Education', 'Skills'];

const experiences = [
  {
    date: 'Sep 2025 — Present',
    title: 'Technical Application Associate',
    company: 'Epicor Software Corporation — Cleveland, OH',
    description:
      'Own day-to-day EDI workflows for 8–12 enterprise customers. Resolve 15–25 tickets/week across transaction failures, SQL workflows, and ETL pipelines. Partner with engineering to scope and prioritize fixes, driving a 10–15% reduction in repeat incidents. Act as liaison between customers, engineering, and stakeholders for incident triage and delivery planning.',
  },
  {
    date: 'Jun 2025 — Present',
    title: 'Product Manager & Frontend Developer',
    company: 'Blinkz — Remote (Volunteer)',
    description:
      'Helped define MVP scope and translated business goals into a prioritized backlog, narrowing 6–8 candidate features to 3–4 core deliverables. Designed and developed frontend components enabling rapid iteration. Shaped early GTM strategy by defining target user segments, value propositions, and success metrics.',
  },
  {
    date: 'Jul 2025 — Oct 2025',
    title: 'Business Development Executive',
    company: 'Vedainfo Inc — Remote',
    description:
      'Conducted customer discovery across 20–35 software and SaaS opportunities weekly. Coordinated with engineering, product, and marketing to align requirements across 3–6 active opportunities. Created tailored demos and proposals, improving conversion by 10–15%.',
  },
  {
    date: 'Jun 2024 — Aug 2024',
    title: 'Application Development Intern',
    company: 'William Blair — Chicago, IL',
    description:
      'Delivered ServiceNow → CDM integrations by defining data mappings and building 3–5 Azure Data Factory pipelines. Built backend enhancements using Azure, SQL, and JavaScript, reducing manual rework by 10–20%. Automated deployments and stabilized cloud pipelines, cutting ETL failures by ~30%.',
  },
  {
    date: 'Jan 2024 — Apr 2024',
    title: 'Software Engineering Intern',
    company: 'Advance Auto Parts — Raleigh, NC',
    description:
      'Modernized legacy codebase by extracting business logic from AS400 and migrating systems to secure, maintainable Java services. Applied secure coding practices and contributed to reducing system redundancy. Contributed to cross-functional project planning, aligning tech goals with business outcomes.',
  },
  {
    date: 'Jun 2023 — Aug 2023',
    title: 'Software Engineering Intern',
    company: 'Signet Jewelers — Akron, OH',
    description:
      'Developed full-stack applications with React.js, enhancing security for user interactions and streamlining e-commerce operations. Integrated backend APIs with frontend components, maintaining RESTful service reliability. Liaised with third-party vendors and internal QA to diagnose and patch system vulnerabilities.',
  },
];

const education = [
  {
    date: 'Jan 2022 — May 2025',
    title: 'B.S. Computer Science',
    company: 'Purdue University — West Lafayette, IN',
    description:
      'Developed strong foundations in data structures, object-oriented design, and collaborative development practices.',
    coursework: [
      'Object-Oriented Programming',
      'Programming in C',
      'Information Systems',
      'Data Structures & Algorithms',
      'Computer Architecture',
      'Systems/Multi-threaded Programming',
      'Numerical Methods',
      'Analysis of Algorithms',
      'Introduction to AI',
      'Data Mining & Machine Learning',
      'High Performance Computing',
      'Web Application Development',
      'Cloud Computing',
    ],
  },
  {
    date: '2021',
    title: 'A Levels',
    company: 'Al Diyafah High School — Dubai, UAE',
    description: '',
    coursework: [
      'Mathematics (Statistics, Mechanics & Pure Math)',
      'Physics',
      'Chemistry',
    ],
  },
  {
    date: '2020',
    title: 'AS Levels',
    company: 'Al Diyafah High School — Dubai, UAE',
    description: '',
    coursework: [
      'Mathematics (Statistics & Pure Math)',
      'Chemistry',
      'Physics',
      'Information Technology',
    ],
  },
  {
    date: '2019',
    title: 'IGCSEs',
    company: 'Al Diyafah High School — Dubai, UAE',
    description: '',
    coursework: [
      'Environmental Studies',
      'Business Studies',
      'English as a First Language',
      'Physical Education',
      'Physics',
      'Mathematics',
      'Chemistry',
      'Information Technology',
    ],
  },
];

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

const slideIn = (fromLeft) => ({
  hidden: { opacity: 0, x: fromLeft ? -60 : 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
});

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

const sectionVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.25 } },
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

function TimelineSection({ items }) {
  return (
    <div className="timeline">
      {items.map((exp, i) => (
        <motion.div
          key={i}
          className="timeline-item"
          initial="hidden"
          animate="visible"
          variants={slideIn(i % 2 === 0)}
        >
          <div className="timeline-dot" />
          <div className="timeline-card">
            <span className="timeline-date">{exp.date}</span>
            <h3>{exp.title}</h3>
            <h4>{exp.company}</h4>
            <p>{exp.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function SkillsSection() {
  return (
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
  );
}

function EducationSection() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggle = (i, hasCoursework) => {
    if (!hasCoursework) return;
    setExpandedIndex(expandedIndex === i ? null : i);
  };

  return (
    <div className="timeline">
      {education.map((edu, i) => {
        const hasCoursework = edu.coursework && edu.coursework.length > 0;
        const isExpanded = expandedIndex === i;

        return (
          <motion.div
            key={i}
            className="timeline-item"
            initial="hidden"
            animate="visible"
            variants={slideIn(i % 2 === 0)}
          >
            <div className="timeline-dot" />
            <div
              className={`timeline-card${hasCoursework ? ' clickable' : ''}`}
              onClick={() => toggle(i, hasCoursework)}
            >
              <span className="timeline-date">{edu.date}</span>
              <h3>{edu.title}</h3>
              <h4>{edu.company}</h4>
              {edu.description && <p>{edu.description}</p>}
              {hasCoursework && (
                <span className="coursework-hint">
                  {isExpanded ? 'Hide' : 'View'} Coursework
                  <span className={`chevron${isExpanded ? ' open' : ''}`} />
                </span>
              )}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    className="coursework-dropdown"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="coursework-grid">
                      {edu.coursework.map((course, j) => (
                        <motion.span
                          key={course}
                          className="coursework-tag"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: j * 0.03, duration: 0.25 }}
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function Resume() {
  const [activeTab, setActiveTab] = useState('Experience');

  return (
    <motion.section
      className="resume page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">Resume</p>
        <h2 className="section-title">My background at a glance</h2>
      </motion.div>

      <div className="resume-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`resume-tab${activeTab === tab ? ' active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                className="resume-tab-underline"
                layoutId="tab-underline"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="resume-content"
          variants={sectionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {activeTab === 'Experience' && <TimelineSection items={experiences} />}
          {activeTab === 'Education' && <EducationSection />}
          {activeTab === 'Skills' && <SkillsSection />}
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
