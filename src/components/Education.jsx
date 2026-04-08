import './Experience.css'; // Reusing experience timeline styles

const Education = () => {
  const education = [
    {
      role: "Bachelor of Engineering (B.E.) in CSE (AI & ML)",
      company: "Sri Krishna College of Technology, Coimbatore",
      duration: "2022 - 2026",
      description: "CGPA: 6.79. Specializing in Artificial Intelligence and Machine Learning. Active in Tech & Coding Club."
    },
    {
      role: "Higher Secondary Education (HSE)",
      company: "Arasunagar Matrication Higher Secondary School, Ariyalur",
      duration: "Class of 2022",
      description: "Percentage: 87.66%. Secured strong foundational knowledge in sciences."
    }
  ];

  return (
    <section id="education" className="experience-section">
      <span className="section-number reveal">03 — Education</span>
      <h2 className="reveal">Academic <span className="text-gradient">Background</span></h2>
      
      <div className="timeline">
        {education.map((edu, index) => (
          <div key={index} className="timeline-item reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
            <div className="timeline-node"></div>
            <div className="timeline-content glass">
              <span className="timeline-duration text-gradient-accent">{edu.duration}</span>
              <h3>{edu.role}</h3>
              <h4>{edu.company}</h4>
              <p>{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
