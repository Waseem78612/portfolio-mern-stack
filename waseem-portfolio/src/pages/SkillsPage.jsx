import { portfolioData } from "../data/portfolioData";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const GROUPS = [
  { category: "Frontend",          emoji: "🎨", color: "#7C3AED", items: ["React", "JavaScript (ES6+)", "Tailwind CSS", "Vite", "React Router"] },
  { category: "Backend",           emoji: "⚙️", color: "#0EA5E9", items: ["Node.js", "Express", "REST APIs", "JWT Auth"] },
  { category: "Database & Cloud",  emoji: "🗄️", color: "#10B981", items: ["MongoDB", "Cloudinary", "Cloudflare Workers"] },
  { category: "Tools & Workflow",  emoji: "🛠️", color: "#F59E0B", items: ["Git & GitHub", "Docker", "Vite", "npm / bun"] },
];

export default function SkillsPage() {
  const { skills } = portfolioData;

  return (
    <div className="page-wrapper">
      <div className="orb w-64 h-64 sm:w-96 sm:h-96 bg-purple-950/20 top-[-6rem] left-[-8rem]" />
      <div className="orb w-56 h-56 sm:w-80 sm:h-80 bg-indigo-950/15 bottom-[-4rem] right-[-6rem]" />

      <Navbar />

      <div className="page-content py-10 sm:py-14 md:py-20">

        {/* Heading */}
        <div className="mb-8 sm:mb-12" style={{ animation: "fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both" }}>
          <p className="section-label">Skills</p>
          <h1 className="section-title mb-2 sm:mb-3">My Toolbox</h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl">
            Technologies and tools I use to build modern full-stack web applications.
          </p>
        </div>

        {/* Skill group cards — 1 col mobile, 2 col md+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12"
          style={{ animation: "fadeUp 0.5s 0.1s cubic-bezier(0.4,0,0.2,1) both" }}>
          {GROUPS.map(({ category, emoji, color, items }) => (
            <div key={category} className="glass-card p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0"
                  style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                  {emoji}
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map(skill => (
                  <span key={skill}
                    className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium text-gray-300 border border-border hover:text-white transition-colors"
                    style={{ background: `${color}10` }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* All skills flat */}
        <div style={{ animation: "fadeUp 0.5s 0.2s cubic-bezier(0.4,0,0.2,1) both" }}>
          <p className="text-gray-500 text-xs sm:text-sm mb-3 sm:mb-4">All skills at a glance:</p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {skills.map(skill => (
              <span key={skill}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-surface border border-border text-gray-300 text-xs sm:text-sm font-medium hover:border-accent/50 hover:text-accent-light transition-all duration-200">
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
