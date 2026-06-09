import { Users } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function GroupToursPage() {
  const tours = [
    {
      title: "Lisbon Food & Wine Walking Tour",
      description: "Join a small group to taste Portuguese wines, cheeses, and traditional pastéis de nata. Meet fellow food lovers.",
      rating: 4.8,
      reviewCount: 5600,
      price: "$75",
      image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/lisbon-food-tour?partner_id=YOUR_AFFILIATE_ID",
      badge: "Small Group",
      features: [
        "Max 12 people",
        "3 hours duration",
        "8+ food tastings included",
      ],
    },
    {
      title: "Bali Ubud Highlights Day Tour",
      description: "Explore rice terraces, temples, waterfalls, and coffee plantations with a local guide and small international group.",
      rating: 4.7,
      reviewCount: 12000,
      price: "$45",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/bali-ubud-tour?pid=YOUR_AFFILIATE_ID",
      badge: "Popular",
      features: [
        "Full day tour (10 hours)",
        "Hotel pickup included",
        "Traditional lunch",
      ],
    },
    {
      title: "Berlin Third Reich & Cold War Tour",
      description: "Walk through history with an expert guide. Perfect for history buffs and solo travelers looking to connect.",
      rating: 4.9,
      reviewCount: 8900,
      price: "$19",
      image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/berlin-history-tour?partner_id=YOUR_AFFILIATE_ID",
      badge: "Top Rated",
      features: [
        "4-hour walking tour",
        "Expert historian guide",
        "Free cancellation",
      ],
    },
    {
      title: "Chiang Mai Cooking Class & Market Visit",
      description: "Learn to cook authentic Thai dishes with other food enthusiasts. Includes market tour and recipe booklet.",
      rating: 4.8,
      reviewCount: 6700,
      price: "$32",
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/chiang-mai-cooking?pid=YOUR_AFFILIATE_ID",
      features: [
        "Half-day class (5 hours)",
        "Cook 5-7 dishes",
        "Take home recipes",
      ],
    },
    {
      title: "Porto Wine Cellar Tour with Tastings",
      description: "Visit famous Port wine cellars in Vila Nova de Gaia. Includes 3 cellars and 9+ wine tastings.",
      rating: 4.7,
      reviewCount: 4300,
      price: "$89",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/porto-wine-tour?partner_id=YOUR_AFFILIATE_ID",
      features: [
        "4 hours duration",
        "3 cellar visits",
        "9+ wine tastings",
      ],
    },
    {
      title: "Medellín Comuna 13 Street Art Tour",
      description: "Discover Medellín's transformation through incredible street art. Hear local stories from community guides.",
      rating: 4.9,
      reviewCount: 3800,
      price: "$25",
      image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/medellin-comuna-13?pid=YOUR_AFFILIATE_ID",
      badge: "Community Led",
      features: [
        "3-hour tour",
        "Local community guide",
        "Metro tickets included",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Group Tours"
        description="Meet fellow travelers and locals while exploring with expert guides. Small group tours perfect for solo nomads looking to connect."
        icon={<Users className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure compact />

        <div className="bg-[#a8714f]/10 border border-[#a8714f]/20 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-[#3d3328] mb-2">Why Group Tours are Great for Digital Nomads</h3>
          <p className="text-sm text-[#7a6a55]">
            Combat solo travel loneliness while gaining local insights from expert guides. Many digital nomads use group
            tours as a way to network, make friends, and discover hidden gems they'd miss exploring alone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <AffiliateCard key={index} {...tour} />
          ))}
        </div>

        <div className="mt-16 bg-[#ede4d1] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">Group Tour Tips for Solo Nomads</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Look for "Solo Traveler Friendly"</h4>
              <p className="text-sm text-[#7a6a55]">
                Many tours specifically welcome solo travelers with no single supplement fees. Perfect for meeting
                like-minded nomads.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Small Group = Better Connections</h4>
              <p className="text-sm text-[#7a6a55]">
                Tours with max 8-12 people foster better conversations and friendships than large coach tours with 40+
                participants.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Food Tours are Social Gold</h4>
              <p className="text-sm text-[#7a6a55]">
                Food and cooking experiences naturally bring people together. Great icebreakers for meeting other
                travelers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Morning Tours = Productive Afternoons</h4>
              <p className="text-sm text-[#7a6a55]">
                Book morning group tours so you can work in the afternoon without guilt. Best of both worlds for work-life
                balance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
