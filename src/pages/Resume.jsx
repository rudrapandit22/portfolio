import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Mail, Phone, Github, Linkedin, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const Resume = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } 
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header Bar */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border px-6 md:px-16 py-4 flex items-center justify-between"
      >
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors group font-medium"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        <h1 className="hidden md:block text-lg font-semibold tracking-tight text-center text-foreground">
          Resume / Rudra Pandit
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface/70 hover:bg-surface text-muted hover:text-foreground transition-all duration-300 backdrop-blur shadow-sm hover:scale-105 active:scale-95"
          >
            {isDark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
          </button>
          <a 
            href="https://drive.google.com/file/d/1FNCP4uHuANjC7U1Q8dqGywQcQj1LbgOf/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-medium rounded-full hover:scale-105 transition-all duration-300 text-sm shadow-sm"
          >
            <ExternalLink size={16} />
            <span>View Resume PDF</span>
          </a>
        </div>
      </motion.header>

      {/* Main Resume Content */}
      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 md:py-12 flex flex-col gap-8"
      >
        {/* Name & Contact */}
        <motion.div variants={itemVariants} className="text-center border-b border-border pb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">RUDRA PANDIT</h1>
          <p className="text-muted text-lg mt-2 font-medium">Frontend Developer | Full-Stack Developer | AI Full Stack</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
            <a href="tel:+918851788584" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Phone size={14} /> +91-8851788584
            </a>
            <a href="mailto:work.wrudra@gmail.com" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Mail size={14} /> work.wrudra@gmail.com
            </a>
            <a href="https://linkedin.com/in/rudrapandit-" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href="https://github.com/rudrapandit25" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Github size={14} /> GitHub
            </a>
          </div>
        </motion.div>

        {/* Professional Summary */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl font-bold tracking-tight text-foreground mb-3 uppercase">Professional Summary</h2>
          <p className="text-muted leading-relaxed">
            Full-stack developer with hands-on experience building and shipping AI-integrated web applications using React.js, Node.js, Express.js, and MongoDB. Comfortable across the stack, from designing responsive, mobile-first UIs to building RESTful APIs and integrating JWT authentication. Experienced with Generative AI integration using the OpenAI API and Google Gemini AI, including Retrieval-Augmented Generation (RAG) and prompt engineering.
          </p>
        </motion.section>

        {/* Work Experience */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl font-bold tracking-tight text-foreground mb-4 uppercase">Work Experience</h2>
          <div className="border-l-2 border-border pl-6 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <h3 className="font-semibold text-foreground text-lg">Web Development Intern</h3>
              <span className="text-sm text-muted font-medium">Mar 2026 – May 2026</span>
            </div>
            <p className="text-muted font-medium">Axlero Innovative Solutions (Remote)</p>
            <ul className="mt-3 space-y-2 text-muted list-disc list-outside ml-4">
              <li>Built and enhanced multiple React.js UI components spanning the product's core feature areas, translating design and product requirements into functional, reusable frontend code.</li>
              <li>Collaborated closely with the product team to debug and resolve recurring issues in the React.js codebase, including state-handling bugs and rendering inconsistencies.</li>
              <li>Worked within a live team codebase using Git, authoring structured commits and pull requests and following code review best practices.</li>
            </ul>
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl font-bold tracking-tight text-foreground mb-4 uppercase">Projects</h2>
          <div className="space-y-6">
            <div className="bg-surface rounded-xl border border-border p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                <h3 className="font-semibold text-foreground text-lg">StreetStore – E-Commerce Web App</h3>
                <a href="https://streetstorefrontend.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground inline-flex items-center gap-1 transition-colors">
                  Live <ExternalLink size={12} />
                </a>
              </div>
              <p className="text-sm text-muted mb-2 font-medium">React.js, Node.js, Express.js, MongoDB, JWT Authentication</p>
              <ul className="space-y-1 text-muted text-sm list-disc list-outside ml-4">
                <li>Built a full-stack e-commerce application with product listings, category browsing, and a live-updating shopping cart.</li>
                <li>Implemented a complete checkout flow secured with JWT-based user authentication for persistent, protected sessions.</li>
                <li>Designed a responsive, mobile-first UI in React.js, managing cart and authentication state across the app.</li>
              </ul>
            </div>

            <div className="bg-surface rounded-xl border border-border p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                <h3 className="font-semibold text-foreground text-lg">AI Resume Builder</h3>
                <a href="https://aresumeibuilder.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm text-muted hover:text-foreground inline-flex items-center gap-1 transition-colors">
                  Live <ExternalLink size={12} />
                </a>
              </div>
              <p className="text-sm text-muted mb-2 font-medium">Next.js, TypeScript, MongoDB, Tailwind CSS, Google Gemini AI</p>
              <ul className="space-y-1 text-muted text-sm list-disc list-outside ml-4">
                <li>Built a full-stack resume builder with a guided 8-step wizard covering Personal Info, Education, Experience, Projects, Skills, Certifications, and Summary.</li>
                <li>Integrated Google Gemini AI to auto-generate professional summaries and project descriptions.</li>
                <li>Designed a fully responsive, glassmorphism-style UI with a live resume preview.</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Technical Skills */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl font-bold tracking-tight text-foreground mb-4 uppercase">Technical Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface rounded-xl border border-border p-4">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider mb-2">Frontend</h3>
              <p className="text-muted text-sm">React.js, Next.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS</p>
            </div>
            <div className="bg-surface rounded-xl border border-border p-4">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider mb-2">Backend</h3>
              <p className="text-muted text-sm">Node.js, Express.js, RESTful API Design, JWT Authentication</p>
            </div>
            <div className="bg-surface rounded-xl border border-border p-4">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider mb-2">AI & GenAI</h3>
              <p className="text-muted text-sm">OpenAI API (GPT), Google Gemini AI, RAG, Prompt Engineering</p>
            </div>
            <div className="bg-surface rounded-xl border border-border p-4">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider mb-2">Database & Tools</h3>
              <p className="text-muted text-sm">MongoDB, Mongoose, SQL, Git, GitHub, Postman, Vercel</p>
            </div>
          </div>
        </motion.section>

        {/* Education */}
        <motion.section variants={itemVariants}>
          <h2 className="text-xl font-bold tracking-tight text-foreground mb-4 uppercase">Education</h2>
          <div className="space-y-4">
            <div className="border-l-2 border-border pl-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="font-semibold text-foreground">B.Tech, Computer Science & Engineering</h3>
                <span className="text-sm text-muted font-medium">2023 – 2026</span>
              </div>
              <p className="text-muted text-sm mt-1">ABESIT, Ghaziabad (Dr. A.P.J. Abdul Kalam Technical University), CGPA: 6.8</p>
            </div>
          </div>
        </motion.section>

        {/* Certifications */}
        <motion.section variants={itemVariants} className="pb-8">
          <h2 className="text-xl font-bold tracking-tight text-foreground mb-4 uppercase">Certifications</h2>
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start gap-1">
              <span className="font-medium text-foreground">Technology Job Simulation</span>
              <span className="text-muted text-sm sm:ml-auto">Deloitte (via Forage)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start gap-1">
              <span className="font-medium text-foreground">Foundations of Coding Full-Stack</span>
              <span className="text-muted text-sm sm:ml-auto">Microsoft</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start gap-1">
              <span className="font-medium text-foreground">Full Stack Web Development</span>
              <span className="text-muted text-sm sm:ml-auto">GeeksforGeeks</span>
            </div>
          </div>
        </motion.section>
      </motion.main>
      {/* Spacer for dock */}
      <div className="dock-spacer" />
    </div>
  );
};

export default Resume;
