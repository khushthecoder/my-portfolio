const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-content">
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
          <a
            href="https://codeforces.com/profile/khushchaudhari_11" 
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Codeforces"
          >
            <i className="fas fa-code"></i> 
          </a>
          <a
            href="mailto:khush.chaudhari@adypu.edu.in" 
            aria-label="Email"
          >
            <i className="fas fa-envelope"></i>
          </a>
        </div>
        <div className="footer-text">
          <p>&copy; {currentYear} Khush Chaudhari 😇. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;