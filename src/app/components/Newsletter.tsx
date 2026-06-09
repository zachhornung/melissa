import { useState } from "react";
import { Mail, CheckCircle, Zap } from "lucide-react";

const PERKS = [
  "Weekly hand-picked remote roles",
  "Exclusive affiliate deals and discount codes",
  "Accommodation drops in nomad-favorite cities",
  "Insurance, tours, and coworking tips",
];

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-20 bg-[#3d3328] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#a8714f]/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#c4a35a]/8 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#a8714f]/15 border border-[#a8714f]/30 rounded-full mb-6">
          <Zap className="w-3.5 h-3.5 text-[#a8714f]" />
          <span className="text-[#a8714f] text-xs font-medium uppercase tracking-wide">
            Free weekly newsletter
          </span>
        </div>

        <h2
          className="text-white mb-4"
          style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
        >
          The Best Remote Roles
          <br />
          <span className="text-[#a8714f] italic">Delivered Every Monday</span>
        </h2>

        <p className="text-white/60 mb-8 max-w-xl mx-auto">
          Join 50,000+ nomads who get curated job alerts, accommodation finds,
          and gear deals straight to their inbox — zero fluff.
        </p>

        {/* Perks */}
        <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto mb-10 text-left">
          {PERKS.map((perk) => (
            <div key={perk} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#a8714f] shrink-0" />
              <span className="text-white/70 text-sm">{perk}</span>
            </div>
          ))}
        </div>

        {submitted ? (
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-[#a8714f]/20 border border-[#a8714f]/40 rounded-2xl">
            <CheckCircle className="w-6 h-6 text-[#a8714f]" />
            <div className="text-left">
              <div className="text-white font-semibold">You're on the list!</div>
              <div className="text-white/60 text-sm">Check your inbox for a welcome email.</div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-10 pr-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 text-sm outline-none focus:border-[#a8714f] transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-[#a8714f] text-[#3d3328] rounded-xl font-semibold text-sm hover:bg-[#b9825d] transition-colors shrink-0"
            >
              Subscribe Free
            </button>
          </form>
        )}

        <p className="text-white/30 text-xs mt-4">
          No spam. Unsubscribe anytime. Your data stays private.
        </p>
      </div>
    </section>
  );
}
