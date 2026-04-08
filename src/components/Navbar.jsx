import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`navbar flex justify-between items-center ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="navbar-container flex items-center justify-between w-full">
        <a href="#" className="logo text-gradient-accent">CHANDRU R M</a>
        
        {/* Desktop Menu */}
        <nav className="desktop-nav">
          <ul className="nav-list flex">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">{link.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#projects" className="btn-primary desktop-cta">View Work</a>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu glass ${isMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list flex flex-col">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="nav-link" onClick={() => setIsMenuOpen(false)}>
                {link.name}
              </a>
            </li>
          ))}
          <li>
             <a href="#projects" className="btn-primary" onClick={() => setIsMenuOpen(false)}>View Work</a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
