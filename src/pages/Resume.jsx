import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Code2, Layout, Cpu, ExternalLink, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const resumeOptions = [
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    description: 'Complete resume highlighting full-stack development skills including React, Node.js, Express, MongoDB, and AI integration.',
    icon: <Code2 size={28} strokeWidth={1.5} />,
    color: 'from-blue-500/10 to-purple-500/10',
    borderColor: 'hover:border-blue-500/40',
    iconColor: 'text-blue-500',
    link: 'https://drive.google.com/file/d/1tWgb7vbN45vBpbjWOciwe_txc-svTwZQ/view?usp=drive_link',
  },
  {
    id: 'frontend',
    title: 'Frontend Developer',
    description: 'Focused resume showcasing frontend expertise in React.js, Next.js, TypeScript, Tailwind CSS, and responsive UI design.',
    icon: <Layout size={28} strokeWidth={1.5} />,
    color: 'from-emerald-500/10 to-teal-500/10',
    borderColor: 'hover:border-emerald-500/40',
    iconColor: 'text-emerald-500',
    link: 'https://drive.google.com/file/d/1BRwcFI-qYr9kaONm-ev4S9p2OfB_0M1B/view?usp=drive_link',
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    description: 'Comprehensive resume covering software engineering fundamentals, system design, data structures, and development practices.',
    icon: <Cpu size={28} strokeWidth={1.5} />,
    color: 'from-orange-500/10 to-rose-500/10',
    borderColor: 'hover:border-orange-500/40',
    iconColor: 'text-orange-500',
    link: 'https://drive.google.com/file/d/1DldBAlQrEONC4mv12ohaWkuFAx28lByo/view?usp=drive_link',
  },
];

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
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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

        <button
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface/70 hover:bg-surface text-muted hover:text-foreground transition-all duration-300 backdrop-blur shadow-sm hover:scale-105 active:scale-95"
        >
          {isDark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
        </button>
      </motion.header>

      {/* Main Content */}
      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 md:py-20 flex flex-col items-center"
      >
        {/* Title Section */}
        <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-border mb-6">
            <FileText size={28} strokeWidth={1.5} className="text-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Choose Your Resume
          </h2>
          <p className="text-muted text-lg max-w-lg mx-auto">
            Select the resume version that best fits the role you're exploring.
          </p>
        </motion.div>

        {/* Resume Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {resumeOptions.map((option) => (
            <motion.a
              key={option.id}
              variants={itemVariants}
              href={option.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col items-center text-center p-8 md:p-10 rounded-2xl border border-border bg-surface/50 backdrop-blur-sm ${option.borderColor} hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden`}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />
              
              <div className="relative z-10 flex flex-col items-center">
                {/* Icon */}
                <div className={`mb-5 ${option.iconColor} transition-colors duration-300`}>
                  {option.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-foreground mb-3 tracking-tight">
                  {option.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {option.description}
                </p>

                {/* CTA */}
                <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                  View Resume
                  <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Subtle note */}
        <motion.p 
          variants={itemVariants}
          className="mt-10 text-sm text-muted/60 text-center"
        >
          All resumes open as PDFs in Google Drive.
        </motion.p>
      </motion.main>

      {/* Spacer for dock */}
      <div className="dock-spacer" />
    </div>
  );
};

export default Resume;
