import { memo } from "react";
import { portfolioData } from "../data/portfolioData";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const GhIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const ProjectCard = memo(function ProjectCard({ p }) {
  return (
    <div className="glass-card flex flex-col gap-4 p-4 sm:p-6 hover:-translate-y-1 sm:hover:-translate-y-1.5 transition-transform duration-300 group">
      <div className="h-1 w-full rounded-full shrink-0" style={{ background: p.color }} />

      <div>
        <span className="text-2xl sm:text-3xl mb-2 sm:mb-3 block">{p.emoji}</span>
        <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-accent-light transition-colors leading-snug">
          {p.title}
        </h3>
      </div>

      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed flex-1">{p.description}</p>

      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>

      <div className="flex items-center gap-3 sm:gap-4 pt-1 border-t border-border">
        <a href={p.live} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors hover:text-white"
          style={{ color: p.color }}>
          <span className="w-2 h-2 rounded-full animate-pulse2" style={{ background: p.color }} />
          Live Demo ↗
        </a>
        <span className="text-border select-none">|</span>
        <a href={p.github} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-200 transition-colors">
          <GhIcon /> Source Code
        </a>
      </div>
    </div>
  );
});

export default function ProjectsPage() {
  const { projects, githubRepos } = portfolioData;

  return (
    <div className="page-wrapper">
      <div className="orb w-64 h-64 sm:w-[450px] sm:h-[450px] bg-purple-950/20 top-[-8rem] left-[-8rem]" />
      <div className="orb w-56 h-56 sm:w-80 sm:h-80 bg-indigo-950/15 bottom-[-4rem] right-[-6rem]" />

      <Navbar />

      <div className="page-content py-10 sm:py-14 md:py-20">

        {/* Heading row */}
        <div className="mb-8 sm:mb-10" style={{ animation: "fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both" }}>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="section-label">Projects</p>
              <h1 className="section-title mb-2">What I've Built</h1>
              <p className="text-gray-500 text-xs sm:text-sm max-w-xl leading-relaxed">
                Real-world projects — each card has a{" "}
                <em className="text-gray-400 not-italic">Live Demo</em> and{" "}
                <em className="text-gray-400 not-italic">Source Code</em> link.
              </p>
            </div>
            <a href={githubRepos} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-white border border-border hover:border-gray-500 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all duration-200 whitespace-nowrap self-start shrink-0">
              <GhIcon /> All Repos ↗
            </a>
          </div>
        </div>

        {/* Cards — 1 col mobile, 2 col sm, 3 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          style={{ animation: "fadeUp 0.5s 0.15s cubic-bezier(0.4,0,0.2,1) both" }}>
          {projects.map(p => <ProjectCard key={p.id} p={p} />)}
        </div>

      </div>
      <Footer />
    </div>
  );
}
