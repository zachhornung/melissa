import { Shield } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function InsuranceVisasPage() {
  const insuranceProviders = [
    {
      title: "SafetyWing",
      description: "Nomad Insurance designed specifically for remote workers and digital nomads. Coverage in 180+ countries with flexible monthly subscriptions.",
      rating: 4.6,
      reviewCount: 15000,
      price: "From $45.08/month",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.safetywing.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Most Popular",
      features: [
        "Coverage in 180+ countries",
        "Cancel anytime, no contracts",
        "Includes COVID-19 coverage",
      ],
    },
    {
      title: "World Nomads",
      description: "Comprehensive travel insurance with adventure sports coverage. Trusted by travelers for over 20 years.",
      rating: 4.4,
      reviewCount: 45000,
      price: "From $60/month",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.worldnomads.com/?affiliate=YOUR_AFFILIATE_ID",
      features: [
        "Adventure activity coverage",
        "Emergency medical & evacuation",
        "Extend coverage while traveling",
      ],
    },
    {
      title: "Heymondo",
      description: "Modern travel insurance with app-based claims and 24/7 medical assistance. Great for long-term travelers.",
      rating: 4.5,
      reviewCount: 8500,
      price: "From $55/month",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop",
      affiliateUrl: "https://heymondo.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Easy Claims",
      features: [
        "App-based claims process",
        "24/7 medical assistance",
        "COVID-19 & sports coverage",
      ],
    },
  ];

  const visaServices = [
    {
      title: "iVisa",
      description: "Fast and easy visa processing for 190+ countries. Get your travel visas online without visiting embassies.",
      rating: 4.3,
      reviewCount: 125000,
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.ivisa.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "190+ countries supported",
        "100% online process",
        "Expert visa assistance",
      ],
    },
    {
      title: "VisaHQ",
      description: "Professional visa and passport services with 20+ years of experience. Concierge service for complex visa requirements.",
      rating: 4.5,
      reviewCount: 35000,
      image: "https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.visahq.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Premium Service",
      features: [
        "Concierge visa service",
        "Document review & assistance",
        "Embassy relationships worldwide",
      ],
    },
    {
      title: "Atlas Visa",
      description: "Digital nomad visa specialists helping remote workers navigate long-term visa options worldwide.",
      rating: 4.6,
      reviewCount: 4200,
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.atlasvisa.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "Digital nomad visa experts",
        "Country comparison tool",
        "Step-by-step guidance",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Insurance & Visas"
        description="Stay protected and legal while working remotely around the world. Essential insurance coverage and visa services for digital nomads."
        icon={<Shield className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure />

        <div className="mb-16">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Travel & Health Insurance</h2>
            <p className="text-[#7a6a55] max-w-3xl">
              Protect yourself with comprehensive travel and health insurance designed for digital nomads.
              These providers understand the unique needs of location-independent workers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {insuranceProviders.map((provider, index) => (
              <AffiliateCard key={index} {...provider} />
            ))}
          </div>

          <div className="bg-[#ede4d1] rounded-xl p-8">
            <h3 className="text-xl font-bold text-[#3d3328] mb-4">What to Look for in Nomad Insurance</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#a8714f] font-bold">✓</span>
                <span className="text-[#7a6a55]">
                  <strong>International Coverage:</strong> Ensure coverage works in all countries you plan to visit
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#a8714f] font-bold">✓</span>
                <span className="text-[#7a6a55]">
                  <strong>Monthly Flexibility:</strong> Look for plans you can cancel or extend month-to-month
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#a8714f] font-bold">✓</span>
                <span className="text-[#7a6a55]">
                  <strong>Emergency Medical:</strong> High coverage limits for medical emergencies and evacuation
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#a8714f] font-bold">✓</span>
                <span className="text-[#7a6a55]">
                  <strong>Equipment Coverage:</strong> Protection for laptop, phone, and other essential work gear
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Visa Services & Assistance</h2>
            <p className="text-[#7a6a55] max-w-3xl">
              Navigate visa requirements with ease. These trusted services help digital nomads secure tourist visas,
              work permits, and digital nomad visas worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {visaServices.map((service, index) => (
              <AffiliateCard key={index} {...service} />
            ))}
          </div>

          <div className="bg-[#a8714f]/10 border border-[#a8714f]/20 rounded-xl p-8">
            <h3 className="text-xl font-bold text-[#3d3328] mb-4">Popular Digital Nomad Visa Countries</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-2">🇵🇹 Portugal</h4>
                <p className="text-sm text-[#7a6a55]">1-year D7 visa for remote workers with pathway to residency</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-2">🇪🇸 Spain</h4>
                <p className="text-sm text-[#7a6a55]">Digital Nomad Visa with 1-year validity, renewable up to 5 years</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-2">🇲🇽 Mexico</h4>
                <p className="text-sm text-[#7a6a55]">Temporary Resident Visa, ideal for remote workers in North America</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-2">🇹🇭 Thailand</h4>
                <p className="text-sm text-[#7a6a55]">Long-Term Resident (LTR) visa for remote workers and professionals</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-2">🇬🇪 Georgia</h4>
                <p className="text-sm text-[#7a6a55]">Remotely from Georgia program, 1-year visa for remote employees</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#3d3328] mb-2">🇨🇷 Costa Rica</h4>
                <p className="text-sm text-[#7a6a55]">Rentista visa with 2-year validity for remote income earners</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
