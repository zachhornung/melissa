import { useState } from "react";
import { Clock, Star, ExternalLink, Filter, ChevronRight, Globe } from "lucide-react";

const JOBS = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "Linear",
    location: "Worldwide · Async",
    pay: "$140K–$180K",
    duration: "Full-Time",
    shift: "Async friendly",
    specialty: "Design & Creative",
    urgency: "Hiring Now",
    rating: 4.9,
    reviews: 312,
    agency: "Linear Careers",
    bonuses: ["Equity", "Home Office Stipend"],
    featured: true,
  },
  {
    id: 2,
    title: "Staff Backend Engineer",
    company: "Stripe",
    location: "Americas / EMEA",
    pay: "$200K–$260K",
    duration: "Full-Time",
    shift: "Flex hours",
    specialty: "Engineering",
    urgency: "Starts Aug",
    rating: 4.9,
    reviews: 890,
    agency: "Stripe Jobs",
    bonuses: ["Relocation Help", "Co-working Budget", "Health Coverage"],
    featured: true,
  },
  {
    id: 3,
    title: "Content Marketing Lead",
    company: "Doist",
    location: "Worldwide",
    pay: "$95K–$120K",
    duration: "Full-Time",
    shift: "Async",
    specialty: "Marketing",
    urgency: "2 Openings",
    rating: 4.7,
    reviews: 167,
    agency: "Doist Careers",
    bonuses: ["Annual Retreat", "4-Day Week"],
    featured: false,
  },
  {
    id: 4,
    title: "Customer Support Manager",
    company: "Buffer",
    location: "Worldwide",
    pay: "$80K–$105K",
    duration: "Full-Time",
    shift: "Overlap 4hr",
    specialty: "Customer Support",
    urgency: "Hiring Now",
    rating: 4.9,
    reviews: 453,
    agency: "Buffer Jobs",
    bonuses: ["Profit Sharing", "Coworking Stipend", "Wellness Budget"],
    featured: true,
  },
  {
    id: 5,
    title: "Full-Stack Developer",
    company: "GitLab",
    location: "Worldwide",
    pay: "$115K–$150K",
    duration: "Full-Time",
    shift: "Fully Async",
    specialty: "Engineering",
    urgency: "Starts Sep 1",
    rating: 4.6,
    reviews: 732,
    agency: "GitLab Careers",
    bonuses: ["Home Office", "Equity"],
    featured: false,
  },
  {
    id: 6,
    title: "Brand Designer",
    company: "Automattic",
    location: "Worldwide",
    pay: "$90K–$130K",
    duration: "Full-Time",
    shift: "Async friendly",
    specialty: "Design & Creative",
    urgency: "1 Opening",
    rating: 4.8,
    reviews: 298,
    agency: "Automattic Jobs",
    bonuses: ["Co-working Budget", "Sabbatical"],
    featured: false,
  },
];

const FILTERS = ["All", "Engineering", "Design & Creative", "Marketing", "Customer Support"];

export function JobListings() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = activeFilter === "All"
    ? JOBS
    : JOBS.filter((j) => j.specialty === activeFilter);

  const visible = showAll ? filtered : filtered.slice(0, 4);

  return (
    <section className="py-20 bg-[#f5efe4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-2">
              Featured Roles
            </p>
            <h2
              className="text-[#3d3328]"
              style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
            >
              Top Remote Jobs
              <br />
              <span className="italic">From Anywhere</span>
            </h2>
          </div>
          <a href="#" className="flex items-center gap-1 text-sm text-[#a8714f] font-semibold hover:gap-2 transition-all">
            View all 18,200+ jobs <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex gap-2 flex-wrap mb-8">
          <Filter className="w-4 h-4 text-[#7a6a55] mt-1.5" />
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                activeFilter === f
                  ? "bg-[#3d3328] text-white border-[#3d3328]"
                  : "bg-white text-[#7a6a55] border-[#3d3328]/15 hover:border-[#3d3328] hover:text-[#3d3328]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {visible.map((job) => (
            <div
              key={job.id}
              className={`bg-white rounded-2xl p-6 border transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                job.featured ? "border-[#a8714f]/40 shadow-md" : "border-[#3d3328]/10"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {job.featured && (
                      <span className="text-xs bg-[#a8714f]/15 text-[#a8714f] px-2 py-0.5 rounded-full font-semibold">
                        Featured
                      </span>
                    )}
                    <span className="text-xs bg-[#c4a35a]/20 text-[#8c7335] px-2 py-0.5 rounded-full font-medium border border-[#c4a35a]/40">
                      {job.urgency}
                    </span>
                  </div>
                  <h3 className="text-[#3d3328] font-semibold text-base" style={{ fontFamily: "var(--font-display)" }}>
                    {job.title}
                  </h3>
                  <p className="text-sm text-[#7a6a55] mt-0.5">{job.company}</p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <div
                    className="text-[#3d3328]"
                    style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 700 }}
                  >
                    {job.pay}
                  </div>
                  <div className="text-xs text-[#7a6a55]">{job.duration}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-[#7a6a55] mb-4">
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {job.shift}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#c4a35a] text-[#c4a35a]" />
                  {job.rating} ({job.reviews})
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {job.bonuses.map((b) => (
                  <span key={b} className="text-xs bg-[#e8dec8] text-[#3d3328] px-2.5 py-1 rounded-full">
                    {b}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#3d3328]/10">
                <span className="text-xs text-[#7a6a55]">via {job.agency}</span>
                <a
                  href="#"
                  className="flex items-center gap-1 px-4 py-2 bg-[#3d3328] text-white rounded-lg text-sm font-medium hover:bg-[#5a4838] transition-colors"
                >
                  Apply Now <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {!showAll && filtered.length > 4 && (
          <div className="text-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-8 py-3 border-2 border-[#3d3328] text-[#3d3328] rounded-xl font-semibold hover:bg-[#3d3328] hover:text-white transition-all"
            >
              Show {filtered.length - 4} More Jobs
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
