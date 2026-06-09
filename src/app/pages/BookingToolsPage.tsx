import { Calendar } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function BookingToolsPage() {
  const tools = [
    {
      title: "Skyscanner",
      description: "Compare millions of flights, hotels, and car rentals. Price alerts and flexible date search help you find the cheapest options.",
      rating: 4.6,
      reviewCount: 250000,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.skyscanner.com/?associateid=YOUR_AFFILIATE_ID",
      badge: "Best for Flights",
      features: [
        "Compare 1,200+ airlines",
        "Price alerts",
        "'Everywhere' search feature",
      ],
    },
    {
      title: "Google Flights",
      description: "Powerful flight search with price tracking and flexible dates. See price trends and get notified when fares drop.",
      rating: 4.7,
      reviewCount: 500000,
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.google.com/flights",
      badge: "Price Tracking",
      features: [
        "Price trend graphs",
        "Flexible date search",
        "Multi-city bookings",
      ],
    },
    {
      title: "Hopper",
      description: "AI-powered predictions tell you when to book flights and hotels. Save up to 40% by booking at the right time.",
      rating: 4.5,
      reviewCount: 180000,
      price: "Free (Premium $50/year)",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.hopper.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "Price prediction AI",
        "Freeze prices for 7 days",
        "Cancellation protection",
      ],
    },
    {
      title: "Ewise (formerly TransferWise)",
      description: "Save money on international transfers and currency exchange. Multi-currency account perfect for receiving payments as a nomad.",
      rating: 4.8,
      reviewCount: 320000,
      image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&auto=format&fit=crop",
      affiliateUrl: "https://wise.com/invite/YOUR_AFFILIATE_CODE",
      badge: "Essential",
      features: [
        "Real exchange rates",
        "Multi-currency account",
        "Debit card for 50+ currencies",
      ],
    },
    {
      title: "Revolut",
      description: "Digital banking for travelers. Exchange 30+ currencies at interbank rates, no foreign transaction fees, and instant notifications.",
      rating: 4.6,
      reviewCount: 450000,
      price: "Free (Premium from $7.99/month)",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&auto=format&fit=crop",
      affiliateUrl: "https://revolut.com/referral/YOUR_REFERRAL_CODE",
      features: [
        "30+ currencies",
        "No FX fees",
        "Crypto trading built-in",
      ],
    },
    {
      title: "Trail Wallet",
      description: "Simple expense tracking designed for travelers. Set daily budgets and track spending across multiple currencies.",
      rating: 4.4,
      reviewCount: 8500,
      price: "$5.99 one-time",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.trail-wallet.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "Daily budget tracking",
        "Multi-currency support",
        "Offline mode",
      ],
    },
    {
      title: "NomadList",
      description: "Research and compare 1,500+ cities for digital nomads. See cost of living, internet speed, weather, and safety scores.",
      rating: 4.7,
      reviewCount: 12000,
      price: "$99 lifetime",
      image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&auto=format&fit=crop",
      affiliateUrl: "https://nomadlist.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Community Favorite",
      features: [
        "1,500+ cities compared",
        "Cost of living data",
        "Nomad community access",
      ],
    },
    {
      title: "Rome2Rio",
      description: "Discover how to get anywhere by plane, train, bus, ferry, or car. Compare routes, prices, and travel times.",
      rating: 4.5,
      reviewCount: 95000,
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.rome2rio.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "Multi-modal search",
        "Compare all transport types",
        "Booking links included",
      ],
    },
    {
      title: "TrustedHousesitters",
      description: "Free accommodation worldwide by looking after pets and homes. Save thousands on housing costs while traveling.",
      rating: 4.6,
      reviewCount: 28000,
      price: "From $129/year",
      image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.trustedhousesitters.com/refer/YOUR_REFERRAL_CODE",
      features: [
        "Free accommodation",
        "Verified homeowners",
        "Global opportunities",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Booking & Budgeting Tools"
        description="Essential apps and services to save money, track expenses, and book smarter as a digital nomad. The tools every experienced nomad uses."
        icon={<Calendar className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure />

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Essential Tools for Smart Nomads</h2>
          <p className="text-[#7a6a55] max-w-3xl">
            These tools help you find the best deals, manage money across currencies, track expenses, and plan your travels
            efficiently. Most experienced nomads use a combination of 5-7 of these apps daily.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {tools.map((tool, index) => (
            <AffiliateCard key={index} {...tool} />
          ))}
        </div>

        <div className="bg-[#ede4d1] rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">Money-Saving Strategies</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🔔 Set Price Alerts</h4>
              <p className="text-sm text-[#7a6a55]">
                Use Skyscanner, Google Flights, and Hopper to track prices for your next destination. Book when prices
                drop, not when you're desperate. Save 30-50% on average.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">💳 Multi-Currency Accounts</h4>
              <p className="text-sm text-[#7a6a55]">
                Wise and Revolut save you 2-4% on every transaction abroad. That's $200-400 saved per $10k spent. Get
                both and compare rates for large transfers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">📅 Be Flexible with Dates</h4>
              <p className="text-sm text-[#7a6a55]">
                Flying Tuesday-Wednesday can be 40% cheaper than Friday-Sunday. Use flexible date search to find the
                cheapest week to travel, then plan your month around it.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🏠 House Sitting Saves Big</h4>
              <p className="text-sm text-[#7a6a55]">
                TrustedHousesitters pays for itself after just 1-2 sits. Some nomads live rent-free 6-9 months per year
                by house sitting. Plus, you get furry friends!
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">📊 Track Everything</h4>
              <p className="text-sm text-[#7a6a55]">
                Trail Wallet or Toshl help you see where money actually goes. Most nomads are shocked to discover they
                spend 40% on eating out. Awareness enables better choices.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🌍 Slow Travel Saves Money</h4>
              <p className="text-sm text-[#7a6a55]">
                Staying 1-3 months in each place (vs. 1 week) cuts your per-day costs by 50%. Monthly Airbnb discounts,
                local grocery shopping, and no constant transit fees add up.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#a8714f]/20 rounded-xl p-8">
          <h3 className="text-xl font-bold text-[#3d3328] mb-4">Monthly Budget Benchmarks by Destination</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#e8dec8]">
                  <th className="text-left py-3 px-4 font-semibold text-[#3d3328]">Destination</th>
                  <th className="text-left py-3 px-4 font-semibold text-[#3d3328]">Budget</th>
                  <th className="text-left py-3 px-4 font-semibold text-[#3d3328]">Moderate</th>
                  <th className="text-left py-3 px-4 font-semibold text-[#3d3328]">Comfortable</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8dec8]/50">
                  <td className="py-3 px-4 text-[#7a6a55]">Chiang Mai, Thailand</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$800</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,200</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,800</td>
                </tr>
                <tr className="border-b border-[#e8dec8]/50">
                  <td className="py-3 px-4 text-[#7a6a55]">Medellín, Colombia</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,000</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,500</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$2,200</td>
                </tr>
                <tr className="border-b border-[#e8dec8]/50">
                  <td className="py-3 px-4 text-[#7a6a55]">Lisbon, Portugal</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,500</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$2,200</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$3,200</td>
                </tr>
                <tr className="border-b border-[#e8dec8]/50">
                  <td className="py-3 px-4 text-[#7a6a55]">Bali, Indonesia</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,000</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,600</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$2,500</td>
                </tr>
                <tr className="border-b border-[#e8dec8]/50">
                  <td className="py-3 px-4 text-[#7a6a55]">Mexico City, Mexico</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,200</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,800</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$2,800</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-[#7a6a55]">Barcelona, Spain</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$1,800</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$2,600</td>
                  <td className="py-3 px-4 text-[#7a6a55]">$3,800</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#7a6a55] mt-4">
            * Estimates include accommodation, food, coworking, and local transport. Excludes flights, travel insurance,
            and tours.
          </p>
        </div>
      </div>
    </div>
  );
}
