import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Melissa Torres",
    role: "Senior Designer · 4 years remote",
    avatar: "MT",
    color: "#a8714f",
    rating: 5,
    quote:
      "Nomad changed how I plan moves. I landed a worldwide role and a beautiful long-stay in Lisbon within a week. The accommodations partners saved me hours of stress.",
    location: "Currently: Lisbon, Portugal",
  },
  {
    name: "James Okafor",
    role: "Backend Engineer · Remote since 2022",
    avatar: "JO",
    color: "#c4a35a",
    rating: 5,
    quote:
      "The job board is actually curated — no spam, no expired listings. Plus the insurance guide finally helped me pick a plan that covers me across borders.",
    location: "Currently: Mexico City, MX",
  },
  {
    name: "Priya Nair",
    role: "Content Lead · 6 years traveling",
    avatar: "PN",
    color: "#6b7a4a",
    rating: 5,
    quote:
      "The gear recommendations are legit. I've burned out on cheap luggage, and the Peak Design pack here has survived 14 countries. Tours section is gold for weekend trips.",
    location: "Currently: Canggu, Bali",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
            Community Stories
          </p>
          <h2
            className="text-[#3d3328]"
            style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
          >
            Nomads Who Found Their
            <span className="italic"> Next Chapter</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="relative p-8 rounded-2xl border border-gray-100 bg-[#f5efe4] hover:shadow-lg transition-all"
            >
              <Quote
                className="absolute top-6 right-6 w-8 h-8 opacity-10"
                style={{ color: t.color }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <blockquote
                className="text-[#3d3328] mb-6 leading-relaxed"
                style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontStyle: "italic" }}
              >
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ backgroundColor: t.color, fontFamily: "var(--font-mono)" }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    className="text-[#3d3328] font-semibold text-sm"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-[#7a6a55] text-xs">{t.role}</div>
                  <div className="text-[#a8714f] text-xs mt-0.5">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust metrics */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: "50,000+", label: "Nomads Helped" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "120+", label: "Countries Covered" },
            { value: "0", label: "Spam or Junk Emails" },
          ].map((m) => (
            <div key={m.label}>
              <div
                className="text-[#3d3328]"
                style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700 }}
              >
                {m.value}
              </div>
              <div className="text-[#7a6a55] text-sm mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
