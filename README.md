# Aasim Akhtar | Developer Portfolio

[View my portfolio](https://aasimdev-nine.vercel.app/) · [GitHub](https://github.com/080Aasim)

I build backend APIs and web applications. This portfolio brings together my projects, the tools I use, and a downloadable résumé.

## Featured work

| Project | What it does |
| --- | --- |
| [Ledger API](https://github.com/080Aasim/Backend-ledger) | Records debits and credits and calculates account balances from ledger entries. |
| [Real-Time Leaderboard](https://github.com/080Aasim/real-time-leaderboard) | Tracks scores and ranks players globally and by game. |
| [Election Management System](https://github.com/080Aasim/election-management-system) | Manages elections, candidates, and voting with separate admin and voter permissions. |
| [Smart Link API](https://github.com/080Aasim/smart-link-api) | Creates short links, redirects visitors, and tracks clicks. |

The [Projects page](src/components/Projects.jsx) also links to my e-commerce app, guest house website, shopping cart demo, and cat fact generator.

## How the site works

The portfolio uses React 19, React Router 7, and Vite. Tailwind CSS and component styles handle the layout. A cursor-responsive dot field and animated text add motion to the pages.

| Route | Component | Content |
| --- | --- | --- |
| `/` | [Home](src/components/Home.jsx) | Introduction and résumé download |
| `/Projects` | [Projects](src/components/Projects.jsx) | Project images and links to live demos |
| `/About` | [About](src/components/About.jsx) | Background, skills, and tools |

## Run locally

Install Node.js and npm, then run the following commands.

~~~sh
git clone https://github.com/080Aasim/Portfolio.git
cd Portfolio
npm install
npm run dev
~~~

Open the local URL that Vite prints in the terminal.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
