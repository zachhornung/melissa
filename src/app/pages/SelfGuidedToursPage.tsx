import { Map } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function SelfGuidedToursPage() {
  const tours = [
    {
      title: "Rome Audio Walking Tour",
      description: "Explore ancient Rome at your own pace with expert audio commentary. Visit the Colosseum, Forum, and Palatine Hill.",
      rating: 4.7,
      reviewCount: 8500,
      price: "$15",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/rome-audio-tour?partner_id=YOUR_AFFILIATE_ID",
      features: [
        "2-3 hour flexible duration",
        "Audio in 8 languages",
        "Offline map included",
      ],
    },
    {
      title: "Paris Self-Guided Bike Tour",
      description: "Discover Paris by bike with a GPS-enabled app. See the Eiffel Tower, Louvre, and hidden neighborhoods.",
      rating: 4.6,
      reviewCount: 6200,
      price: "$29",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/paris-bike-tour?partner_id=YOUR_AFFILIATE_ID",
      badge: "Popular",
      features: [
        "4-6 hour flexible route",
        "E-bike option available",
        "Stop whenever you want",
      ],
    },
    {
      title: "Barcelona Gothic Quarter Game",
      description: "Interactive scavenger hunt through Barcelona's medieval streets. Solve puzzles and discover hidden gems.",
      rating: 4.5,
      reviewCount: 3400,
      price: "$12",
      image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/barcelona-scavenger-hunt?pid=YOUR_AFFILIATE_ID",
      features: [
        "2-4 hours at your pace",
        "Perfect for groups",
        "Smartphone game format",
      ],
    },
    {
      title: "London Museum Pass + Audio Guide",
      description: "Visit 80+ London attractions with one pass. Includes audio guides and fast-track entry.",
      rating: 4.8,
      reviewCount: 15000,
      price: "From $95",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/london-pass?partner_id=YOUR_AFFILIATE_ID",
      badge: "Best Value",
      features: [
        "1, 2, 3, or 6-day passes",
        "80+ top attractions",
        "Skip the line access",
      ],
    },
    {
      title: "Tokyo Food Tour App",
      description: "Self-guided culinary adventure through Tokyo's best neighborhoods. Sample 10+ authentic dishes.",
      rating: 4.6,
      reviewCount: 2800,
      price: "$39",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/tokyo-food-tour?partner_id=YOUR_AFFILIATE_ID",
      features: [
        "3-4 hour food journey",
        "10+ food vouchers included",
        "Vegetarian options",
      ],
    },
    {
      title: "New York Street Art Walk",
      description: "Discover Brooklyn and Lower Manhattan street art with an interactive audio guide and map.",
      rating: 4.4,
      reviewCount: 1900,
      price: "$18",
      image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/new-york-street-art?pid=YOUR_AFFILIATE_ID",
      features: [
        "2-3 hours flexible",
        "Updated monthly",
        "Photography tips included",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Self-Guided Tours"
        description="Explore at your own pace with audio guides, interactive apps, and flexible itineraries. Perfect for remote workers who need schedule flexibility."
        icon={<Map className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure compact />

        <div className="bg-[#a8714f]/10 border border-[#a8714f]/20 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-[#3d3328] mb-2">Why Self-Guided Tours are Perfect for Nomads</h3>
          <p className="text-sm text-[#7a6a55]">
            Start and stop whenever you want, work during the day and explore in the evening, or pause for an unexpected
            video call. Self-guided experiences give you the freedom to sightsee on your own schedule.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <AffiliateCard key={index} {...tour} />
          ))}
        </div>

        <div className="mt-16 bg-[#ede4d1] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">Top Cities for Self-Guided Exploration</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇮🇹 Rome & Florence</h4>
              <p className="text-sm text-[#7a6a55]">Incredible history at every corner with excellent audio tour options</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇫🇷 Paris</h4>
              <p className="text-sm text-[#7a6a55]">Museum passes and walking routes make Paris perfect for independent exploration</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇬🇧 London</h4>
              <p className="text-sm text-[#7a6a55]">Extensive pass programs and walkable neighborhoods ideal for self-guided tours</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇯🇵 Tokyo & Kyoto</h4>
              <p className="text-sm text-[#7a6a55]">Food tours and cultural experiences with flexible timing and great apps</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇪🇸 Barcelona</h4>
              <p className="text-sm text-[#7a6a55]">Interactive games and scavenger hunts through historic neighborhoods</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇺🇸 New York</h4>
              <p className="text-sm text-[#7a6a55]">Street art, food tours, and neighborhood walks with downloadable guides</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
