const Skills = () => {
  const skillsData = [
    { name: "HTML", icon: "fab fa-html5" },
    { name: "CSS", icon: "fab fa-css3-alt" },
    { name: "JavaScript", icon: "fab fa-js-square" },
    { name: "Python", icon: "fab fa-python" },
    { name: "MySQL", icon: "fas fa-database" },
    { name: "React", icon: "fab fa-react" },
    { name: "Node.js", icon: "fab fa-node-js" },
    { name: "Express.js", icon: "fas fa-server" },
    { name: "React Native", icon: "fab fa-react" },
    { name: "PostgreSQL", icon: "fas fa-database" },
    { name: "Prisma", icon: "fas fa-layer-group" }, 
    { name: "Postman", icon: "fas fa-rocket" }, 
    { name: "Data Structures", icon: "fas fa-sitemap" },,
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="heading">
        My <span>Skills</span>
      </h2>
      <div className="skills-container">
        <div className="skills-grid">
          {skillsData.map((skill, skillIndex) => (
            <div key={skillIndex} className="skill-card">
              <div className="skill-icon">
                <i className={skill.icon}></i>
              </div>
              <div className="skill-info">
                <h4>{skill.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;