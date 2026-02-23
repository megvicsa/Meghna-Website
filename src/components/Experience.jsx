import { motion } from 'framer-motion';
import '../styles/Experience.css';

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
  {
    date: 'Jan 2022 — May 2025',
    title: 'B.S. Computer Science',
    company: 'Purdue University — West Lafayette, IN',
    description:
      'Coursework in algorithms, databases, systems programming, and software engineering. Developed strong foundations in data structures, object-oriented design, and collaborative development practices.',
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

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function Experience() {
  return (
    <motion.section
      className="experience page"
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
        <p className="section-label">Experience</p>
        <h2 className="section-title">Where I've been</h2>
      </motion.div>

      <div className="timeline">
        {experiences.map((exp, i) => (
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
    </motion.section>
  );
}
