import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Facebook, Mail, ExternalLink, Code2, Cpu, Globe, User, GraduationCap, Laptop, Terminal, Sparkles } from 'lucide-react';
import './App.css';

const PROJECTS = [
  {
    title: "Exchange Project",
    description: "A real-time currency exchange tracker with interactive charts and automated rate updates.",
    tech: ["Node.js", "JavaScript", "CSS"],
    github: "https://github.com/sngn187/exchang-project"
  },
  {
    title: "Instagram Downloader",
    description: "High-performance utility for batch downloading Instagram media via custom API integrations.",
    tech: ["JavaScript", "Node.js", "API"],
    github: "https://github.com/sngn187/instagram-downloader"
  },
  {
    title: "RentleTeam",
    description: "Collaborative platform for team coordination and resource management in the rental sector.",
    tech: ["Kotlin", "Node.js", "MongoDB"],
    github: "https://github.com/sngn187/RentleTeam"
  },
  {
    title: "Math Website",
    description: "Interactive educational suite featuring dynamic formula rendering and problem-solving modules.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/sngn187/Math-website"
  }
];

const SKILLS = [
  { name: "JavaScript", icon: <Code2 size={20} /> },
  { name: "Node.js", icon: <Terminal size={20} /> },
  { name: "React", icon: <Laptop size={20} /> },
  { name: "C++", icon: <Cpu size={20} /> },
  { name: "Kotlin", icon: <Globe size={20} /> },
  { name: "CSS/SCSS", icon: <Sparkles size={20} /> },
  { name: "Git", icon: <Github size={20} /> }
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'projects', 'skills', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Dynamic Background Elements */}
      <div className="noise-bg"></div>
      <div className="bg-glow glow-1"></div>
      <div className="bg-glow glow-2"></div>
      <div className="bg-glow glow-3"></div>

      <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-content">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="nav-logo"
          >
            SOMNANG<span>.</span>
          </motion.div>
          <ul className="nav-links">
            {['hero', 'about', 'projects', 'skills', 'contact'].map((section) => (
              <li key={section}>
                <a 
                  href={`#${section}`} 
                  className={activeSection === section ? 'active' : ''}
                >
                  <span className="nav-dot"></span>
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="container">
        {/* Hero Section */}
        <section id="hero" className="section hero-section">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="hero-content"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="badge-container"
            >
              <span className="badge">
                <span className="pulse"></span>
                Web Developer
              </span>
            </motion.div>
            
            <h1 className="hero-title">
              Building the <span className="gradient-text">Future</span> <br />
              with Clean Code<span>.</span>
            </h1>
            
            <p className="hero-subtitle">
              I'm <strong>Em SomNang</strong>, a technology enthusiast and developer student 
              at the National University of Battambang. I transform complex ideas into elegant digital solutions.
            </p>
            
            <div className="hero-actions">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects" 
                className="btn btn-primary"
              >
                View Projects <ExternalLink size={18} />
              </motion.a>
              <div className="social-row">
                <motion.a whileHover={{ y: -5 }} href="https://github.com/sngn187" target="_blank" rel="noreferrer" className="social-icon"><Github /></motion.a>
                <motion.a whileHover={{ y: -5 }} href="https://www.facebook.com/somnang121334/" target="_blank" rel="noreferrer" className="social-icon"><Facebook /></motion.a>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="scroll-indicator"
          >
            <div className="mouse">
              <div className="wheel"></div>
            </div>
            <span>Scroll to explore</span>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <div className="section-header">
            <h2 className="section-title">Background</h2>
            <div className="title-line"></div>
          </div>
          <div className="about-grid">
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -50 }}
              viewport={{ once: true }}
              className="glass-card about-card"
            >
              <div className="card-icon-bg">
                <User className="icon-accent" size={32} />
              </div>
              <h3>Philosophy</h3>
              <p>I believe in minimalism and purposeful design. Every line of code should serve a function, and every interface should feel intuitive and alive.</p>
            </motion.div>
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 50 }}
              viewport={{ once: true }}
              className="glass-card about-card"
            >
              <div className="card-icon-bg">
                <GraduationCap className="icon-accent" size={32} />
              </div>
              <h3>Journey</h3>
              <p>Based in Battambang, my academic path at NUBB has provided me with a strong foundation in algorithmic thinking and modern software architectures.</p>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="section-header">
            <h2 className="section-title">Case Studies</h2>
            <div className="title-line"></div>
          </div>
          <div className="projects-grid">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={project.title}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card project-card"
              >
                <div className="project-header">
                  <div className="project-tags">
                    {project.tech.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-footer">
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link-btn">
                    Explore Code <Github size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="section-header center">
            <h2 className="section-title">Toolbox</h2>
            <div className="title-line"></div>
          </div>
          <div className="skills-grid">
            {SKILLS.map((skill, i) => (
              <motion.div 
                key={skill.name}
                whileInView={{ scale: 1, opacity: 1 }}
                initial={{ scale: 0.8, opacity: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5, borderColor: 'var(--accent-color)' }}
                className="skill-card"
              >
                <div className="skill-icon">{skill.icon}</div>
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <motion.div 
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            viewport={{ once: true }}
            className="glass-card contact-cta"
          >
            <h2 className="gradient-text">Ready to Innovate?</h2>
            <p>I'm currently seeking new challenges and opportunities to grow. Let's create something extraordinary together.</p>
            <div className="contact-actions">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:somnang.dev@example.com" 
                className="btn btn-primary btn-lg"
              >
                Start a Conversation <Mail size={20} />
              </motion.a>
              <div className="contact-social">
                <a href="https://github.com/sngn187" target="_blank" rel="noreferrer" className="social-link"><Github size={24} /></a>
                <a href="https://www.facebook.com/somnang121334/" target="_blank" rel="noreferrer" className="social-link"><Facebook size={24} /></a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              SOMNANG<span>.</span>
            </div>
            <p>&copy; {new Date().getFullYear()} Handcrafted with precision.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
