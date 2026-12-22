import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "./Navigation.css";
import "./MobileMotion.css";

const links = [
  ["/", "मुखपृष्ठ"],
  ["/About", "परिचय"],
  ["/Projects", "परियोजनाएँ"],
  ["https://github.com/080Aasim", "गिटहब"],
  ["https://www.linkedin.com/in/aasim-akhtar-290b861a0/", "लिंक्डइन"],
];
const gmailCompose = "https://mail.google.com/mail/?view=cm&fs=1&to=aasim9155%40gmail.com";
const clock = new Intl.DateTimeFormat("en-GB", {
  weekday: "short", day: "numeric", month: "short", hour: "2-digit",
  minute: "2-digit", timeZone: "Asia/Kolkata",
});

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return <time className="aa-time" dateTime={now.toISOString()}>{clock.format(now)} IST</time>;
}

// Animate whole grapheme clusters so Hindi vowel signs stay attached.
const segmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter("hi", { granularity: "grapheme" }) : null;
function RollingLabel({ text }) {
  const parts = segmenter ? Array.from(segmenter.segment(text), s => s.segment) : [text];
  return (
    <span className="aa-roll" aria-hidden="true">
      {parts.map((part, i) => (
        <span key={i} data-copy={part} style={{ transitionDelay: i * 25 + "ms" }}>{part}</span>
      ))}
    </span>
  );
}

function Contact() {
  return <a className="aa-contact" href={gmailCompose} target="_blank" rel="noopener noreferrer" aria-label="संपर्क करें">
    <RollingLabel text="संपर्क करें" /><FiArrowUpRight aria-hidden="true" />
  </a>;
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [glass, setGlass] = useState(false);
  const bar = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const sync = () => setGlass(Math.max(window.scrollY, document.body.scrollTop) > 8);
    const desktop = window.matchMedia("(min-width: 961px)");
    const close = () => setOpen(false);
    sync();
    document.addEventListener("scroll", sync, true);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("scroll", sync, true);
      desktop.removeEventListener("change", close);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = e => { if (!bar.current?.contains(e.target)) setOpen(false); };
    const escape = e => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={bar} className="aa-bar" data-glass={glass} data-open={open}>
      <nav className="aa-nav" aria-label="Main navigation">
        <NavLink className="aa-sign" aria-label="Aasim, home" to="/" reloadDocument>aa.</NavLink>
        <button type="button" ref={toggle} className="aa-toggle" aria-controls="aa-links"
          aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(value => !value)}><span /><span /></button>
        <div id="aa-links" onClick={() => setOpen(false)}>
          {links.map(([url, label], i) => {
            const content = <><sup aria-hidden="true">{i + 1}</sup><RollingLabel text={label} /></>;
            return url.startsWith("/") ? (
              <NavLink key={url} to={url} aria-label={label} reloadDocument>{content}</NavLink>
            ) : (
              <a key={url} href={url} aria-label={label} target="_blank" rel="noreferrer">{content}</a>
            );
          })}
          <Contact />
        </div>
      </nav>
      <div className="aa-info">
        <LocalTime />
        <span className="aa-location"><i aria-hidden="true" />Noida, India</span>
        <Contact />
      </div>
    </header>
  );
}
