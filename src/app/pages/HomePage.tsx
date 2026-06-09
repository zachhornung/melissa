import { Hero } from "../components/Hero";
import { JobListings } from "../components/JobListings";
import { RemoteWorkSection } from "../components/RemoteWorkSection";
import { HousingSection } from "../components/HousingSection";
import { CoworkingSection } from "../components/CoworkingSection";
import { InsuranceSection } from "../components/InsuranceSection";
import { ToursSection } from "../components/ToursSection";
import { AffiliateProducts } from "../components/AffiliateProducts";
import { Testimonials } from "../components/Testimonials";
import { Newsletter } from "../components/Newsletter";

export function HomePage() {
  return (
    <div>
      <Hero />
      <JobListings />
      <RemoteWorkSection />
      <HousingSection />
      <CoworkingSection />
      <InsuranceSection />
      <ToursSection />
      <AffiliateProducts />
      <Testimonials />
      <Newsletter />
    </div>
  );
}
