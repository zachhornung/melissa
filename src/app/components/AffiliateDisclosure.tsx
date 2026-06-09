import { AlertCircle } from "lucide-react";
import { Link } from "react-router";

interface AffiliateDisclosureProps {
  compact?: boolean;
}

export function AffiliateDisclosure({ compact = false }: AffiliateDisclosureProps) {
  if (compact) {
    return (
      <div className="bg-[#ede4d1]/50 border border-[#a8714f]/20 rounded-lg px-4 py-2 mb-8">
        <p className="text-xs text-[#7a6a55]">
          <strong>Affiliate Disclosure:</strong> This page contains affiliate links. We may earn a commission when you book through our partners, at no extra cost to you.{" "}
          <Link to="/about#disclosure" className="text-[#a8714f] hover:underline">
            Learn more
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#ede4d1] border border-[#a8714f]/20 rounded-lg p-6 mb-8">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#a8714f] flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-[#3d3328] mb-2">Affiliate Disclosure</h3>
          <p className="text-sm text-[#7a6a55] leading-relaxed">
            This page contains affiliate links to products and services we recommend for digital nomads and remote workers.
            When you make a purchase or booking through our links, we may earn a commission at no additional cost to you.
            This helps us keep Nomad free and continue providing valuable resources.{" "}
            <Link to="/about#disclosure" className="text-[#a8714f] hover:underline font-medium">
              Read our full disclosure policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
