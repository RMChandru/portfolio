import './Hero.css';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero-section flex items-center">
      {/* Background Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="hero-content">
        <span className="section-number reveal active">00 — Intro</span>
        <h1 className="hero-title reveal active" style={{ transitionDelay: '0.1s' }}>
          CHANDRU R M <br/> <span className="text-gradient">AI & Full-Stack Developer</span>
        </h1>
        <p className="hero-subtitle reveal active" style={{ transitionDelay: '0.2s' }}>
          I am a B.E. student in CSE (AI & ML) with hands-on experience in data analytics, machine learning, and full-stack development. I build scalable, data-driven solutions and AI-based tools.
        </p>
        
        <div className="hero-actions reveal active" style={{ transitionDelay: '0.3s' }}>
          <a href="#projects" className="btn-primary">
            View Projects <ArrowRight size={20} />
          </a>
          <a href="/CHANDRU%20R%20M%20-resume.pdf" className="btn-outline" target="_blank">
            Resume <Download size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
