import { Shield, Check, Globe, Heart, Plane, ExternalLink } from "lucide-react";

const PLANS = [
  {
    name: "SafetyWing Nomad Insurance",
    type: "Travel Medical",
    price: "from $45/mo",
    best: "Best Overall",
    icon: <Globe className="w-5 h-5" />,
    perks: [
      "Covers 180+ countries",
      "Auto-renews monthly",
      "Includes Covid coverage",
      "No upfront medical costs",
    ],
    accent: "#a8714f",
  },
  {
    name: "Genki Explorer",
    type: "Long-Term Health",
    price: "from $84/mo",
    best: "Best for Long-Term",
    icon: <Heart className="w-5 h-5" />,
    perks: [
      "Full health insurance",
      "Mental health included",
      "No deductible option",
      "Worldwide direct billing",
    ],
    accent: "#6b7a4a",
  },
  {
    name: "World Nomads Explorer",
    type: "Travel + Gear",
    price: "from $65/trip",
    best: "Best for Adventure",
    icon: <Plane className="w-5 h-5" />,
    perks: [
      "Covers 200+ adventures",
      "Laptop & camera coverage",
      "Trip cancellation",
      "Buy mid-trip",
    ],
    accent: "#c4a35a",
  },
];

export function InsuranceSection() {
  return (
    <section className="py-20 bg-[#ede4d1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
            Insurance
          </p>
          <h2
            className="text-[#3d3328] mb-4"
            style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
          >
            Coverage That Crosses
            <br />
            <span className="italic">Borders With You</span>
          </h2>
          <p className="text-[#7a6a55] max-w-xl mx-auto">
            Health, travel, and gear protection built for people who don't have a
            single home address. Vetted, comparable, nomad-tested.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="bg-white rounded-2xl p-7 border border-[#3d3328]/10 hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: plan.accent }}
              />
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                  style={{ backgroundColor: plan.accent }}
                >
                  {plan.icon}
                </div>
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{
                    backgroundColor: `${plan.accent}20`,
                    color: plan.accent,
                  }}
                >
                  {plan.best}
                </span>
              </div>

              <p className="text-xs text-[#7a6a55] uppercase tracking-wide mb-1">{plan.type}</p>
              <h3
                className="text-[#3d3328] mb-2"
                style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.15rem" }}
              >
                {plan.name}
              </h3>
              <p
                className="text-[#3d3328] mb-6"
                style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.5rem" }}
              >
                {plan.price}
              </p>

              <ul className="space-y-2.5 mb-6">
                {plan.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-[#3d3328]">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: plan.accent }} />
                    {p}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: plan.accent }}
              >
                Get a Quote <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white rounded-2xl border border-[#3d3328]/10 p-5 flex items-start gap-3 max-w-3xl mx-auto">
          <Shield className="w-5 h-5 text-[#a8714f] shrink-0 mt-0.5" />
          <p className="text-[#7a6a55] text-sm leading-relaxed">
            <strong className="text-[#3d3328]">Not insurance advice.</strong> We earn affiliate
            commissions if you sign up through our links — at no extra cost. We only feature plans we'd
            actually use ourselves.
          </p>
        </div>
      </div>
    </section>
  );
}
