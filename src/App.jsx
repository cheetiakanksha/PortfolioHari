import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Code2, Database, Cloud, ArrowRight, ChevronDown, Award, Play, Pause, Sun, Moon, Sparkles, ExternalLink, Terminal, Cpu } from 'lucide-react';

/**
 * DATA SOURCE - Hari Chandra Prasad Rao
 */
const RESUME_DATA = {
  name: "Hari Chandra Prasad Rao",
  role: "Full Stack Engineer",
  tagline: "Architecting Resilient Systems & Intelligent Interfaces",
  contact: {
    email: "cheetiharichandra2@gmail.com",
    phone: "+91 7893939936",
    linkedin: "https://www.linkedin.com/in/harichandraprasad/",
    github: "https://github.com/Harichandra1",
    leetcode: "https://leetcode.com/u/Hari5423/"
  },
  skills: [
    "Java", "Spring Boot", "Microservices", "Kafka", "React.js", 
    "AWS", "Docker", "PostgreSQL", "Redis", "System Design", 
    "Tailwind CSS", "Next.js", "CI/CD", "Hibernate"
  ],
  experience: [
    {
      company: "BRC WEB",
      role: "Software Development Intern",
      period: "Feb 2025 - June 2025",
      description: "Built an AI-powered Pet Breed Recognition system. Integrated TensorFlow/Keras models with a Flask backend and React frontend. Enhanced UX with real-time predictions and low-confidence handling."
    },
    {
      company: "Manipal Institute of Technology",
      role: "B.Tech CSE",
      period: "2021 - 2025",
      description: "Specialized in Computer Science & Engineering. Core coursework in Algorithms, DBMS, and Operating Systems."
    }
  ],
  projects: [
    {
      title: "E-Wallet Microservices",
      category: "Fintech Architecture",
      tech: ["Spring Boot", "Kafka", "MySQL", "Docker"],
      description: "A digital wallet ecosystem designed for high throughput. Features asynchronous transaction processing via Kafka, reducing downtime by 30%. Implements secure RBAC with Spring Security.",
      link: "#",
      githubLink: "https://github.com/Harichandra1/E-WALLET-MICROSERVICES_JBDL",
      color: "from-blue-600 to-cyan-500",
      accent: "text-blue-500"
    },
    {
      title: "Prompt Tunes",
      category: "AI & NLP",
      tech: ["Node.js", "React", "Natural.js", "Spotify API"],
      description: "Retro-themed music discovery engine. Uses Natural Language Processing (tokenization, stemming) to map user sentiments to Spotify tracks. Features a dynamic, mood-adaptive UI.",
      link: "#",
      githubLink: "https://github.com/Harichandra1/PromptTunes",
      color: "from-purple-600 to-pink-500",
      accent: "text-purple-500"
    },
    {
      title: "Weather Dashboard",
      category: "Data Visualization",
      tech: ["React", "Spring Boot", "Glassmorphism", "WeatherAPI"],
      description: "Real-time environmental monitoring dashboard. Features 3D visual effects, AI-driven insights, and a robust error-handling layer for API rate limits.",
      link: "#",
      githubLink: "https://github.com/Harichandra1/weather-springboot",
      color: "from-emerald-600 to-teal-500",
      accent: "text-emerald-500"
    }
  ],
  certs: [
    "AWS Certified Cloud Practitioner",
    "Google Cybersecurity Professional",
    "Foundations of Software Testing (Leeds)"
  ]
};

/**
 * GLOBAL STYLES
 */
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');
    
    :root {
      --font-display: 'Syne', sans-serif;
      --font-body: 'Space Grotesk', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
    }

    body {
      font-family: var(--font-body);
      scroll-behavior: smooth;
    }
    
    h1, h2, h3, h4, .font-display { font-family: var(--font-display); }
    code, .font-mono { font-family: var(--font-mono) !important; }

    .pixelated {
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
      background: #0ea5e9;
      border-radius: 10px;
    }

    .theme-transition {
      transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), 
                  color 0.5s cubic-bezier(0.4, 0, 0.2, 1),
                  border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
  `}</style>
);

const CustomCursor = ({ isDark }) => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('a')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className={`fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[60] hidden md:block ${isDark ? 'bg-cyan-400 mix-blend-difference' : 'bg-cyan-600'}`}
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 3 : 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      />
      <motion.div
        className={`fixed top-0 left-0 w-10 h-10 rounded-full border pointer-events-none z-[59] hidden md:block ${isDark ? 'border-white/30' : 'border-black/20'}`}
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 1.5 : 1, opacity: hovered ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 25, delay: 0.02 }}
      />
    </>
  );
};

const BackgroundGrid = ({ isDark }) => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none transition-colors duration-700">
    <div className={`absolute inset-0 ${isDark ? 'bg-[#050505]' : 'bg-slate-50'}`} />
    <div className={`absolute inset-0 ${isDark 
      ? 'bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)]' 
      : 'bg-[linear-gradient(to_right,#00000012_1px,transparent_1px),linear-gradient(to_bottom,#00000012_1px,transparent_1px)]'
    } bg-[size:32px_32px]`} />
    <motion.div 
      animate={{ 
        scale: [1, 1.1, 1],
        opacity: isDark ? [0.05, 0.1, 0.05] : [0.1, 0.2, 0.1]
      }}
      transition={{ duration: 10, repeat: Infinity }}
      className={`absolute left-[-10%] top-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500 blur-[120px]`} 
    />
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: isDark ? [0.05, 0.08, 0.05] : [0.08, 0.15, 0.08]
      }}
      transition={{ duration: 8, repeat: Infinity, delay: 2 }}
      className={`absolute right-[-5%] bottom-[-5%] -z-10 h-[400px] w-[400px] rounded-full bg-purple-500 blur-[120px]`} 
    />
  </div>
);

const DigitalAvatar = ({ isDark }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const scale = 12;
    const cols = 24, rows = 24;
    canvas.width = cols * scale; canvas.height = rows * scale;
    
    // Palette adjustments for light/dark
    const P = {
      _: 'transparent', 
      H: isDark ? '#1a1a1a' : '#2d2d2d', // Hair
      S: isDark ? '#d2a679' : '#e0bb95', // Skin
      T: isDark ? '#8d5524' : '#a67c52', // Midtone
      E: isDark ? '#000000' : '#111111', // Eyes
      B: isDark ? '#5e3a22' : '#4a2e1b', // Beard/Details
      L: isDark ? '#60a5fa' : '#3b82f6', // Shirt light
      D: isDark ? '#1d4ed8' : '#1e3a8a', // Shirt dark
    };

    const pixelMap = [
      "________________________",
      "_________HHHHHH_________",
      "______HHHHHHHHHHHH______",
      "_____HHHHHHHHHHHHHH_____",
      "____HHHHHHHHHHHHHHHH____",
      "___HHHHHSSSTTSSHHHHH____",
      "___HHHSSSTTTTTTSSHHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHTSESTTTTTTSETHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHSSSSTTTTSSSSHHH____",
      "____HHTTBBBBBBTTHHH_____",
      "____HHTBBBBBBBBTTHH_____",
      "_____HTBBBBBBBBTTH______",
      "_____HTBBBBBBBBTHH______",
      "______TTTBBBBTTTT_______",
      "______TTTTTTTTTT________",
      "____DDLDDLDDLDDLDDLD____",
      "___DDLDDLDDLDDLDDLDDL___",
      "__DDLDDLDDLDDLDDLDDLDD__",
      "__DDLDDLDDLDDLDDLDDLDD__",
      "__DDLDDLDDLDDLDDLDDLDD__",
    ];

    ctx.clearRect(0,0, canvas.width, canvas.height);
    pixelMap.forEach((row, y) => {
      for (let x = 0; x < cols; x++) {
        const color = P[row[x] || '_'];
        if (color !== 'transparent') {
          ctx.fillStyle = color;
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    });
  }, [isDark]);

  return (
    <div className={`w-full h-full flex items-center justify-center transition-colors duration-500 ${isDark ? 'bg-cyan-900/10' : 'bg-cyan-50/50'}`}>
      <canvas ref={canvasRef} className="w-full h-full object-contain pixelated" style={{ imageRendering: 'pixelated' }} />
    </div>
  );
};

const Navbar = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center transition-all duration-500 ${
      scrolled 
        ? (isDark ? 'bg-black/80 backdrop-blur-lg py-3 border-b border-white/5' : 'bg-white/80 backdrop-blur-lg py-3 border-b border-black/5 shadow-sm') 
        : 'bg-transparent'
    }`}>
      <div className={`text-xl font-bold tracking-tighter font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
        HARI<span className="text-cyan-500">.DEV</span>
      </div>
      <div className="flex items-center gap-6">
        <div className={`hidden md:flex gap-8 text-[10px] font-bold tracking-widest uppercase font-mono ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
          <a href="#projects" className="hover:text-cyan-500 transition-colors">Work</a>
          <a href="#about" className="hover:text-cyan-500 transition-colors">Trajectory</a>
          <a href="#contact" className="hover:text-cyan-500 transition-colors">Connect</a>
        </div>
        
        <button 
          onClick={toggleTheme}
          className={`p-2.5 rounded-xl border transition-all duration-500 ${
            isDark 
              ? 'border-white/10 bg-white/5 hover:bg-white/10 text-yellow-400' 
              : 'border-black/10 bg-black/5 hover:bg-black/10 text-indigo-600'
          }`}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div key="sun" initial={{ scale: 0.5, rotate: -45, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.5, rotate: 45, opacity: 0 }}>
                <Sun className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div key="moon" initial={{ scale: 0.5, rotate: -45, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.5, rotate: 45, opacity: 0 }}>
                <Moon className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </nav>
  );
};

const Hero = ({ isDark }) => (
  <section className="relative min-h-screen flex flex-col justify-center items-center px-6 z-10 pt-20 overflow-hidden">
    <div className="max-w-7xl w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative order-2 lg:order-1">
        <div className="flex items-center gap-3 mb-6">
           <span className="w-12 h-[2px] bg-cyan-500"></span>
           <h2 className="text-cyan-500 font-mono tracking-widest text-xs uppercase font-bold flex items-center gap-2">
             <Terminal className="w-3 h-3" /> System Architect / v2.5.0
           </h2>
        </div>
        <h1 className={`text-6xl md:text-8xl xl:text-9xl font-bold tracking-tighter leading-[0.85] font-display mb-10 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          BUILDING<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600">ROBUST</span><br />
          LOGIC.
        </h1>
        <p className={`max-w-xl text-lg md:text-xl leading-relaxed font-light mb-12 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
          Crafting high-performance <span className={`font-bold ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>Spring Boot</span> ecosystems 
          with responsive, interactive <span className={`font-bold ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>React</span> frontends.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#projects" className="group px-10 py-4 bg-cyan-600 text-white font-bold rounded-2xl hover:bg-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all font-display flex items-center gap-3">
            View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href={RESUME_DATA.contact.github} target="_blank" rel="noreferrer" className={`px-10 py-4 border rounded-2xl transition-all flex items-center gap-3 font-mono text-xs font-bold ${isDark ? 'border-white/10 text-white hover:bg-white/5' : 'border-black/10 text-slate-900 hover:bg-black/5'}`}>
            <Github className="w-4 h-4" /> REPOSITORY_ROOT
          </a>
        </div>
      </motion.div>

      <div className="relative order-1 lg:order-2 flex justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className={`relative w-64 h-64 md:w-[400px] md:h-[400px] rounded-[3rem] overflow-hidden border-[12px] transition-all duration-500 z-10 ${isDark ? 'border-white/5 shadow-2xl shadow-cyan-500/10' : 'border-black/5 shadow-2xl'}`}>
            <DigitalAvatar isDark={isDark} />
          </div>
          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute -top-6 -right-6 p-4 rounded-2xl backdrop-blur-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/80 border-black/5 shadow-lg'} z-20`}
          >
            <Cpu className="w-6 h-6 text-cyan-500" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className={`absolute -bottom-8 -left-8 p-4 rounded-2xl backdrop-blur-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/80 border-black/5 shadow-lg'} z-20`}
          >
            <Database className="w-6 h-6 text-purple-500" />
          </motion.div>
        </motion.div>
      </div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className={`text-[10px] uppercase tracking-[0.3em] font-mono ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Initiate_Scroll</span>
      <div className={`w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent relative`}>
        <motion.div 
          animate={{ y: [0, 24, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-0 left-[-2px] w-1 h-1 bg-cyan-500 rounded-full"
        />
      </div>
    </motion.div>
  </section>
);

const ProjectCard = ({ project, index, isDark }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }} 
    whileInView={{ opacity: 1, y: 0 }} 
    viewport={{ once: true, margin: "-100px" }}
    className="group mb-32 last:mb-0"
  >
    <div className={`relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 ${
      isDark ? 'bg-white/[0.02] border-white/10 hover:border-cyan-500/40' : 'bg-white border-slate-200 hover:border-cyan-500/40 shadow-xl'
    }`}>
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-0">
        <div className="p-8 md:p-14 xl:p-20">
          <div className="flex items-center gap-4 mb-6">
            <span className={`text-[10px] px-3 py-1 rounded-full font-mono font-bold tracking-tighter ${isDark ? 'bg-white/5 text-cyan-400' : 'bg-cyan-50 text-cyan-600'}`}>
              0{index + 1}
            </span>
            <span className={`font-mono text-xs font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
              {project.category}
            </span>
          </div>
          
          <h3 className={`text-4xl md:text-5xl font-bold mb-6 font-display group-hover:text-cyan-500 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {project.title}
          </h3>
          
          <p className={`text-lg mb-10 leading-relaxed font-light ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-12">
            {project.tech.map(t => (
              <span key={t} className={`text-[11px] px-4 py-1.5 rounded-xl font-mono font-bold border transition-colors ${
                isDark ? 'border-white/5 bg-white/5 text-gray-300' : 'border-slate-100 bg-slate-50 text-slate-600'
              }`}>
                {t}
              </span>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-8">
            <a href={project.githubLink} target="_blank" rel="noreferrer" className={`flex items-center gap-2.5 font-mono text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'} hover:text-cyan-500 transition-all`}>
              <Github className="w-5 h-5" /> [SOURCE_CODE]
            </a>
            <a href={project.link} className={`flex items-center gap-2.5 font-mono text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'} hover:text-cyan-500 transition-all group/link`}>
              DEPLOYED_PREVIEW <ExternalLink className="w-4 h-4 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>
        
        <div className={`relative min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
          {/* Abstract Pattern */}
          <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/graphy-dark.png')]" />
          
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }} 
            className="relative z-10 drop-shadow-2xl"
          >
             {index === 0 && <Database className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
             {index === 1 && <Sparkles className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
             {index === 2 && <Cloud className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
          </motion.div>

          {/* Floating Accents */}
          <div className="absolute top-10 right-10 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-black/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  </motion.div>
);

const App = () => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    // Sync with HTML class for tailwind dark mode support
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className={`theme-transition min-h-screen ${isDark ? 'bg-[#050505] text-white' : 'bg-slate-50 text-slate-900'}`}>
      <FontStyles />
      <CustomCursor isDark={isDark} />
      <BackgroundGrid isDark={isDark} />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main Content */}
      <main>
        <Hero isDark={isDark} />

        {/* Dynamic Skills Slider */}
        <div className={`py-16 border-y transition-colors duration-500 overflow-hidden ${isDark ? 'bg-white/[0.02] border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="flex whitespace-nowrap">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }} 
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }} 
              className="flex items-center"
            >
              {[...RESUME_DATA.skills, ...RESUME_DATA.skills].map((s, i) => (
                <div key={i} className="flex items-center mx-8 md:mx-16">
                  <span className={`text-4xl md:text-7xl font-black uppercase tracking-tighter opacity-15 font-display transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {s}
                  </span>
                  <div className="w-3 h-3 rounded-full bg-cyan-500/30 ml-8 md:ml-16" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 relative z-10 max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-sm font-mono text-cyan-500 mb-4 font-bold tracking-[0.4em] uppercase">Selection_v1.0</h2>
            <h3 className="text-5xl md:text-7xl font-bold font-display tracking-tight">Case Studies</h3>
          </div>
          <div className="space-y-12">
            {RESUME_DATA.projects.map((p, i) => <ProjectCard key={i} project={p} index={i} isDark={isDark} />)}
          </div>
        </section>

        {/* Experience / Trajectory */}
        <section id="about" className={`py-32 px-6 relative z-10 transition-colors duration-500 ${isDark ? 'bg-black/40' : 'bg-slate-100/50'}`}>
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
              <div>
                <h2 className="text-sm font-mono text-cyan-500 mb-4 font-bold tracking-[0.4em] uppercase">Timeline</h2>
                <h3 className="text-5xl md:text-6xl font-bold font-display tracking-tight">Professional Path</h3>
              </div>
              <p className={`max-w-sm text-sm font-mono leading-relaxed ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                // Sequential log of professional evolution and academic milestones.
              </p>
            </div>

            <div className={`relative border-l-2 ml-4 md:ml-12 pl-10 md:pl-20 space-y-24 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              {RESUME_DATA.experience.map((exp, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  key={i} 
                  className="relative group"
                >
                  <div className={`absolute -left-[51px] md: -left-[61px] top-0 w-5 h-5 rounded-full border-4 border-cyan-500 transition-all duration-300 group-hover:scale-150 ${isDark ? 'bg-[#050505]' : 'bg-slate-50'}`} />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                    <span className="font-mono text-xs font-bold text-cyan-500 uppercase tracking-widest">{exp.period}</span>
                    <span className={`text-[10px] font-mono px-3 py-1 rounded-lg border ${isDark ? 'border-white/10 text-gray-500' : 'border-black/5 text-slate-400'}`}>STATUS: COMPLETED</span>
                  </div>

                  <h4 className={`text-3xl md:text-4xl font-bold mb-2 font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>{exp.role}</h4>
                  <p className={`font-bold text-xl mb-6 flex items-center gap-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    <span className="w-6 h-px bg-current opacity-30"></span> {exp.company}
                  </p>
                  <p className={`leading-relaxed max-w-2xl text-lg font-light ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer id="contact" className={`py-40 px-6 relative z-10 transition-colors duration-500 ${isDark ? 'bg-[#050505]' : 'bg-white'}`}>
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="mb-24"
            >
              <h2 className="text-sm font-mono text-cyan-500 mb-8 font-bold tracking-[0.5em] uppercase">Available for Hire</h2>
              <a href={`mailto:${RESUME_DATA.contact.email}`} className={`group relative inline-block text-5xl md:text-8xl font-bold font-display tracking-tighter transition-all hover:text-cyan-500 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Say Hello.
                <span className="absolute -bottom-4 left-0 w-0 h-2 bg-cyan-500 transition-all group-hover:w-full"></span>
              </a>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-12 items-start pt-24 border-t border-white/5">
              <div className="text-left">
                <p className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Socials</p>
                <div className="flex gap-6">
                  <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors"><Linkedin className="w-6 h-6" /></a>
                  <a href={RESUME_DATA.contact.github} target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors"><Github className="w-6 h-6" /></a>
                  <a href={RESUME_DATA.contact.leetcode} target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors"><Code2 className="w-6 h-6" /></a>
                </div>
              </div>

              <div className="text-left">
                <p className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Credentials</p>
                <div className="flex flex-wrap gap-2">
                  {RESUME_DATA.certs.map(c => (
                    <div key={c} className={`px-3 py-1.5 rounded-lg border text-[9px] font-mono flex items-center gap-2 ${isDark ? 'bg-white/5 border-white/10 text-gray-400' : 'bg-slate-50 border-slate-200 shadow-sm text-slate-500'}`}>
                      <Award className="w-3 h-3 text-yellow-500" /> {c}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-left md:text-right">
                <p className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Local_Time</p>
                <p className="font-mono text-xl font-bold">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} IST</p>
                <p className={`text-[10px] font-mono mt-4 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>
                  &copy; {new Date().getFullYear()} Hari Rao. Build_01.29.26
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;