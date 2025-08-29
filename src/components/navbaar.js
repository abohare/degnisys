import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Info Bar */}
      <header className="topbar">
        <div className="topbar-container">
          <div className="contact-info">
            <span className="email">
              <span className="icon">📧</span>
              contact@dignisys.com
            </span>
            <span className="phone">
              <span className="icon">📞</span>
              US: +1 (512) 817-0605 | IN: +91 (845) 213-1121
            </span>
          </div>
        </div>
      </header>

      {/* Main Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo Section */}
          <div className="navbar-logo">
            <img src="/Logo.png" alt="Dignisys" />
          </div>

          {/* Desktop Navigation Menu */}
          <div className="navbar-menu">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#about" className="nav-link">About Us</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#industries" className="nav-link">Industries</a>
            <a href="#testimonials" className="nav-link">Career</a>
          <div className="navbar-cta">
            <a href="#contact" className="cta-button">
              Contact Us →
            </a>
          </div>
          </div>

          {/* Call to Action Button */}
         

          {/* Mobile Menu Toggle */}
          <button
            className="navbar-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle mobile menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {open && (
          <div className="mobile-menu">
            <a href="#home" className="mobile-nav-link">Home</a>
            <a href="#about" className="mobile-nav-link">About Us</a>
            <a href="#services" className="mobile-nav-link">Services</a>
            <a href="#industries" className="mobile-nav-link">Industries</a>
            <a href="#career" className="mobile-nav-link">Career</a>
            <a href="#contact" className="mobile-cta">Contact Us →</a>
          </div>
        )}
      </nav>
    </>
  );
}
