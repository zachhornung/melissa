import { MapPin } from "lucide-react";
import { PageHeader } from "../components/PageHeader";

export function RemoteWorkItinerariesPage() {
  const itineraries = [
    {
      title: "Southeast Asia Circuit (3 Months)",
      duration: "90 days",
      cost: "$3,600 - $5,400",
      stops: ["Bangkok (2 weeks)", "Chiang Mai (4 weeks)", "Bali (6 weeks)", "Ho Chi Minh City (2 weeks)"],
      description:
        "The classic digital nomad route through Southeast Asia. Low cost of living, excellent coworking, and vibrant nomad communities.",
      highlights: [
        "Cost of living: $1,200-1,800/month",
        "Strong nomad communities",
        "Amazing food scene",
        "Reliable internet",
      ],
    },
    {
      title: "European Summer (3 Months)",
      duration: "90 days",
      cost: "$6,300 - $9,000",
      stops: ["Lisbon (4 weeks)", "Barcelona (3 weeks)", "Split, Croatia (2 weeks)", "Athens (3 weeks)"],
      description:
        "Experience European culture while maintaining productivity. Perfect for summer when weather is ideal and cities are vibrant.",
      highlights: [
        "Schengen visa allows 90 days",
        "Excellent public transport",
        "Rich history and culture",
        "Strong WiFi infrastructure",
      ],
    },
    {
      title: "Latin America Adventure (6 Months)",
      duration: "180 days",
      cost: "$8,400 - $12,000",
      stops: [
        "Mexico City (6 weeks)",
        "Playa del Carmen (3 weeks)",
        "Medellín (6 weeks)",
        "Buenos Aires (4 weeks)",
        "Lima (3 weeks)",
      ],
      description:
        "Extended Latin American journey with perfect time zone overlap for US remote workers. Amazing food, culture, and affordability.",
      highlights: [
        "US time zone friendly",
        "Lower cost of living",
        "Incredible food culture",
        "Growing nomad hubs",
      ],
    },
    {
      title: "East Coast USA + Europe (4 Months)",
      duration: "120 days",
      cost: "$12,000 - $16,000",
      stops: ["Miami (3 weeks)", "New York (4 weeks)", "Lisbon (5 weeks)", "Barcelona (4 weeks)"],
      description:
        "Higher-end itinerary mixing US cities with European culture. Best for those needing strong infrastructure and stable connectivity.",
      highlights: [
        "Premium coworking spaces",
        "Excellent infrastructure",
        "Easy US bank access",
        "Multiple time zones covered",
      ],
    },
  ];

  const tips = [
    {
      icon: "🕐",
      title: "Time Zone Management",
      description:
        "Stay within 3-5 hours of your company's time zone for the first 6 months. Makes meetings manageable and prevents burnout.",
    },
    {
      icon: "📅",
      title: "Slow Travel Saves Money",
      description:
        "Spend 3-6 weeks minimum in each location. You'll save on accommodation (monthly discounts), reduce transit costs, and actually enjoy each place.",
    },
    {
      icon: "🏢",
      title: "Research Coworking First",
      description:
        "Check CoworkingMap and Google reviews before arriving. Quality coworking with fast WiFi and quiet zones is non-negotiable for productive work.",
    },
    {
      icon: "🏠",
      title: "Book First Month, Then Extend",
      description:
        "Book your first month before arriving, then extend if you love it or move to a better spot. Don't lock yourself into long leases sight-unseen.",
    },
    {
      icon: "✈️",
      title: "Budget 15-20% for Flights",
      description:
        "Set aside $300-500/month for flights between destinations. Last-minute bookings add up, so track flights and book early when possible.",
    },
    {
      icon: "🌐",
      title: "Have a Backup WiFi Plan",
      description:
        "Invest in a portable hotspot or international eSIM data plan. When accommodation WiFi fails, your backup saves the day (and your job).",
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Remote Work Itineraries"
        description="Proven travel routes designed for digital nomads. Real itineraries with budgets, timing, and logistics planned for productive remote work."
        icon={<MapPin className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#a8714f]/10 border border-[#a8714f]/20 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-[#3d3328] mb-2">About These Itineraries</h3>
          <p className="text-sm text-[#7a6a55]">
            These routes are designed by experienced nomads who've worked remotely while traveling these exact paths.
            Budgets include accommodation, coworking, food, and local transport—but not flights, tours, or insurance.
            Expect to add 20-30% for those extras.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {itineraries.map((itinerary, index) => (
            <div key={index} className="bg-white rounded-xl border border-[#e8dec8] overflow-hidden">
              <div className="bg-[#3d3328] text-white p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                    {itinerary.title}
                  </h3>
                  <div className="text-right">
                    <div className="text-sm text-white/70">Total Budget</div>
                    <div className="text-lg font-semibold text-[#c4a35a]">{itinerary.cost}</div>
                  </div>
                </div>
                <div className="text-sm text-white/80">{itinerary.duration} • {itinerary.stops.length} stops</div>
              </div>

              <div className="p-6">
                <p className="text-[#7a6a55] mb-6">{itinerary.description}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-[#3d3328] mb-3">Route & Timeline</h4>
                  <div className="flex flex-wrap gap-2">
                    {itinerary.stops.map((stop, stopIndex) => (
                      <div key={stopIndex} className="flex items-center gap-2">
                        <div className="bg-[#ede4d1] px-4 py-2 rounded-lg text-sm text-[#3d3328]">{stop}</div>
                        {stopIndex < itinerary.stops.length - 1 && (
                          <span className="text-[#a8714f]">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[#3d3328] mb-3">Key Highlights</h4>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {itinerary.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-2 text-sm text-[#7a6a55]">
                        <span className="text-[#a8714f] mt-0.5">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#ede4d1] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">Essential Itinerary Planning Tips</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tips.map((tip, index) => (
              <div key={index}>
                <div className="text-3xl mb-2">{tip.icon}</div>
                <h4 className="font-semibold text-[#3d3328] mb-2">{tip.title}</h4>
                <p className="text-sm text-[#7a6a55]">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-white border border-[#a8714f]/20 rounded-xl p-8">
          <h3 className="text-xl font-bold text-[#3d3328] mb-4">Building Your Custom Itinerary</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#a8714f] text-white flex items-center justify-center font-semibold flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-1">Assess Your Time Zone Needs</h4>
                <p className="text-sm text-[#7a6a55]">
                  If your team is in San Francisco, stay in the Americas or Western Europe. Tokyo-based? Asia is your
                  playground. Time zone overlap with your team is crucial.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#a8714f] text-white flex items-center justify-center font-semibold flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-1">Pick 3-5 Base Cities</h4>
                <p className="text-sm text-[#7a6a55]">
                  Don't hop every week. Choose 3-5 cities and spend 3-6 weeks in each. You'll save money, be more
                  productive, and actually experience each place instead of living out of a suitcase.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#a8714f] text-white flex items-center justify-center font-semibold flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-1">Research Visa Requirements Early</h4>
                <p className="text-sm text-[#7a6a55]">
                  Most countries offer 30-90 day tourist visas. Check requirements 2-3 months ahead. Some countries
                  require advance applications, others offer visa on arrival. Plan accordingly.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#a8714f] text-white flex items-center justify-center font-semibold flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-1">Budget for the Unexpected</h4>
                <p className="text-sm text-[#7a6a55]">
                  Add 20% buffer to your budget. Flights get more expensive, you'll want to do tours, equipment breaks.
                  Better to return with extra money than run out mid-trip.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
