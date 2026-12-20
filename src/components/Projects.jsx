import { FaArrowTrendDown } from "react-icons/fa6";
import DotField from "./DotField";
import "./Projects.css";
import { FiArrowUpRight } from "react-icons/fi";
import guestHouseImage from "../assets/project1.png";
import catFactImage from "../assets/project2.png";
import shoppingCartImage from "../assets/project3.png";
import ecommerceImage from "../assets/project7.png";
import ledgerApiImage from "../assets/project4.png";
import leaderboardApiImage from "../assets/project5.png";
import ElectionManagementSystemImage from "../assets/project6.png";
import SmartLinkImage from "../assets/project8.png";

const queueForgeImage = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
    <rect width="640" height="360" fill="#151329"/>
    <g font-family="Arial, sans-serif">
      <text x="42" y="80" fill="white" font-size="49" font-weight="700">QueueForge</text>
      <text x="44" y="119" fill="#c6bbec" font-size="23">Distributed job processing</text>
      <path d="M54 215H285 M285 215C380 215 352 171 440 171H570 M285 215C380 215 352 259 440 259H570" fill="none" stroke="#9984db" stroke-width="4"/>
      <g fill="#b69bff">
        <rect x="44" y="195" width="40" height="40" rx="9"/>
        <rect x="105" y="195" width="40" height="40" rx="9"/>
        <rect x="166" y="195" width="40" height="40" rx="9"/>
        <circle cx="285" cy="215" r="12"/>
      </g>
      <g fill="#302858" stroke="#b69bff" stroke-width="2">
        <rect x="434" y="143" width="162" height="56" rx="14"/>
        <rect x="434" y="231" width="162" height="56" rx="14"/>
      </g>
      <g fill="white" font-size="22" text-anchor="middle">
        <text x="515" y="179">Worker 1</text>
        <text x="515" y="267">Worker 2</text>
      </g>
      <text x="44" y="324" fill="#9fe8ce" font-size="20">Node.js · Redis · PostgreSQL</text>
    </g>
  </svg>
`);

const projects = [
  { category: "Distributed job processing", colors: ["#d3c7f5", "#faf4ff", "#9784cb"], title: "QueueForge API", image: queueForgeImage, url: "https://github.com/080Aasim/QueueForge" },
  { category: "Double-entry accounting", colors: ["#b4d8cc", "#f4f7eb", "#689d91"], title: "Ledger API", image: leaderboardApiImage, url: "https://backend-ledger-1-g1yk.onrender.com/" },
  { category: "Real-time rankings", colors: ["#b3c5ec", "#eef3ff", "#657eb6"], title: "Leaderboard API", image: ledgerApiImage, url: "https://real-time-leaderboard-1.onrender.com/" },
  { category: "Voting platform", colors: ["#e1e6f1", "#fff", "#a6afc7"], title: "Election Management System API", image: ElectionManagementSystemImage, url: "https://election-management-system-kezo.onrender.com/" },
  { category: "Online store", colors: ["#eedad2", "#fff7ec", "#c79480"], title: "Ecommerce", image: ecommerceImage, url: "https://fullstack-frontend-sable-three.vercel.app/" },
  { category: "URL shortening & analytics", colors: ["#e4d9ee", "#fff8fd", "#ab98bf"], title: "Smart Link API", image: SmartLinkImage, url: "https://smart-link-api-9al7.onrender.com/" },
  { category: "Hospitality website", colors: ["#dfd8ca", "#fff7ec", "#aea287"], title: "Guest House", image: guestHouseImage, url: "https://080aasim.github.io/guestHouse/" },
  { category: "Shopping cart demo", colors: ["#c8dbe6", "#f1fbff", "#8faec6"], title: "Shopping Cart Demo", image: shoppingCartImage, url: "https://080aasim.github.io/shoppingCart/" },
  { category: "Random facts app", colors: ["#f5d5a7", "#fff6da", "#d9a266"], title: "Cat Fact Generator", image: catFactImage, url: "https://080aasim.github.io/catFact/" },
];

function Projects() {
  return (
    <main id="p">
      <div className="projects-background" aria-hidden="true">
        <DotField dotRadius={1.5} dotSpacing={14} bulgeStrength={67} glowRadius={160} sparkle={false} waveAmplitude={0} cursorRadius={500} cursorForce={0.1} bulgeOnly gradientFrom="#A855F7" gradientTo="#B497CF" glowColor="#120F17" />
      </div>

      <section className="projects-section" aria-labelledby="pro">
        <header className="projects-heading">
          <div>
            <p className="projects-eyebrow">चयनित कार्य</p>
            <h1 id="pro">Project List <FaArrowTrendDown aria-hidden="true" /></h1>
          </div>
        </header>

        <div id="projects">
          {projects.map(({ title, image, url, category, colors }) => (
            <a className="work-card" key={title} href={url} target="_blank" rel="noreferrer">
              <div className="work-cover" style={{
                "--base": colors[0], "--light": colors[1], "--shade": colors[2]
              }}>
                <div className="work-art">
                  <img src={image} alt="" />
                </div>
                <span className="work-arrow" aria-hidden="true"><FiArrowUpRight size={18} /></span>
              </div>
              <h2>{title}</h2>
              <p>{category}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Projects;
