/* MARKER-MAKE-KIT-INVOKED */
import { BrowserRouter, Routes, Route } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// Pages
import { HomePage } from "./pages/HomePage";
import { AccommodationsPage } from "./pages/AccommodationsPage";
import { InsuranceVisasPage } from "./pages/InsuranceVisasPage";
import { ExperiencesPage } from "./pages/ExperiencesPage";
import { SelfGuidedToursPage } from "./pages/SelfGuidedToursPage";
import { GroupToursPage } from "./pages/GroupToursPage";
import { LastMinuteDealsPage } from "./pages/LastMinuteDealsPage";
import { CoworkingPage } from "./pages/CoworkingPage";
import { PackingEssentialsPage } from "./pages/PackingEssentialsPage";
import { BookingToolsPage } from "./pages/BookingToolsPage";
import { RemoteWorkItinerariesPage } from "./pages/RemoteWorkItinerariesPage";
import { AboutPage } from "./pages/AboutPage";

// Strip the trailing slash from Vite's BASE_URL ("/" → "", "/repo/" → "/repo")
// so client-side routing works whether served from the domain root or a
// GitHub Pages project subpath.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <div className="min-h-screen" style={{ fontFamily: "var(--font-body)" }}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/accommodations" element={<AccommodationsPage />} />
            <Route path="/insurance-visas" element={<InsuranceVisasPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/experiences/self-guided" element={<SelfGuidedToursPage />} />
            <Route path="/experiences/group-tours" element={<GroupToursPage />} />
            <Route path="/experiences/last-minute" element={<LastMinuteDealsPage />} />
            <Route path="/work-setup/coworking" element={<CoworkingPage />} />
            <Route path="/work-setup/packing" element={<PackingEssentialsPage />} />
            <Route path="/work-setup/booking-tools" element={<BookingToolsPage />} />
            <Route path="/work-setup/itineraries" element={<RemoteWorkItinerariesPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
