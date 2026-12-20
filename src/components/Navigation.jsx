import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import "./Navigation.css";
import "./MobileMotion.css";
import { CanvasTextDemo } from "@/context/CanvasTextDemo";

const pages = [
  ["/", "मुखपृष्ठ"],
  ["/Projects", "परियोजनाएँ"],
  ["/About", "परिचय"],
];
const profiles = [
  ["https://github.com/080Aasim", "गिटहब"],
  ["https://www.linkedin.com/in/aasim-akhtar-290b861a0/", "लिंक्डइन"],
];

function Navigation() {
  const [showCanvas, setShowCanvas] = useState(false);
  const drawer = useRef(null);
  const closeMenu = () => drawer.current?.close();

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)");
    const onResize = () => { if (!mobile.matches) drawer.current?.close(); };
    mobile.addEventListener("change", onResize);
    return () => mobile.removeEventListener("change", onResize);
  }, []);

  return (
    <>
      <header className="mobile-bar">
        <button type="button" aria-label="Open menu" aria-haspopup="dialog"
          aria-controls="mobile-menu" onClick={() => {
            drawer.current.showModal();
            setShowCanvas(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          }}>
          <FiMenu size={24} aria-hidden="true" />
        </button>
        AASIM
      </header>
      <dialog id="mobile-menu" className="mobile-drawer" ref={drawer}
        onClose={() => setShowCanvas(false)} aria-label="Navigation" onClick={(event) => {
          if (event.target === event.currentTarget &&
              event.clientX >= event.currentTarget.getBoundingClientRect().right) closeMenu();
        }}>
        <div className="drawer-head">
          <button type="button" aria-label="Close menu" onClick={closeMenu}>
            <FiX size={24} aria-hidden="true" />
          </button>
          AASIM
        </div>
        <nav aria-label="Mobile navigation">
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={closeMenu} reloadDocument>
              {({ isActive }) => isActive && showCanvas
                ? <CanvasTextDemo text={label} /> : label}
            </NavLink>
          ))}
          <div className="drawer-social">
            {profiles.map(([url, label]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" onClick={closeMenu}>
                {label} <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </nav>
      </dialog>
      <nav className="main" aria-label="Main navigation">
        <div className="left">
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} className="link" reloadDocument>
              {({ isActive }) => isActive ? <CanvasTextDemo text={label} /> : <span>{label}</span>}
            </NavLink>
          ))}
        </div>
        <div className="right">
          {profiles.map(([url, label]) => (
            <a key={url} className="nlink" href={url} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </div>
      </nav>
    </>
  );
}

export default Navigation;
