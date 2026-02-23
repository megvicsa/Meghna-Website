import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Projects.css';

const projects = [
  {
    title: 'EDI Incident Reduction Initiative',
    description:
      'Identified recurring integration failures across enterprise EDI customers and partnered with engineering to scope, validate, and prioritize fixes.',
    detail:
      'Analyzed support ticket patterns across 8–12 enterprise accounts to surface the most frequent EDI transaction failures. Documented root causes, proposed fixes to engineering, and collaborated on validation, contributing to a 10–15% reduction in repeat incidents. Published 10–20 internal knowledge base articles to standardize troubleshooting and improve onboarding efficiency.',
    tags: [
      { label: 'Product Strategy', variant: 'strategy' },
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #1a1520, #1e1530)',
    emoji: '📊',
    caseStudy: {
      sections: [
        {
          heading: 'Overview',
          body: 'At Epicor, I worked on an enterprise EDI platform that supports critical business-to-business integrations for large customers. The platform handles high volumes of transactional data and must remain reliable, accurate, and stable across constantly changing customer environments.\n\nMy work focused on operational reliability, incident triage, and prioritization, bridging customer-facing issues with engineering teams to improve platform stability and reduce recurring failures.',
        },
        {
          heading: 'Problem',
          body: 'The EDI platform supported multiple enterprise customers, each with unique configurations, mappings, and downstream systems. As a result:\n\n• Similar integration failures would surface repeatedly across accounts\n• Customers experienced delays or disruptions due to data mismatches, mapping errors, or pipeline issues\n• Engineering teams needed clearer prioritization signals to balance urgent fixes with long-term stability\n\nWithout structured analysis, issues were often handled reactively rather than systematically.',
        },
        {
          heading: 'My Role',
          body: 'I worked as a Technical Application Associate (EDI Platform), operating in a product- and platform-adjacent role.\n\nMy responsibilities included:\n\n• Owning day-to-day support for 8–12 enterprise accounts\n• Triaging and resolving 15–25 EDI-related issues per week\n• Identifying recurring failure patterns across integrations\n• Partnering with engineering to scope, validate, and prioritize fixes\n• Documenting solutions to improve consistency and reduce repeat incidents',
        },
        {
          heading: 'Goals & Success Criteria',
          body: 'Because this was a mature enterprise platform, success was defined by reliability and efficiency, not new feature launches.\n\nKey goals included:\n\n• Reducing repeat incidents caused by known failure patterns\n• Improving clarity around issue prioritization and resolution paths\n• Increasing consistency across support handoffs and documentation\n\nSuccess was measured through:\n\n• Fewer recurring issues across supported accounts\n• Faster resolution times\n• Improved internal knowledge sharing and onboarding',
        },
        {
          heading: 'Analysis & Prioritization',
          body: 'Rather than treating each issue as isolated, I focused on pattern recognition:\n\n• Identifying common causes across multiple customer incidents\n• Distinguishing configuration issues from platform-level gaps\n• Flagging high-frequency, high-impact failures for engineering review\n\nWorking with engineering teams, I helped assess:\n\n• Scope and feasibility of fixes\n• Risk to existing integrations\n• Tradeoffs between short-term patches and more durable solutions\n\nThis approach helped shift conversations from reactive fixes to informed prioritization.',
        },
        {
          heading: 'Execution & Collaboration',
          body: 'My work involved close coordination across:\n\n• Customers, to understand impact and urgency\n• Engineering, to validate root causes and test fixes\n• Internal teams, to ensure consistent handling of known issues\n\nIn parallel, I:\n\n• Authored and updated 10–20 internal runbooks and knowledge base articles\n• Standardized resolution steps for common EDI failures\n• Supported testing and validation of fixes before release',
        },
        {
          heading: 'Outcomes',
          body: '• Contributed to a ~10–15% reduction in repeat EDI incidents across supported accounts\n• Improved consistency in issue resolution through shared documentation and standardized workflows\n• Helped engineering teams focus on high-impact fixes rather than isolated one-off issues\n• Supported reliable EDI operations for multiple enterprise customers in production',
        },
        {
          heading: 'Key Learnings',
          body: '• Platform reliability is as much a product problem as a technical one\n• Patterns matter more than individual incidents\n• Clear prioritization requires understanding both customer impact and system constraints\n• Documentation is a powerful scalability tool',
        },
        {
          heading: 'Why This Project Matters',
          body: 'This experience shaped how I think about platform product management:\n\n• Reliability and operational health are core product outcomes\n• Strong products require clear ownership at the intersection of users, systems, and engineering\n• Incremental improvements can have outsized impact at enterprise scale\n\nIt reinforced my interest in working on complex, data-driven platforms where thoughtful prioritization and collaboration directly affect customer trust and business outcomes.',
        },
      ],
    },
  },
  {
    title: 'Shoot2Drop — Blinkz LLC',
    description:
      'Building a location-based photo & video sharing app where users "drop" geotagged media for others to discover via secure alphanumeric codes.',
    detail:
      'A privacy-first platform featuring negative-film preview mode that prevents content visibility until proper code redemption. Implements time-based content expiration (24-hour drops for non-members, 1-week for members) with real-time TTL enforcement using Redis caching and AWS Lambda for sub-second latency, supporting 10K+ concurrent users. Built with a scalable microservices backend using JWT authentication, Stripe payment integration for membership tiers, and CloudFront CDN for global content delivery. Features include in-app chat, star ratings, follow mechanics, trust metrics, and freemium monetization with ad integration. Cross-platform mobile app built with React Native, Node.js microservices, MongoDB with geospatial indexing, and WebSocket connections for real-time updates.',
    tags: [
      { label: 'Product Strategy', variant: 'strategy' },
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #1a1218, #201518)',
    emoji: '📍',
    caseStudy: {
      sections: [
        {
          heading: 'Overview',
          body: 'Blinkz (Shoots2Drop) is an early-stage product focused on solving a real coordination and discovery problem by connecting users through a streamlined, tech-enabled experience. The goal was to move quickly from an idea to a functional MVP while balancing limited resources, technical feasibility, and unclear initial requirements.\n\nThis project gave me hands-on experience across product discovery, MVP definition, prioritization, frontend execution, and early go-to-market planning.',
        },
        {
          heading: 'Problem',
          body: 'At the start of the project, the problem space was broad and loosely defined. We had several potential directions the product could take, but no clear agreement on:\n\n• Which user segment to prioritize first\n• What functionality was truly essential for an MVP\n• How to balance speed-to-launch with product quality\n\nWithout clear prioritization, there was a risk of overbuilding and delaying validation.',
        },
        {
          heading: 'My Role',
          body: 'I worked as a Product Manager & Frontend Developer (project-based / volunteer), collaborating closely with business and engineering stakeholders.\n\nMy responsibilities included:\n\n• Helping define the MVP scope\n• Translating high-level business goals into clear product requirements\n• Prioritizing features and cutting scope when necessary\n• Designing and building core frontend workflows\n• Supporting early GTM thinking and success metrics',
        },
        {
          heading: 'Goals & Success Criteria',
          body: 'Since this was an early-stage product, success was not defined by revenue. Instead, we focused on:\n\n• Shipping a functional MVP quickly\n• Validating the core user workflow\n• Establishing early metrics to guide iteration\n\nKey success criteria included:\n\n• A clearly defined MVP with a small, focused feature set\n• A usable product flow that could support early feedback\n• A foundation for measuring adoption and engagement post-launch',
        },
        {
          heading: 'Discovery & Prioritization',
          body: 'We began by brainstorming 6–8 potential features based on initial ideas, comparable products, and perceived user needs. Through discussions with stakeholders and feasibility reviews with engineering, I helped narrow this list down to 3–4 core features that were essential to validating the product\'s value.\n\nThis prioritization required tradeoffs:\n\n• Cutting "nice-to-have" features to reduce complexity\n• Sequencing functionality to support learning rather than completeness\n• Focusing on one primary user flow instead of multiple use cases',
        },
        {
          heading: 'Execution',
          body: 'Alongside product responsibilities, I contributed directly to execution by:\n\n• Designing and developing core frontend components that supported the MVP workflow\n• Iterating quickly on UI and user flows as product decisions evolved\n• Ensuring that frontend implementation aligned closely with product requirements and constraints\n\nThis dual role allowed for faster iteration and tighter feedback loops between product decisions and implementation.',
        },
        {
          heading: 'Go-To-Market Thinking',
          body: 'While GTM was early and exploratory, I supported planning by:\n\n• Defining 2–3 target user segments for initial validation\n• Helping shape value propositions aligned with those users\n• Identifying early success metrics such as adoption, engagement, and qualitative feedback\n\nThese decisions helped frame how we would evaluate whether the MVP was solving the intended problem.',
        },
        {
          heading: 'Outcomes',
          body: '• Defined and shipped a focused MVP with a reduced, high-impact feature set\n• Established a clear product direction that balanced speed, feasibility, and learning\n• Created a foundation for ongoing iteration driven by user feedback and metrics\n\nWhile the product is still evolving, the project successfully moved from ambiguity to execution and provided a concrete base for future development.',
        },
        {
          heading: 'Key Learnings',
          body: '• Prioritization is the product cutting features was more impactful than adding them\n• Early metrics matter, even before scale\n• Close collaboration between product and engineering dramatically speeds up iteration\n• Building quickly is only valuable if you\'re learning from what you ship',
        },
        {
          heading: 'Why This Project Matters',
          body: 'This experience reflects how I like to work as a PM:\n\n• Start with ambiguity\n• Use data and constraints to make decisions\n• Collaborate closely across functions\n• Focus on outcomes, not just outputs\n\nIt also reinforced my interest in building data-informed, technically grounded products that solve real problems.',
        },
      ],
    },
  },
  {
    title: 'WREM Dashboard — William Blair',
    description:
      'Developed and deployed Azure data pipelines to integrate ServiceNow data into the Common Data Model at William Blair.',
    detail:
      'Built Azure data pipelines to integrate ServiceNow data into the Common Data Model. Overcame complex challenges including Python-based data transformation, Synapse pipeline creation, and managing automated deployments through Azure DevOps. Collaborated with cross-functional teams to ensure efficient data handling and migration, while implementing testing and monitoring strategies to maintain data integrity.',
    tags: [
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #101820, #121a20)',
    emoji: '🔗',
  },
  {
    title: 'ITSM Local Admin Access — William Blair',
    description:
      'Designed a custom ServiceNow form to streamline data collection and enhance user interaction for IT Service Management.',
    detail:
      'Designed and implemented a custom form to streamline data collection and user interaction. Developed custom JavaScript event listeners to automatically populate hidden features based on value changes, enhancing data integrity and user experience. Collaborated with IT Service Management and Security teams to meet all firm requirements and ensure a smooth deployment process.',
    tags: [
      { label: 'Technical', variant: 'technical' },
      { label: 'Product Strategy', variant: 'strategy' },
    ],
    bg: 'linear-gradient(135deg, #141a1e, #181e22)',
    emoji: '🔐',
  },
  {
    title: 'EV Charging Station Research',
    description:
      'Research assistant at Purdue\'s Institute of Sustainable Future, developing experimental protocols for public charging infrastructure.',
    detail:
      'Working under Dr. Torsten O. Reimer and Dr. Juan Pablo on a project studying public charging station infrastructure. Developed 50 maps with random cities, routes, and charging stations to simulate real-world scenarios. Utilized AI to create dependency maps, optimizing charging station placement for maximum efficiency across varied geographic conditions.',
    tags: [
      { label: 'Research', variant: 'research' },
      { label: 'Product Strategy', variant: 'strategy' },
    ],
    bg: 'linear-gradient(135deg, #0f1a18, #121d18)',
    emoji: '⚡',
  },
  {
    title: 'Shell Interpreter in C',
    description:
      'Building a shell interpreter with command parsing via Lex/Yacc, supporting pipes, I/O redirection, and background execution.',
    detail:
      'Developing a custom shell interpreter in C with advanced command parsing features using Lex/Yacc to support pipes, I/O redirection, and background execution. Implementing process management using fork(), execvp(), waitpid(), and signal handling to manage child processes. Gaining deep experience in UNIX systems programming and efficient resource management.',
    tags: [
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #18151a, #1d181f)',
    emoji: '🖥️',
  },
  {
    title: 'x86-64 Assembly Compiler',
    description:
      'Crafted a compiler for a C-like language targeting x86-64 assembly, with optimized code generation and dynamic memory management.',
    detail:
      'Built a full compiler for a C-like language demonstrating expertise in compiler architecture and syntax analysis. Optimized assembly code generation to enhance operational efficiency and output quality. Implemented dynamic memory management and optimized data structures, improving the compiler\'s memory efficiency and runtime performance.',
    tags: [
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #1a1515, #201818)',
    emoji: '🔧',
  },
  {
    title: 'Auto-Parts Management System',
    description:
      'Built a full-stack management system with Flask and MySQL, featuring a responsive web interface for real-time product data manipulation.',
    detail:
      'Developed a streamlined management system with robust database interactions for seamless operations. Created a responsive web interface with real-time data manipulation using modern HTML, CSS, and JavaScript. Built backend solutions with Flask and MySQL, enhancing product management and system reliability.',
    tags: [
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #1a1810, #1e1c14)',
    emoji: '🚗',
  },
  {
    title: 'myMalloc — Custom Memory Allocator',
    description:
      'Built a custom dynamic memory allocator in C inspired by DLMalloc, implementing malloc, free, and realloc with segregated free lists.',
    detail:
      'Developed a custom dynamic memory allocator implementing core memory management functions: malloc, free, and realloc. Utilized segregated free lists with circular doubly linked lists to improve allocation time complexity by categorizing free blocks by size. Implemented constant-time coalescing using boundary tags for quick identification and merging of adjacent free blocks, reducing fragmentation. Optimized metadata footprint by reusing block metadata for allocated blocks, minimizing overhead. Used sbrk() to dynamically request memory from the OS, managing multiple memory chunks and coalescing adjacent chunks into larger contiguous blocks. Enhanced realloc by extending blocks in place when possible, reducing unnecessary data copying. Debugged and tested using GDB and custom test cases covering edge cases like memory leaks and fragmentation.',
    tags: [
      { label: 'Technical', variant: 'technical' },
    ],
    bg: 'linear-gradient(135deg, #151218, #1a161e)',
    emoji: '🧠',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [caseStudy, setCaseStudy] = useState(null);

  return (
    <motion.section
      className="projects page"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="projects-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title">Things I've built</h2>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="project-card"
              custom={i}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              onClick={() => setSelected(project)}
            >
              <div className="project-thumbnail">
                <div
                  className="project-thumbnail-bg"
                  style={{ background: project.bg }}
                >
                  {project.emoji}
                </div>
                <div className="project-overlay">
                  <span>View Details →</span>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.label}
                      className={`project-tag ${tag.variant}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                  {project.caseStudy && (
                    <span
                      className="project-tag case-study-tag"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCaseStudy(project);
                      }}
                    >
                      Case Study →
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-modal-close"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
              <h2>{selected.title}</h2>
              <p>{selected.detail}</p>
              <div className="project-tags">
                {selected.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`project-tag ${tag.variant}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
              {selected.caseStudy && (
                <button
                  className="case-study-btn"
                  onClick={() => {
                    setCaseStudy(selected);
                    setSelected(null);
                  }}
                >
                  View Case Study →
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {caseStudy && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCaseStudy(null)}
          >
            <motion.div
              className="project-modal case-study-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="project-modal-close"
                onClick={() => setCaseStudy(null)}
              >
                ✕
              </button>
              <span className="case-study-label">Case Study</span>
              <h2>{caseStudy.title}</h2>
              <div className="case-study-sections">
                {caseStudy.caseStudy.sections.map((section, i) => (
                  <motion.div
                    key={section.heading}
                    className="case-study-section"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.35 }}
                  >
                    <h3>{section.heading}</h3>
                    {section.body.split('\n\n').map((paragraph, j) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
