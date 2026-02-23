import { useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import '../styles/Hero.css';

function ParticleField() {
  const mesh = useRef();
  const count = 1000;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const t = Math.random();
      col[i * 3] = 0.96 + t * (0.94 - 0.96);
      col[i * 3 + 1] = 0.62 + t * (0.27 - 0.62);
      col[i * 3 + 2] = 0.04 + t * (0.27 - 0.04);
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.025;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.015) * 0.08;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingGeo() {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.06;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <mesh position={[3, 1.2, -1.5]}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color="#f59e0b" wireframe transparent opacity={0.15} />
      </mesh>
      <mesh position={[-3, -0.8, -2]}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color="#ef4444" wireframe transparent opacity={0.12} />
      </mesh>
      <mesh position={[0.5, -2, -1.5]}>
        <torusGeometry args={[0.45, 0.12, 8, 24]} />
        <meshStandardMaterial color="#f59e0b" wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

const textReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.15, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.6 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export default function Hero() {
  const navigate = useNavigate();

  return (
    <motion.section
      className="hero"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="hero-canvas">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={0.4} color="#f59e0b" />
          <pointLight position={[-5, -3, 3]} intensity={0.2} color="#ef4444" />
          <ParticleField />
          <FloatingGeo />
        </Canvas>
      </div>

      <div className="hero-content">
        <motion.p
          className="hero-greeting"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textReveal}
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          className="hero-name"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={textReveal}
        >
          Meghna Swaminathan
        </motion.h1>

        <motion.p
          className="hero-tagline"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={textReveal}
        >
          <span>Purdue CS grad</span> turning enterprise support insights into
          product strategy, bridging <span>engineering</span>,{' '}
          <span>customers</span>, and <span>product</span>.
        </motion.p>

        <motion.div
          className="hero-buttons"
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textReveal}
        >
          <button className="btn-primary" onClick={() => navigate('/projects')}>
            View My Work
          </button>
          <button className="btn-secondary" onClick={() => navigate('/contact')}>
            Get In Touch
          </button>
        </motion.div>

        <motion.div
          className="hero-socials"
          custom={4}
          initial="hidden"
          animate="visible"
          variants={textReveal}
        >
          <a
            href="https://linkedin.com/in/meghnaswaminathan0131"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <span className="social-dot" />
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span className="social-dot" />
          <a href="mailto:meghna.swaminathan0131@gmail.com">Email</a>
        </motion.div>
      </div>
    </motion.section>
  );
}
