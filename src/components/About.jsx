import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const About = () => {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <section id="about" className="w-full py-40 px-6 md:px-16 overflow-hidden relative">
      <div className="max-w-4xl mx-auto text-center relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-surface-hover rounded-full blur-3xl -z-10"
        />
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
          className="text-2xl md:text-4xl leading-relaxed md:leading-relaxed font-medium text-muted"
        >
          I am a developer who thrives at the intersection of <span className="text-foreground">frontend craft</span> and <span className="text-foreground">AI integration</span>. From building responsive React interfaces to designing RESTful APIs and integrating generative AI, I focus on creating experiences that are <span className="text-foreground">functional, polished, and intelligent</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.87, 0, 0.13, 1] }}
          className="mt-16"
        >
          <button 
            onClick={() => setIsLetterOpen(true)}
            className="px-8 py-4 bg-foreground text-background font-medium rounded-full hover:scale-105 transition-transform duration-300"
          >
            Read My Letter
          </button>
        </motion.div>
      </div>

      {/* Letter Modal */}
      <AnimatePresence>
        {isLetterOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/40 backdrop-blur-md"
            onClick={() => setIsLetterOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-title"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-surface rounded-2xl shadow-2xl p-8 md:p-16 text-left hide-scrollbar border border-border"
              onClick={e => e.stopPropagation()}
            >
              <button 
                className="absolute top-6 right-6 p-2 text-muted hover:text-foreground transition-colors"
                onClick={() => setIsLetterOpen(false)}
                aria-label="Close letter"
              >
                <X size={24} />
              </button>
              
              <div className="prose prose-lg max-w-none">
                <h3 id="letter-title" className="text-3xl font-bold tracking-tight mb-8 text-foreground">On Building Things That Matter.</h3>
                <p className="text-muted leading-relaxed mb-6">
                  I didn't start coding to land a job. I started because I wanted to build things, real, working things that people could use. That curiosity led me from writing my first HTML page to building full-stack applications with AI baked in.
                </p>
                <p className="text-muted leading-relaxed mb-6">
                  What excites me most is the space where engineering meets experience. A beautifully designed interface means nothing if it's slow, broken, or confusing. A powerful backend means nothing if no one wants to use the product. I try to bridge that gap, writing code that's both technically sound and genuinely enjoyable to interact with.
                </p>
                <p className="text-muted leading-relaxed mb-6">
                  Right now, I'm particularly drawn to the intersection of web development and AI. Whether it's integrating Google Gemini to auto-generate resume content or building RAG-powered workflows, I believe AI should feel invisible, just making the product smarter without adding complexity for the user.
                </p>
                <p className="text-muted leading-relaxed mb-6">
                  I'm always learning, always shipping, and always looking for the next challenge. If you're building something interesting, I'd love to talk.
                </p>
                <p className="text-foreground font-medium mt-12">
                  Rudra Pandit
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
