import { useState } from "react";
import { Search, MapPin, Briefcase, TrendingUp, Compass } from "lucide-react";

const STATS = [
  { value: "18,200+", label: "Remote Roles" },
  { value: "120+", label: "Countries" },
  { value: "950+", label: "Coworking Spaces" },
  { value: "4.9★", label: "Member Rating" },
];

const CATEGORIES = [
  "Engineering", "Design & Creative", "Product", "Marketing",
  "Customer Support", "Writing", "Operations", "Sales",
];

export function Hero() {
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [tab, setTab] = useState<"jobs" | "stay">("jobs");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#3d3328]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=1600&h=900&fit=crop&auto=format"
          alt="City skyline at dusk"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#3d3328] via-[#3d3328]/90 to-[#5a4838]/80" />
      </div>

      {/* Accent glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#a8714f]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#c4a35a]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#a8714f]/15 border border-[#a8714f]/30 rounded-full mb-6">
            <TrendingUp className="w-3.5 h-3.5 text-[#a8714f]" />
            <span className="text-[#a8714f] text-xs font-medium tracking-wide uppercase">
              2,400+ new remote roles this week
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-white mb-6 leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Work From Anywhere.
            <br />
            <span className="text-[#a8714f]">Live Everywhere.</span>
          </h1>

          <p className="text-white/70 text-lg mb-10 max-w-xl leading-relaxed">
            Remote jobs, long-stay accommodations, coworking spaces, insurance,
            and tours — everything you need to build a life on the move.
          </p>

          {/* Tab switcher */}
          <div className="flex gap-1 bg-white/10 p-1 rounded-xl w-fit mb-6">
            <button
              onClick={() => setTab("jobs")}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === "jobs"
                  ? "bg-white text-[#3d3328]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Briefcase className="w-4 h-4 inline mr-2" />
              Remote Jobs
            </button>
            <button
              onClick={() => setTab("stay")}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === "stay"
                  ? "bg-white text-[#3d3328]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Compass className="w-4 h-4 inline mr-2" />
              Places to Stay
            </button>
          </div>

          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3 bg-white rounded-2xl p-3 shadow-2xl shadow-black/30 max-w-2xl mb-12">
            {tab === "jobs" ? (
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex-1 px-4 py-3 text-[#3d3328] bg-transparent text-sm outline-none border-r border-gray-200"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <option value="">All Categories</option>
                {CATEGORIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                placeholder="Coworking, apartment, co-living..."
                className="flex-1 px-4 py-3 text-[#3d3328] bg-transparent text-sm outline-none border-r border-gray-200 placeholder-gray-400"
              />
            )}
            <div className="flex items-center gap-2 flex-1 px-4">
              <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Lisbon, Bali, Mexico City..."
                className="w-full text-sm text-[#3d3328] bg-transparent outline-none placeholder-gray-400"
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-[#3d3328] text-white rounded-xl text-sm font-semibold hover:bg-[#5a4838] transition-colors shrink-0">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-white"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.6rem",
                    fontWeight: 700,
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 text-xs">
        <span>Scroll to explore</span>
        <div className="w-0.5 h-8 bg-white/20 rounded-full" />
      </div>
    </section>
  );
}
