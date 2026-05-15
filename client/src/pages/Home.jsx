import { Seo } from "../utils/seo.jsx";
import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import ServicesGrid from "../components/ServicesGrid";
import BeforeAfter from "../components/BeforeAfter";
import Reviews from "../components/Reviews";
import Locations from "../components/Locations";
import InstagramFeed from "../components/InstagramFeed";
import CTA from "../components/CTA";

const Home = () => {
  return (
    <>
      <Seo
        title="Auto Body Repair Melbourne — Moorabbin & Truganina"
        description="Paintworks Autobody Shop — Melbourne's trusted panel beaters. Insurance approved, genuine parts, free towing, lifetime workmanship warranty. Book online today."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Paintworks Autobody Shop",
          url: "https://paintworksautobody.com.au/",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://paintworksautobody.com.au/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <Hero />
      <TrustBar />
      <ServicesGrid limit={6} />
      <BeforeAfter />
      <Reviews />
      <Locations />
      <InstagramFeed />
      <CTA />
    </>
  );
};

export default Home;
