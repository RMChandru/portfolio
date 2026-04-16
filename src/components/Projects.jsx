import './Projects.css';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Deep Learning Based Spinopelvic Measurement System",
      description: "Developed a deep learning-based medical imaging system using Swin Transformers for automated spinopelvic parameter measurement, improving diagnostic accuracy and reducing manual errors.",
      tags: ["Python", "Deep Learning", "Swin Transformer", "Explainable AI"],
      liveLink: "#",
      githubLink: "https://github.com/RMChandru",
      image: "https://images.unsplash.com/photo-1576091160550-2173ff94031d?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Gym Trainer and Progress Tracker",
      description: "Developed a full-stack gym progress tracking application to manually log workouts and monitor fitness progress; led a team in designing and implementing the system.",
      tags: ["JavaScript", "HTML/CSS", "MySQL", "Postman", "GitHub"],
      liveLink: "#",
      githubLink: "https://github.com/RMChandru",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "PC Troubleshooting Chatbot using Chatling AI",
      description: "Developed an AI chatbot to assist users in diagnosing and resolving PC hardware and software issues efficiently.",
      tags: ["Chatling AI", "Python", "HTML/CSS", "MySQL"],
      liveLink: "#",
      githubLink: "https://github.com/RMChandru",
      image: "https://images.unsplash.com/photo-1531297172867-11feff0bf867?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <span className="section-number reveal">04 — Projects</span>
      <h2 className="reveal">Things I've <span className="text-gradient">Built</span></h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass reveal" style={{ transitionDelay: `${index * 0.15}s` }}>
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="project-links">
                <a href={project.githubLink} aria-label="Github" target="_blank" rel="noreferrer"><FaGithub size={20} /></a>
                <a href={project.liveLink} aria-label="Live Demo" target="_blank" rel="noreferrer"><ExternalLink size={20} /></a>
              </div>
            </div>
            
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
        
        <div className="project-card glass reveal" style={{ transitionDelay: `${projects.length * 0.15}s`, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px', textAlign: 'center', backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
          <div style={{ padding: '2rem' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🚀</div>
            <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>More coming soon</h3>
            <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Always building something new</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
