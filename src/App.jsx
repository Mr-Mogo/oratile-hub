import React, { useState } from 'react';

const stemVault = [
  {
    id: "g12-physics",
    grade: "Grade 12",
    subject: "Physics Mechanics",
    title: "Vertical Projectile Motion & Momentum Survival Guide",
    description: "High-yield breakdown of sign conventions, equations of motion, and isolated system momentum configurations.",
    content: {
      section1: {
        title: "1. Vertical Projectile Motion Execution",
        rules: [
          "Choose a direction as POSITIVE at the very start (e.g., UP = positive). Stick to it for the entire calculation.",
          "Acceleration due to gravity (g) is ALWAYS 9.8 m/s² downwards. If UP is positive, then g = -9.8 m/s².",
          "At the highest point of a projectile's flight, its instantaneous velocity is ALWAYS vf = 0 m/s."
        ]
      },
      section2: {
        title: "2. Momentum & Impulse Checklist",
        rules: [
          "Always confirm the system is ISOLATED (no external frictional forces acting) before applying conservation laws.",
          "Use the total system momentum formula: Σptotal_before = Σptotal_after.",
          "If objects stick together after collision, combine their masses: (m1 + m2)vf.",
          "Impulse (Fnet · Δt = Δp) is a vector quantity. Always include direction in your final change of momentum calculation."
        ]
      }
    }
  }
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openAsset, setOpenAsset] = useState(null);

  const toggleAsset = (id) => {
    if (openAsset === id) {
      setOpenAsset(null);
    } else {
      setOpenAsset(id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-300 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      {/* Top Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-slate-950 tracking-wider shadow-lg shadow-emerald-500/10">
              OM
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-200 tracking-tight leading-none mb-1">Mr. Oratile Mogotsi</h1>
              <span className="text-xs font-mono text-emerald-500 tracking-wider uppercase">High-Capacity Execution Engine</span>
            </div>
          </div>

          {/* Navigation Filter Buttons */}
          <nav className="flex bg-slate-900/60 p-1 rounded-xl border border-slate-800/80 backdrop-blur-sm">
            {['all', 'tutoring', 'data'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg text-xs font-medium tracking-wide uppercase transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-semibold shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {filter === 'all' ? 'Full Hub' : filter === 'tutoring' ? 'STEM Academy' : 'Data Systems'}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Intro Hero Section */}
        <div className="max-w-3xl mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6 leading-[1.15]">
            High-Performance Academic Architecture <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              & Custom Data Solutions
            </span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed font-normal">
            Demystifying complex STEM fields for elite high school performance while engineering advanced, automated backend logic configurations for structural operational optimization.
          </p>
        </div>

        {/* Content Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT & CENTER COLUMNS: SERVICES */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Service Card 1: STEM Tutoring */}
            {(activeFilter === 'all' || activeFilter === 'tutoring') && (
              <section className="bg-slate-900/40 border border-slate-900 rounded-2xl p-8 hover:border-slate-800/80 transition-all duration-300 backdrop-blur-sm group hover:shadow-xl hover:shadow-emerald-500/[0.02]">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-xs font-mono text-emerald-500 tracking-widest uppercase block mb-2">Service Line // 01</span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-200">STEM Performance Tutoring</h3>
                  </div>
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 font-mono text-sm group-hover:border-emerald-500/20 group-hover:text-emerald-400 transition-all duration-300">
                    G8 – G12
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Specialized, high-impact curriculum targeting Mathematics and Physics. Engineered to systematically break down complex mechanics, mathematical functions, and theoretical frameworks into digestible, tactical operational workflows for top-tier academic results.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {['Pure Mathematics', 'Physical Sciences', 'Exam Strategy', 'Curriculum Mapping'].map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-slate-950 border border-slate-900 text-slate-400 font-mono text-xs rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
                <a 
                  href="https://wa.me/27620365917" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-medium text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-500 transition-all duration-200 shadow-sm"
                >
                  Initiate Secure Intake
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </section>
            )}

            {/* Service Card 2: Custom Data Solutions */}
            {(activeFilter === 'all' || activeFilter === 'data') && (
              <section className="bg-slate-900/40 border border-slate-900 rounded-2xl p-8 hover:border-slate-800/80 transition-all duration-300 backdrop-blur-sm group hover:shadow-xl hover:shadow-teal-500/[0.02]">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-xs font-mono text-teal-400 tracking-widest uppercase block mb-2">Service Line // 02</span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-teal-400 transition-colors duration-200">Custom Spreadsheet Architecture</h3>
                  </div>
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 font-mono text-sm group-hover:border-teal-500/20 group-hover:text-teal-400 transition-all duration-300">
                    VBA / Engine
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Designing and deploying automated Microsoft Excel systems and reporting pipelines. Specializing in macro automation, complex formula logic integration, and dynamic dashboard creation to eliminate administrative bottlenecks for local enterprises.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {['Macro Automation', 'Formula Optimization', 'Data Models', 'Dashboard Engine'].map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-slate-950 border border-slate-900 text-slate-400 font-mono text-xs rounded-lg">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm font-medium text-teal-400 hover:bg-teal-500 hover:text-slate-950 hover:border-teal-500 transition-all duration-200 shadow-sm">
                  Request Architecture Blueprint
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              </section>
            )}

          </div>

          {/* RIGHT COLUMN: SIDEBAR / ASSET ENGINE */}
          <div className="space-y-8">
            <section className="bg-gradient-to-b from-slate-900/60 to-slate-950/20 border border-slate-900 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden group">
              {/* Decorative side accent */}
              <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-amber-500/40 to-transparent" />
              
              <div className="flex items-center gap-2 mb-6">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                <h4 className="text-xs font-mono text-slate-400 tracking-widest uppercase">Asset Engine / Repository</h4>
              </div>

              {stemVault.map((asset) => {
                const isExpanded = openAsset === asset.id;
                return (
                  <div key={asset.id} className="bg-slate-950/80 border border-slate-900/60 rounded-xl p-5 hover:border-slate-800 transition-all duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono text-amber-500 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/10">
                        {asset.grade}
                      </span>
                      <span className="text-xs font-mono text-slate-500">v1.1.0</span>
                    </div>
                    <h5 className="text-sm font-bold text-white mb-2 tracking-tight">{asset.title}</h5>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {asset.description}
                    </p>
                    
                    {/* Interactive Dropdown Content Drawer */}
                    {isExpanded && (
                      <div className="my-4 pt-4 border-t border-slate-900 space-y-4 font-sans text-xs text-slate-300 bg-slate-950 rounded-lg p-3 border border-slate-800/50">
                        <div>
                          <h6 className="font-mono text-amber-400 font-semibold mb-2">{asset.content.section1.title}</h6>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-400">
                            {asset.content.section1.rules.map((rule, idx) => (
                              <li key={idx}>{rule}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h6 className="font-mono text-amber-400 font-semibold mb-2">{asset.content.section2.title}</h6>
                          <ul className="list-disc pl-4 space-y-1.5 text-slate-400">
                            {asset.content.section2.rules.map((rule, idx) => (
                              <li key={idx}>{rule}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <button 
                      onClick={() => toggleAsset(asset.id)}
                      className={`w-full py-2.5 font-medium text-xs rounded-lg border transition-all duration-200 tracking-wide uppercase ${
                        isExpanded 
                          ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                          : 'bg-slate-900 hover:bg-amber-500/10 text-slate-300 hover:text-amber-400 border-slate-800 hover:border-amber-500/30'
                      }`}
                    >
                      {isExpanded ? 'Collapse Blueprint' : 'Expand Survival Guide'}
                    </button>
                  </div>
                );
              })}
            </section>
          </div>

        </div>
      </main>

      {/* System Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-12 mt-12 border-t border-slate-900 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-slate-600">
          &copy; 2026 Mr. Oratile Mogotsi. All intellectual and logic assets reserved.
        </p>
        <div className="flex gap-6 text-xs font-mono text-slate-500">
          <span className="hover:text-emerald-400 cursor-pointer transition-colors">Vite + React Deployment</span>
          <span className="text-slate-800">|</span>
          <span className="hover:text-teal-400 cursor-pointer transition-colors">Tailwind CSS Pipeline</span>
        </div>
      </footer>
    </div>
  );
}