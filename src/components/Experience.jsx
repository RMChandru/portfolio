import './Experience.css';

const Certifications = () => {
  const certs = [
    {
      role: "IBM Data Analytics & Google Data Analytics",
      company: "Coursera",
      duration: "Oct 2023",
      description: "Foundations in Data, Data Everywhere. Gained expertise in Excel and R."
    },
    {
      role: "Detecting COVID-19 with Chest X-Ray using PyTorch",
      company: "Coursera",
      duration: "Jul 2023",
      description: "Hands-on experience in building deep learning models for medical image classification using PyTorch."
    },
    {
      role: "Cybersecurity & Field Technician",
      company: "Tech Mahindra Foundation & NSDC",
      duration: "May 2024",
      description: "Computing & Peripherals training and fundamentals of cybersecurity."
    },
    {
      role: "Getting Started with Power BI Desktop",
      company: "Coursera",
      duration: "Apr 2023",
      description: "Data visualization and interactive dashboards using Power BI."
    }
  ];

  return (
    <section id="certifications" className="experience-section">
      <span className="section-number reveal">02 — Certifications</span>
      <h2 className="reveal">Credentials & <span className="text-gradient">Learning</span></h2>
      
      <div className="timeline">
        {certs.map((cert, index) => (
          <div key={index} className="timeline-item reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
            <div className="timeline-node"></div>
            <div className="timeline-content glass">
              <span className="timeline-duration text-gradient-accent">{cert.duration}</span>
              <h3>{cert.role}</h3>
              <h4>{cert.company}</h4>
              <p>{cert.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
