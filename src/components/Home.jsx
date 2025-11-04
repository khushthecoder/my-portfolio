import { useEffect, useState } from "react";

const Home = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    "MERN Stack Developer",
    "Competitive Programmer",
    "Problem Solver",
    "AI Enthusiast",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="home" id="home">
      <div className="home-content">
        <div className="intro-section">
          <h1>
            Hello, I'm <span className="highlight">Khush Chaudhari</span>
          </h1>
          <h2 className="role-text">
            <span className="role-label">A </span>
            <span className="typing-text">{roles[currentRole]}</span>
          </h2>
        </div>

        <div className="description-section">
          {/* Yeh description bhi apne baare mein likhein */}
          <p className="main-description">
            Passionate developer crafting modern web applications with
            cutting-edge technologies. I transform ideas into elegant, scalable
            solutions that make a difference.
          </p>

          <div className="highlights-grid">
            <div className="highlight-item">
              <i className="fas fa-code"></i>
              <span>Clean Code</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-mobile-alt"></i>
              <span>Responsive Design</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-rocket"></i>
              <span>Fast Performance</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-users"></i>
              <span>User Focused</span>
            </div>
          </div>
        </div>

        <div className="action-section">
          <div className="social-icons">
            <a
              href="https://www.linkedin.com/in/khush-chaudhari-54a01b324/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://github.com/khushthecoder"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a href="mailto:khush.chaudhari@adypu.edu.in" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>

          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-paper-plane"></i>
              Get In Touch
            </a>
            <a
              href="https://my.newtonschool.co/api/v1/user/kc_the_coder0711/resume/?latex=true" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <i className="fas fa-eye"></i> 
              View Resume 
            </a>

          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-arrow">
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    </section>
  );
};

export default Home;