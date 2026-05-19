import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import {
  Stats, Services, Clients, Portfolio, WhyUs, Timeline,
  Products, Testimonials, Contact, Footer,
} from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Transparent International — Tube Well & Water Solutions" },
      {
        name: "description",
        content:
          "20+ years of trusted tube well boring (400–1000 ft), water detection, bore repair, pipe & motor installation. Official partner of Shifa International Hospital.",
      },
      { property: "og:title", content: "Transparent International — Tube Well & Water Solutions" },
      {
        property: "og:description",
        content: "Professional tube well boring, water detection and pipe/motor installation since 2005.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Open+Sans:wght@400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://deep-blue-water-well.lovable.app/#business",
          name: "Transparent International",
          description:
            "20+ years of trusted tube well boring (400–1000 ft), water detection, bore repair, and pipe & motor installation across Islamabad, Rawalpindi & surrounding areas.",
          image: "https://deep-blue-water-well.lovable.app/og-image.jpg",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Islamabad, Rawalpindi & surrounding areas",
            addressLocality: "Islamabad",
            addressRegion: "ICT",
            postalCode: "44000",
            addressCountry: "PK",
          },
          geo: { "@type": "GeoCoordinates", latitude: 33.6844, longitude: 73.0479 },
          telephone: "+92-318-5268422",
          email: "Transparent_int@hotmail.com",
          url: "https://deep-blue-water-well.lovable.app/",
          priceRange: "$$",
          openingHours: "Mo-Sa 08:00-20:00",
          foundingDate: "2005",
          areaServed: [
            { "@type": "City", name: "Islamabad" },
            { "@type": "City", name: "Rawalpindi" },
          ],
          sameAs: ["https://wa.me/923185268422"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Water & Bore Services",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tube Well Boring (400–1000 ft)", description: "Professional tube well boring from 400 to 1000 feet using modern rigs." } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Water Detection & Inspection", description: "Accurate underground water detection and site inspection." } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bore Repair & Maintenance", description: "Repair, cleaning and maintenance of existing bore wells." } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pipe Installation", description: "High-quality UPVC and steel pipe installation for tube wells." } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Motor Installation", description: "Submersible and surface motor installation, testing and commissioning." } },
            ],
          },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Clients />
      <Portfolio />
      <WhyUs />
      <Timeline />
      <Products />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
