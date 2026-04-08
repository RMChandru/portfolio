import './Contact.css';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <span className="section-number reveal">05 — Contact</span>
      <h2 className="reveal">Let's Work <span className="text-gradient">Together</span></h2>
      
      <div className="contact-content glass reveal">
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p className="contact-desc">
            I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <ul className="contact-details">
            <li>
              <Mail size={20} color="var(--accent-color)" />
              <a href="mailto:rmchandruchandru@gmail.com">rmchandruchandru@gmail.com</a>
            </li>
            <li>
              <Phone size={20} color="var(--accent-color)" />
              <a href="tel:+919360749879">+91 9360749879</a>
            </li>
            <li>
              <MapPin size={20} color="var(--accent-color)" />
              <span>Coimbatore, Tamil Nadu, India</span>
            </li>
          </ul>
          
          <div className="status-badge">
            <span className="dot"></span>
            Open to opportunities — Apr 2026 graduation
          </div>
          
          <div className="social-links">
            <a href="https://github.com/RMChandru" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={24} /></a>
            <a href="https://www.linkedin.com/in/chandru-vicky" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={24} /></a>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="John Doe" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Hello..." required></textarea>
          </div>
          
          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Send Message
          </button>
        </form>
      </div>
      
      <footer className="footer reveal">
        <p>Built with passion &middot; React + Vite &middot; Chandru R M</p>
      </footer>
    </section>
  );
};

export default Contact;
