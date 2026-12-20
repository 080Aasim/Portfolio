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

const skills = [
  { name: "C++", icon: SiCplusplus },
  { name: "Lua", icon: SiLua },
  { name: "Node.js", icon: DiNodejs },
  { name: "Express.js", icon: SiExpress },
  { name: "REST API design", icon: FaServer },
  { name: "bcrypt", icon: FaLock },
  { name: "OAuth", icon: FaKey },
  { name: "Nodemailer", icon: FaEnvelope },
  { name: "Multer", icon: FaUpload },
  { name: "MongoDB", icon: BiLogoMongodb },
  { name: "PostgreSQL", icon: BiLogoPostgresql },
  { name: "Mongoose", icon: FaDatabase },
  { name: "Redis", icon: DiRedis },
  { name: "Cloudinary", icon: SiCloudinary },
  { name: "JWT", icon: SiJsonwebtokens },
  { name: "Docker", icon: FaDocker  },
  { name: "Postman", icon: SiPostman },
  { name: "Render", icon: SiRender },
  { name: "Vercel", icon: IoLogoVercel },
  { name: "JavaScript", icon: IoLogoJavascript },
  { name: "HTML", icon: MdHtml },
  { name: "CSS", icon: FaCss3 },
  { name: "Tailwind", icon: RiTailwindCssFill },
  { name: "React.js", icon: FaReact },
  { name: "AWS EC2", icon: FaAws },
  { name: "AWS S3", icon: FaAws },
  { name: "AWS RDS", icon: FaAws },
  { name: "Artillery", icon: FaTachometerAlt },
  { name: "dotenv", icon: FaCogs },
  { name: "VS Code", icon: FaCode },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
];

function About() {
  return (
    <main className="about">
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

        <div className="skills-section">
          <div className="skills-heading">
            <p>Toolkit</p>
            <h2>Skills I work with</h2>
          </div>
          <div className="skills-grid">
            {skills.map(({ name, icon: Icon }) => (
              <div className="skill-chip" key={name}>
                <Icon aria-hidden="true" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
