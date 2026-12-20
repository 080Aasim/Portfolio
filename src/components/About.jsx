import { useEffect, useRef } from "react";
import { MdHtml } from "react-icons/md";
import { FaCss3, FaGithub, FaReact, FaAws, FaGitAlt, FaCode, FaLock, FaEnvelope,
  FaUpload, FaCogs, FaServer, FaDatabase, FaTachometerAlt, FaKey } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { BiLogoMongodb } from "react-icons/bi";
import { IoLogoJavascript } from "react-icons/io5";
import { SiExpress } from "react-icons/si";
import { DiNodejs } from "react-icons/di";
import "./About.css";
import DotField from "./DotField";
import Strands from "./Strands";
import TextPressure from "./TextPressure";
import ScrambledText from "./ScrambledText";
import { FaDocker } from "react-icons/fa";
import { SiPostman } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { DiRedis } from "react-icons/di";
import { SiRender } from "react-icons/si";
import { IoLogoVercel } from "react-icons/io5";
import { SiCloudinary } from "react-icons/si";
import { SiJsonwebtokens } from "react-icons/si";

import { SiCplusplus, SiLua } from "react-icons/si";

const groups = [
  { title: "Languages", skills: [
      { name: "C++", icon: SiCplusplus },
      { name: "Lua", icon: SiLua },
      { name: "JavaScript", icon: IoLogoJavascript },
  ] },
  { title: "Backend", skills: [
      { name: "Node.js", icon: DiNodejs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST API design", icon: FaServer },
      { name: "Nodemailer", icon: FaEnvelope },
      { name: "Multer", icon: FaUpload },
  ] },
  { title: "Authentication", skills: [
      { name: "bcrypt", icon: FaLock },
      { name: "OAuth", icon: FaKey },
      { name: "JWT", icon: SiJsonwebtokens },
  ] },
  { title: "Databases & caching", skills: [
      { name: "MongoDB", icon: BiLogoMongodb },
      { name: "PostgreSQL", icon: BiLogoPostgresql },
      { name: "Mongoose", icon: FaDatabase },
      { name: "Redis", icon: DiRedis },
  ] },
  { title: "Frontend", skills: [
      { name: "HTML", icon: MdHtml },
      { name: "CSS", icon: FaCss3 },
      { name: "Tailwind", icon: RiTailwindCssFill },
      { name: "React.js", icon: FaReact },
  ] },
  { title: "Cloud services", skills: [
      { name: "AWS EC2", icon: FaAws },
      { name: "AWS S3", icon: FaAws },
      { name: "AWS RDS", icon: FaAws },
      { name: "Cloudinary", icon: SiCloudinary },
  ] },
  { title: "Deployment & testing", skills: [
      { name: "Docker", icon: FaDocker  },
      { name: "Postman", icon: SiPostman },
      { name: "Render", icon: SiRender },
      { name: "Vercel", icon: IoLogoVercel },
      { name: "Artillery", icon: FaTachometerAlt },
  ] },
  { title: "Developer tools", skills: [
      { name: "dotenv", icon: FaCogs },
      { name: "VS Code", icon: FaCode },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
  ] },
];

function About() {
  const scene = useRef(null);
  useEffect(() => {
    const root = scene.current;
    const rows = [...root.querySelectorAll('.skill-stop')];
    let frame;
    function paint() {
      frame = null;
      const h = window.innerHeight;
      const cutoff = window.innerWidth <= 760 ? .32 : .06;
      const progress = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / (h * .68)));
      const positions = rows.map(row => {
        const box = row.getBoundingClientRect();
        return (box.top + box.height / 2) / h;
      });
      // Track the actual spacing between groups, including wrapped mobile rows.
      const focus = window.innerWidth <= 760 ? .62 : .5;
      const next = positions.findIndex(y => y > focus);
      let index = positions.length - 1;
      if (next === 0) index = 0;
      if (next > 0) {
        index = next - 1 + (focus - positions[next - 1]) / (positions[next] - positions[next - 1]);
      }
      root.style.setProperty('--travel', progress);
      root.style.setProperty('--sway', progress * Math.cos(index * Math.PI));
      root.style.setProperty('--lift', progress * Math.sin(index * Math.PI));
      rows.forEach((row, i) => {
        const y = positions[i];
        row.style.setProperty('--reveal', Math.max(0, Math.min(1, (1.04-y)*4, (y-cutoff)*6)));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener('scroll', schedule, true);
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return (
    <main ref={scene} className="about journey">
      <style>{`
.about.journey { overflow: clip; isolation: isolate; }
.rainbow-stage { position: sticky; top: 0; height: 100svh; margin-bottom: -100svh; pointer-events: none; }
.journey .about-strands {
  display: block; inset: 0; margin: auto;
  width: min(58vw, 700px); height: 36svh; opacity: 1;
  translate: calc(var(--sway,0) * 4vw) calc(var(--lift,0) * 5svh);
  rotate: calc(var(--sway,0) * -12deg);
  mask-image: radial-gradient(ellipse, black 45%, transparent 72%);
  transform: translateY(calc(-25svh + var(--travel,0) * 25svh)) scale(calc(1 - var(--travel,0) * .42));
}
#root .journey .about-content {
  text-align: center; padding: max(175px, 41svh) 0 8svh; min-height: 100svh;
}
.journey .about-title-effect, .journey .about-intro { margin-inline: auto; }
.journey .about-links { justify-content: center; }
.skill-scroll { margin-top: 4svh; cursor: pointer; font: 600 20px 'Edu VIC WA NT Hand', cursive; color: #6333ad; }
#toolkit {
  position: relative; width: min(1120px, 92%); margin: auto;
  padding-bottom: 34svh; scroll-margin-top: 90px; color: #171423;
}
#skills-title { text-align: center; font: 600 clamp(38px,5vw,72px)/1.2 'Edu VIC WA NT Hand', cursive; margin-bottom: 6svh; }
.skill-stop {
  width: 35%; min-height: 21svh; padding-block: 18px; --side: 1;
  opacity: var(--reveal,1);
  translate: calc(var(--side) * (1 - var(--reveal,1)) * 42px) 0;
}
.skill-stop:nth-of-type(odd) { text-align: right; --side: -1; }
.skill-stop:nth-of-type(even) { margin-left: auto; }
.skill-stop h3 { font: 600 clamp(24px,2.5vw,36px)/1.25 'Edu VIC WA NT Hand', cursive; margin-bottom: 12px; }
.skill-stop ul { display: flex; flex-wrap: wrap; gap: 8px 14px; }
.skill-stop:nth-of-type(odd) ul { justify-content: flex-end; }
.skill-stop li { display: flex; align-items: center; gap: 6px; font: 500 15px/1.6 Poppins, sans-serif; color: #413c50; }
.skill-stop svg { color: #7537d2; font-size: 20px; }
@media (max-width: 760px) {
  .journey .about-strands { width: 100%; height: 28svh; transform: translateY(calc(-29svh + var(--travel,0) * 4svh)) scale(calc(1 - var(--travel,0) * .24)); }
  #toolkit { scroll-margin-top: 36svh; }
  .journey .skill-stop { width: 94%; min-height: 27svh; }
  .journey .skill-stop:nth-of-type(odd) { text-align: left; }
  .journey .skill-stop:nth-of-type(odd) ul { justify-content: flex-start; }
  .journey .skill-stop:nth-of-type(even) { text-align: right; }
  .journey .skill-stop:nth-of-type(even) ul { justify-content: flex-end; }
  .journey .about-intro { margin-top: 0; }
}
@media (max-width: 760px) {
  .journey .about-strands { translate: calc(var(--sway,0) * 13vw) calc(var(--lift,0) * 2svh); }
}
@media (prefers-reduced-motion: reduce) {
  .skill-stop { translate: none; }
  .journey .about-strands { rotate: none; translate: calc(var(--sway,0) * 3vw) 0; }
}
@media (max-height: 450px), print {
  .skill-stop { opacity: 1; translate: none; }
  .journey .about-strands { transform: translateY(-26svh); translate: none; rotate: none; }
  .rainbow-stage { position: relative; }
}
      `}</style>
      <div className="rainbow-stage">
      <div className="about-background" aria-hidden="true">
        <DotField
          dotRadius={1.5}
          dotSpacing={14}
          bulgeStrength={67}
          glowRadius={160}
          sparkle={false}
          waveAmplitude={0}
          cursorRadius={500}
          cursorForce={0.1}
          bulgeOnly
          gradientFrom="#A855F7"
          gradientTo="#B497CF"
          glowColor="#120F17"
        />
      </div>
      <div className="about-strands" aria-hidden="true">
        <Strands
          colors={["#F97316", "#7C3AED", "#06B6D4"]}
          count={3}
          speed={0.5}
          amplitude={1}
          waviness={1}
          thickness={0.7}
          glow={2.6}
          taper={3}
          spread={1}
          intensity={0.6}
          saturation={2}
          opacity={1}
          scale={1.5}
          glass={false}
          refraction={1}
          dispersion={1}
          glassSize={1}
          hueShift={0}
        />
      </div>

      </div>
      <section className="about-content" aria-labelledby="about-title">
        <p className="about-label">मेरे बारे में</p>
        <div className="about-title-effect" id="about-title">
          <TextPressure
            text="I’m Aasim Akhtar."
            flex
            alpha={false}
            stroke={false}
            width
            weight
            italic
            textColor="#111827"
            strokeColor="#5227FF"
            minFontSize={36}
          />
        </div>
        <div className="about-intro">
          <ScrambledText
            className="scrambled-text-demo"
            radius={40}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
          >
            <p className="text-black font-medium text-2xl mt-4 ">
              I build robust backend systems and APIs <br /> that make
              applications fast, reliable, and scalable.
            </p>
          </ScrambledText>
        </div>

        <div className="about-links mt-5" aria-label="Profile links">
          <a
            href="https://www.linkedin.com/in/aasim-akhtar-290b861a0/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <span>↗</span>
          </a>
          <a
            href="https://www.gniotgroup.edu.in/"
            target="_blank"
            rel="noreferrer"
          >
            Graduate <span>↗</span>
          </a>
          <a
            href="https://github.com/080Aasim"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span>↗</span>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <span>↗</span>
          </a>
        </div>

        <button className="skill-scroll" onClick={() =>
          document.getElementById('toolkit').scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
          })}>Scroll to skills ↓</button>
      </section>
      <section id="toolkit" aria-labelledby="skills-title">
        <h2 id="skills-title">My skills</h2>
        {groups.map(({ title, skills }) => (
          <section className="skill-stop" key={title}>
            <h3>{title}</h3>
            <ul>
              {skills.map(({ name, icon: Icon }) => (
                <li key={name}><Icon aria-hidden="true" />{name}</li>
              ))}
            </ul>
          </section>
        ))}
      </section>
    </main>
  );
}

export default About;
