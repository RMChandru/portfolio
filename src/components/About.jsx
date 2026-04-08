import './About.css';
import { Code, Server, Heart, BrainCircuit } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="about-section">
      <span className="section-number reveal">01 — About</span>
      <h2 className="reveal">Seeking opportunities to <br/> <span className="text-gradient">create scalable, data-driven solutions</span></h2>
      
      <div className="about-grid flex flex-wrap">
        <div className="about-text glass reveal">
          <p>
            I am a B.E. graduate in CSE (AI & ML) from Sri Krishna College of Technology, Coimbatore. My work spans data analytics, machine learning, full-stack development, and AI-based troubleshooting solutions.
          </p>
          <br/>
          <p>
            I possess practical experience in building ML models, analyzing data, developing web applications, and creating AI chatbots for technical support. I am highly skilled in Python, SQL, C++, and Java.
          </p>
          <br/>
          <p>
            Beyond technical work, I am an active member of my college's Tech & Coding Club and an athlete who has represented and volunteered for the Anna University Zonal Meet.
          </p>
        </div>
        
        <div className="about-cards reveal">
          <div className="skill-card glass">
            <div className="icon-wrapper"><BrainCircuit size={24} color="var(--accent-color)" /></div>
            <h3>AI & ML</h3>
            <p>Deep Learning, Swin Transformer, Explainable AI (XAI).</p>
          </div>
          <div className="skill-card glass">
            <div className="icon-wrapper"><Code size={24} color="#00f2fe" /></div>
            <h3>Programming</h3>
            <p>Python, JavaScript, C++, Java.</p>
          </div>
          <div className="skill-card glass">
            <div className="icon-wrapper"><Server size={24} color="#8e2de2" /></div>
            <h3>Web & Database</h3>
            <p>HTML, CSS, MySQL, Full-Stack.</p>
          </div>
          <div className="skill-card glass">
            <div className="icon-wrapper"><Heart size={24} color="#f54242" /></div>
            <h3>Soft Skills</h3>
            <p>Leadership, Problem Solving, Adaptability, Teamwork.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
