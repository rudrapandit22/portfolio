import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, Github, Instagram, Linkedin, Mail, Phone, Moon, Sun } from 'lucide-react';

const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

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

  return (
    <section className="relative w-full min-h-[100svh] px-6 md:px-16 py-6 md:py-8 overflow-hidden">
      <motion.div 
        className="absolute top-[12%] left-[-12%] w-[80vw] lg:w-[48vw] aspect-square bg-surface rounded-[40%] pointer-events-none"
        style={{ 
          y: y1,
          rotate: -15,
          boxShadow: 'inset -20px -20px 60px rgba(0,0,0,0.04), 30px 40px 80px rgba(0,0,0,0.05)'
        }}
      />
      <motion.div 
        className="absolute bottom-[8%] right-[-18%] w-[72vw] lg:w-[42vw] aspect-square bg-surface rounded-[45%] pointer-events-none"
        style={{ 
          y: y2,
          rotate: 20,
          boxShadow: 'inset -15px -15px 50px rgba(0,0,0,0.03), 20px 30px 60px rgba(0,0,0,0.04)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto min-h-[calc(100svh-3rem)] md:min-h-[calc(100svh-4rem)] flex flex-col">
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.87, 0, 0.13, 1] }}
          className="relative flex items-center justify-between gap-4"
        >
          <a href="/" className="font-bold tracking-tight text-sm sm:text-base text-foreground z-10">
            RP
          </a>
          <nav 
            aria-label="Primary navigation" 
            className="hidden md:flex items-center gap-7 text-sm font-medium text-muted absolute left-1/2 -translate-x-1/2 whitespace-nowrap z-10"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-foreground transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-4 z-10">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface/70 hover:bg-surface text-muted hover:text-foreground transition-all duration-300 backdrop-blur shadow-sm hover:scale-105 active:scale-95"
            >
              {isDark ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
            </button>
            <a href="mailto:work.wrudra@gmail.com" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors">
              <Mail size={16} strokeWidth={1.8} />
              <span className="hidden sm:inline">Available for work</span>
            </a>
          </div>
        </motion.header>

        <div className="flex-1 flex items-center justify-center py-16 md:py-20">
          <div className="max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/70 px-4 py-2 text-sm font-medium text-muted shadow-sm backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Software Engineer & Full Stack Developer
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.87, 0, 0.13, 1] }}
              className="text-[clamp(3.4rem,10vw,8.5rem)] font-bold tracking-tighter leading-[0.88] text-foreground"
          >
            RUDRA PANDIT
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
            className="mt-8 text-lg md:text-2xl text-muted max-w-3xl font-medium leading-relaxed mx-auto text-center"
          >
              I build full-stack web applications with AI integration, from responsive React UIs to scalable backend APIs.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.87, 0, 0.13, 1] }}
              className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm md:text-base text-muted/80 font-medium"
          >
              <a href="tel:+918851788584" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone size={18} strokeWidth={1.7} />
                <span className="tracking-wide">+91 8851788584</span>
              </a>
              <a href="mailto:work.wrudra@gmail.com" className="inline-flex items-center gap-2 hover:text-foreground transition-colors">
                <Mail size={18} strokeWidth={1.7} />
                <span>work.wrudra@gmail.com</span>
              </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.87, 0, 0.13, 1] }}
              className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
              <a href="#work" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-center font-medium text-background transition-transform duration-300 hover:scale-105">
                View Work
                <ArrowDown size={18} strokeWidth={1.8} />
              </a>
              <Link to="/resume" className="w-full sm:w-auto rounded-full border border-border bg-surface/70 px-8 py-4 text-center font-medium text-foreground transition-colors duration-300 hover:bg-surface">
              Resume
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.87, 0, 0.13, 1] }}
              className="mt-10 flex items-center justify-center gap-8 text-muted"
          >
            <a href="https://github.com/rudrapandit25" target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:-translate-y-1 transition-all duration-300" aria-label="GitHub">
              <Github size={24} strokeWidth={1.5} />
            </a>
            <a href="https://linkedin.com/in/rudrapandit-" target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:-translate-y-1 transition-all duration-300" aria-label="LinkedIn">
              <Linkedin size={24} strokeWidth={1.5} />
            </a>
            <a href="https://www.instagram.com/_rudrapandit_/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground hover:-translate-y-1 transition-all duration-300" aria-label="Instagram">
              <Instagram size={24} strokeWidth={1.5} />
            </a>
            <a href="mailto:work.wrudra@gmail.com" className="hover:text-foreground hover:-translate-y-1 transition-all duration-300" aria-label="Email">
              <Mail size={24} strokeWidth={1.5} />
            </a>
          </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.75, ease: [0.87, 0, 0.13, 1] }}
              className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6"
            >
              {[
                ['3+', 'Projects'],
                ['MERN', 'Stack'],
                ['2026', 'Latest work'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted">{label}</dt>
                  <dd className="mt-2 text-2xl font-bold tracking-tight text-foreground">{value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
