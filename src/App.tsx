import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  useEffect(() => {
    // Add Schema Markup
    const schemaMarkup = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "The Grand Zaayeqa (ది గ్రాండ్ జాయికా)",
      "image": "https://images.unsplash.com/photo-1544148103-0773bf10d330",
      "@id": "https://hotelhyderabadgrand.com",
      "url": "https://hotelhyderabadgrand.com",
      "telephone": "091338 78613",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bus Stop, Shamshabad",
        "addressLocality": "Hyderabad",
        "addressRegion": "Telangana",
        "postalCode": "501218",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 17.2520692,
        "longitude": 78.3888365
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "11:00",
        "closes": "23:59"
      },
      "menu": "https://hotelhyderabadgrand.com/menu",
      "servesCuisine": ["Mughlai", "Chinese", "Fine Dining"],
      "priceRange": "₹200 – ₹1,200",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.0",
        "reviewCount": "1863"
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schemaMarkup);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-maroon relative">
      <div className="atmos"></div>
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Menu />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
