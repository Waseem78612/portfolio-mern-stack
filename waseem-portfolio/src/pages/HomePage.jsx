import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { portfolioData } from "../data/portfolioData";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function useTyping(words, speed = 85, pause = 1800) {
  const [display,  setDisplay]  = useState("");
  const [wordIdx,  setWordIdx]  = useState(0);
  const [charIdx,  setCharIdx]  = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word  = words[wordIdx];
    const delay = deleting ? speed / 2 : charIdx === word.length ? pause : speed;
    const t = setTimeout(() => {
      if (!deleting && charIdx < word.length)      { setDisplay(word.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
      else if (!deleting && charIdx === word.length) { setDeleting(true); }
      else if (deleting && charIdx > 0)            { setDisplay(word.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
      else                                         { setDeleting(false); setWordIdx(i => (i + 1) % words.length); }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);
  return display;
}

const GhIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const NAV_CARDS = [
  { label: "About Me", to: "/about",    emoji: "👤" },
  { label: "Skills",   to: "/skills",   emoji: "🧰" },
  { label: "Projects", to: "/projects", emoji: "🚀" },
  { label: "Contact",  to: "/contact",  emoji: "✉️"  },
];

export default function HomePage() {
  const { name, tagline, photo, location, githubRepos } = portfolioData;
  const typed = useTyping(["React Developer", "UI Craftsman", "Full-Stack Builder", "Open-Source Fan"]);

  return (
    <div className="page-wrapper">
      <div className="orb w-72 h-72 sm:w-[500px] sm:h-[500px] bg-purple-950/25 top-[-8rem] left-[-8rem]" />
      <div className="orb w-60 h-60 sm:w-[350px] sm:h-[350px] bg-indigo-950/20 top-[50vh] right-[-6rem]" />

      <Navbar />

      <div className="page-content">

        {/* ── HERO ── */}
        <section className="py-10 sm:py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-8 sm:gap-10 md:gap-16">

          {/* Text */}
          <div className="flex-1 text-center md:text-left"
            style={{ animation: "fadeUp 0.5s 0.1s cubic-bezier(0.4,0,0.2,1) both" }}>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-glow border border-purple-800/30 text-accent-light text-xs font-medium mb-4 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {location} — available for work
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-3 sm:mb-4">
              {name.split(" ")[0]}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                {name.split(" ")[1]}
              </span>
            </h1>

            <div className="flex items-center justify-center md:justify-start gap-2 mb-4 sm:mb-6 h-8 sm:h-9">
              <span className="font-display text-lg sm:text-xl md:text-2xl text-gray-300 tracking-tight">
                {typed}
              </span>
              <span className="w-0.5 h-5 sm:h-6 bg-accent animate-blink rounded-full" />
            </div>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0 mb-6 sm:mb-8">
              {tagline}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3">
              <Link to="/projects" className="btn-primary">View Projects</Link>
              <Link to="/contact"  className="btn-ghost">Get in Touch</Link>
              <a href={githubRepos} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-white border border-border hover:border-gray-500 px-4 py-2.5 rounded-xl transition-all duration-200">
                <GhIcon /> All Repos ↗
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 flex justify-center"
            style={{ animation: "float 4s ease-in-out infinite, fadeUp 0.5s 0.25s cubic-bezier(0.4,0,0.2,1) both" }}>
            <div className="relative">
              <div className="absolute -inset-[3px] rounded-full bg-gradient-to-tr from-accent via-purple-500 to-indigo-500 opacity-60 blur-sm" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-purple-700/30">
                <img src={photo} alt={name} className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-2 -right-2 sm:-right-3 bg-card border border-border rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 text-xs font-medium text-gray-300 shadow-xl whitespace-nowrap">
                ⚛️ React Dev
              </div>
            </div>
          </div>
        </section>

        {/* ── QUICK NAV CARDS ── */}
        <section className="pb-12 sm:pb-16 md:pb-24 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
          style={{ animation: "fadeUp 0.5s 0.35s cubic-bezier(0.4,0,0.2,1) both" }}>
          {NAV_CARDS.map(({ label, to, emoji }) => (
            <Link key={to} to={to}
              className="glass-card p-4 sm:p-5 flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform duration-300 text-center group">
              <span className="text-xl sm:text-2xl">{emoji}</span>
              <span className="text-xs sm:text-sm font-medium text-gray-300 group-hover:text-accent-light transition-colors">
                {label}
              </span>
            </Link>
          ))}
        </section>

      </div>
      <Footer />
    </div>
  );
}
