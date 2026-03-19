import { portfolioData } from "../data/portfolioData";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const GhIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const QUICK_FACTS = [
  { label: "📍 Location", value: null, key: "location" },
  { label: "💼 Role",     value: "Frontend Developer" },
  { label: "🎯 Focus",    value: "React, Node.js, MongoDB" },
  { label: "✅ Status",   value: "Open to work" },
];

export default function AboutPage() {
  const { name, about, photo, location, email, github } = portfolioData;

  return (
    <div className="page-wrapper">
      <div className="orb w-64 h-64 sm:w-96 sm:h-96 bg-purple-950/20 top-[-6rem] right-[-6rem]" />
      <div className="orb w-56 h-56 sm:w-80 sm:h-80 bg-indigo-950/15 bottom-[-4rem] left-[-4rem]" />

      <Navbar />

      <div className="page-content py-10 sm:py-14 md:py-20">

        {/* Heading */}
        <div className="mb-8 sm:mb-12" style={{ animation: "fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both" }}>
          <p className="section-label">About Me</p>
          <h1 className="section-title">Who am I?</h1>
        </div>

        {/* Two-col on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start">

          {/* Profile card */}
          <div style={{ animation: "fadeUp 0.5s 0.1s cubic-bezier(0.4,0,0.2,1) both" }}>
            <div className="glass-card p-6 sm:p-8 flex flex-col items-center text-center gap-5 sm:gap-6">
              <div className="relative">
                <div className="absolute -inset-[3px] rounded-full bg-gradient-to-tr from-accent via-purple-500 to-indigo-500 opacity-60 blur-sm" />
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-purple-700/30">
                  <img src={photo} alt={name} className="w-full h-full object-cover object-top" />
                </div>
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">{name}</h2>
                <p className="text-accent-light text-sm mt-1">Frontend Developer</p>
                <p className="text-gray-500 text-xs mt-1">{location}</p>
              </div>
              <div className="w-full flex flex-col gap-3">
                <a href={`mailto:${email}`} className="btn-primary w-full">✉️ Email Me</a>
                <a href={github} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
                  <GhIcon /> GitHub Profile
                </a>
              </div>
            </div>
          </div>

          {/* Bio + facts */}
          <div className="space-y-5 sm:space-y-6"
            style={{ animation: "fadeUp 0.5s 0.2s cubic-bezier(0.4,0,0.2,1) both" }}>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">{about}</p>

            <div className="glass-card p-5 sm:p-6 space-y-3 sm:space-y-4">
              <h3 className="font-display text-base sm:text-lg font-bold text-white">Quick Facts</h3>
              {QUICK_FACTS.map(({ label, value, key }) => (
                <div key={label}
                  className="flex items-center justify-between text-xs sm:text-sm border-b border-border pb-3 last:border-0 last:pb-0 gap-4">
                  <span className="text-gray-500 shrink-0">{label}</span>
                  <span className="text-gray-200 font-medium text-right">{key === "location" ? location : value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
