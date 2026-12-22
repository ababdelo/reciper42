
import { NavLink } from "react-router-dom"
import logoImg from "../../assets/images/reciper.svg"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <NavLink to="/" className="footer-brand">
          <img src={logoImg} alt="" className="footer-logo" />
          <span className="footer-brand-name">
            Reciper<span>42</span>
          </span>
        </NavLink>
        <p className="footer-copyright">
          © {new Date().getFullYear()} Reciper42. All rights reserved.
        </p>
        <nav className="footer-links" aria-label="Legal and help links">
          <a target="_blank" rel="noopener noreferrer" href="https://github.com/ababdelo" className="footer-link">Developer</a>
          <NavLink to="/terms-of-use" className="footer-link">Terms of use</NavLink>
          <NavLink to="/privacy-policy" className="footer-link">Privacy policy</NavLink>
          <NavLink to="/faq" className="footer-link">FAQ</NavLink>
        </nav>
      </div>
    </footer>
  )
}
