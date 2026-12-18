import { FiGithub, FiLinkedin, FiMail, FiFileText } from "react-icons/fi";
import { github, linkedin, email } from "../data/profile";

export default function HeroActions() {
  return (
    <div className="hero-actions">
      <div className="hero-socials">
        <a
          href={github}
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiGithub aria-hidden />
        </a>
        <a
          href={linkedin}
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiLinkedin aria-hidden />
        </a>
        <a href={"mailto:" + email} aria-label="Email">
          <FiMail aria-hidden />
        </a>
      </div>
      <a
        className="hero-resume"
        href="/resume.pdf"
        target="_blank"
        rel="noopener"
        aria-label="Résumé (PDF, opens in a new tab)"
      >
        <FiFileText aria-hidden />
        Résumé
      </a>
    </div>
  );
}
