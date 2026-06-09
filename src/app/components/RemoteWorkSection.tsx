import { Wifi, Monitor, DollarSign, Heart, ArrowRight, ExternalLink } from "lucide-react";

const REMOTE_ROLES = [
  {
    title: "Senior Software Engineer",
    company: "Vercel",
    pay: "$160K–$210K",
    type: "Full-Time",
    tag: "Worldwide",
    openings: 12,
  },
  {
    title: "Product Manager, Growth",
    company: "Notion",
    pay: "$140K–$180K",
    type: "Full-Time",
    tag: "Americas / EMEA",
    openings: 7,
  },
  {
    title: "Technical Writer",
    company: "Render",
    pay: "$90K–$120K",
    type: "Full-Time",
    tag: "Async",
    openings: 23,
  },
  {
    title: "Lifecycle Marketing Lead",
    company: "Webflow",
    pay: "$110K–$140K",
    type: "Full-Time",
    tag: "Worldwide",
    openings: 5,
  },
];

const TOOLS = [
  {
    icon: <Monitor className="w-5 h-5" />,
    name: "LG 27\" 4K Monitor",
    use: "Home Office",
    link: "#",
    price: "$349",
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    name: "Eero Pro 6E Mesh WiFi",
    use: "Fast Connectivity",
    link: "#",
    price: "$229",
  },
  {
    icon: <Heart className="w-5 h-5" />,
    name: "Ergotron LX Arm",
    use: "Ergonomics",
    link: "#",
    price: "$159",
  },
  {
    icon: <DollarSign className="w-5 h-5" />,
    name: "QuickBooks Self-Employed",
    use: "Tax & Finance",
    link: "#",
    price: "$15/mo",
  },
];

export function RemoteWorkSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Remote jobs */}
          <div>
            <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
              Remote Roles
            </p>
            <h2
              className="text-[#3d3328] mb-4"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 }}
            >
              Work From Anywhere,
              <br />
              <span className="italic">On Your Terms</span>
            </h2>
            <p className="text-[#7a6a55] mb-8 leading-relaxed">
              Curated remote roles from companies that actually mean it — async-friendly,
              worldwide hiring, and built around freedom, not a desk.
            </p>

            <div className="space-y-3 mb-8">
              {REMOTE_ROLES.map((role) => (
                <a
                  key={role.title}
                  href="#"
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#a8714f]/40 hover:shadow-md transition-all group bg-[#f5efe4]"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-[#ede4d1] text-[#a8714f] px-2 py-0.5 rounded-full font-semibold">
                        {role.tag}
                      </span>
                      <span className="text-xs text-[#7a6a55]">{role.openings} openings</span>
                    </div>
                    <h4
                      className="text-[#3d3328] group-hover:text-[#a8714f] transition-colors truncate"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
                    >
                      {role.title}
                    </h4>
                    <p className="text-sm text-[#7a6a55] mt-0.5">{role.company} · {role.type}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className="text-[#3d3328]"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                    >
                      {role.pay}
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#a8714f] ml-auto mt-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#3d3328] text-white rounded-xl font-semibold hover:bg-[#5a4838] transition-colors"
            >
              Browse All Remote Roles <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right: Tools & setup */}
          <div>
            <div className="bg-[#3d3328] rounded-3xl p-8">
              <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-2">
                Affiliate Picks
              </p>
              <h3
                className="text-white mb-2"
                style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}
              >
                Build Your Perfect
                <br />
                Remote Setup
              </h3>
              <p className="text-white/60 text-sm mb-6">
                Everything you need to work efficiently from any apartment, café, or coworking space.
              </p>

              <div className="space-y-3 mb-6">
                {TOOLS.map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.link}
                    className="flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 transition-all group"
                  >
                    <div className="w-10 h-10 bg-[#a8714f]/20 text-[#a8714f] rounded-lg flex items-center justify-center shrink-0">
                      {tool.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white font-medium text-sm">{tool.name}</div>
                      <div className="text-white/50 text-xs">{tool.use}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div
                        className="text-white"
                        style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                      >
                        {tool.price}
                      </div>
                      <ExternalLink className="w-3 h-3 text-[#a8714f] ml-auto mt-0.5" />
                    </div>
                  </a>
                ))}
              </div>

              <div className="bg-[#a8714f]/10 border border-[#a8714f]/20 rounded-xl p-4">
                <p className="text-[#a8714f] text-xs font-semibold mb-1">💡 Pro Tip</p>
                <p className="text-white/70 text-xs leading-relaxed">
                  Working as a contractor abroad? Your home-office gear is often deductible.
                  Save receipts and chat with a nomad-friendly accountant.
                </p>
                <a href="#" className="text-[#a8714f] text-xs font-semibold mt-2 block hover:underline">
                  Find a Nomad CPA →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
