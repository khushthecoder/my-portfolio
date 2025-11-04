const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: "Real Estate website",
      description:
        "An intuitive real estate website showcasing premium properties with elegant visuals.",
      technologies: ["React.js", "TypeScript", "HTML", "CSS", "JavaScript", "Vercel"],
      liveUrl: "https://vishalnexus.vercel.app/",
      githubUrl: "https://github.com/khushthecoder/kc-project",
      category: "Frontend",
    },
    {
      id: 2,
      title: "Online-Code-Editor",
      description:
        "Developed a full-stack collaborative IDE with real-time code editing, in-browser execution, integrated group chat, and secure user authentication.",
      technologies: ["React", "CodeMirror", "Node.js", "Express", "Socket.io", "PostgreSQL", "Prisma", "Render"],
      liveUrl: "https://online-code-editor-1-em1j.onrender.com/",
      githubUrl: "https://github.com/khushthecoder/Online-Code-Editor-",
      category: "Full-Stack",
    },
    {
      id: 3,
      title: "Game",
      description:
        "Created an interactive Snake Game with smooth animations, responsive controls, real-time score tracking, and dynamic collision mechanics..",
      technologies: ["React", "JavaScript", "HTML", "CSS", "Vercel"],
      liveUrl: "https://snake-game-sepia-seven.vercel.app/",
      githubUrl: "https://github.com/khushthecoder/SnakeGame",
      category: "Frontend",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="heading">
        My <span>Projects</span>
      </h2>

      <div className="projects-container">
        {projectsData.map((project) => (
          <div key={project.id} className="project-card">
            <div className="card-header">
              <div className="project-icon">
                <i className="fas fa-code"></i>
              </div>
              <span className="project-category">{project.category}</span>
            </div>
            <div className="card-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                <h4 className="tech-title">Built with:</h4>
                <div className="tech-tags">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="card-footer">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-btn btn-live"
              >
                <i className="fas fa-external-link-alt"></i>
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-btn btn-code"
              >
                <i className="fab fa-github"></i>
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-footer">
        <a href="#contact" className="btn btn-primary">
          <i className="fas fa-envelope"></i>
          Let's Work Together
        </a>
        <a
          href="https://github.com/khushthecoder"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <i className="fab fa-github"></i>
          View All Projects
        </a>
      </div>
    </section>
  );
};

export default Projects;
