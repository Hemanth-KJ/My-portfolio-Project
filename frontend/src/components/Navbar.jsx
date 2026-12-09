
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

import "./Navbar.css";

const navItems = [
  { name: "Home", path: "/", section: "home" },
  { name: "About", path: "/about", section: "about" },
  { name: "Education", path: "/education", section: "education" },
  { name: "Skills", path: "/skills", section: "skills" },
  { name: "Projects", path: "/projects", section: "projects" },
  { name: "Resume", path: "/resume", section: "resume" },
  { name: "Contact", path: "/contact", section: "contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const location = useLocation();

  const isScrollingPortfolio = location.pathname === "/";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // =========================================
  // SCROLL SPY
  // =========================================

  useEffect(() => {
    if (!isScrollingPortfolio) {
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.section))
      .filter(Boolean);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top -
              b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          setActiveSection(
            visibleSections[0].target.id
          );
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, [isScrollingPortfolio]);

  // =========================================
  // NAVIGATION LINK CLASS
  // =========================================

  const getNavClass = (item, isActive) => {
    if (isScrollingPortfolio) {
      return `nav-link ${
        activeSection === item.section ? "active" : ""
      }`;
    }

    return `nav-link ${isActive ? "active" : ""}`;
  };

  const getMobileNavClass = (item, isActive) => {
    if (isScrollingPortfolio) {
      return `mobile-nav-link ${
        activeSection === item.section ? "active" : ""
      }`;
    }

    return `mobile-nav-link ${isActive ? "active" : ""}`;
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <header className={`navbar ${menuOpen ? "is-open" : ""}`}>
      <div className="navbar-inner">

        {/* LOGO */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={() => {
            closeMenu();
            setActiveSection("home");
          }}
        >
          <span className="logo-box">H</span>

          <span className="logo-text">
            HEMANTH K J
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav className="navbar-links">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                getNavClass(item, isActive)
              }
            >
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}

        <div className="navbar-actions">

          <Link
            to="/admin"
            className="admin-nav-link"
            onClick={closeMenu}
            aria-label="Admin Login"
            title="Admin Login"
          >
            <ShieldCheck size={19} strokeWidth={1.8} />
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className={`menu-button ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="menu-label">
              {menuOpen ? "CLOSE" : "MENU"}
            </span>

            <span className="menu-icon">
              <i />
              <i />
            </span>
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}

      <div className="mobile-menu">
        <div className="mobile-menu-content">

          <div className="mobile-menu-header">
            <span>INDEX / 00</span>
            <span>PORTFOLIO / 2026</span>
          </div>

          <nav className="mobile-navigation">
            {navItems.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                style={{
                  "--delay": `${index * 0.07}s`,
                }}
                className={({ isActive }) =>
                  getMobileNavClass(item, isActive)
                }
              >
                <span className="mobile-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="mobile-name">
                  {item.name}
                </span>

                <span className="mobile-line" />

                <span className="mobile-arrow">
                  ↗
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <div>
              <span>SOFTWARE ENGINEER</span>
              <span>FULL STACK DEVELOPER</span>
            </div>

            <div>
              <span>INDIA</span>
              <span>2026</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
