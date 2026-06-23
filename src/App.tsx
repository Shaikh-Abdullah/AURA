import { useCallback, useEffect, useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import ServicesGrid from "./components/ServicesGrid";
import PopularServices from "./components/PopularServices";
import Heritage from "./components/Heritage";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CursorFollower from "./components/CursorFollower";
import { LoadingProvider } from "./context/LoadingContext";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isLoaded ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoaded]);

  return (
    <LoadingProvider isLoaded={isLoaded}>
      <div className="relative min-h-screen bg-obsidian">
        {!isLoaded && <Loader onComplete={handleLoadComplete} />}
        <Navbar />
        <main
          className={`transition-opacity duration-1000 ease-out ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <Hero />
          <Marquee />
          <ServicesGrid />
          <PopularServices />
          <Heritage />
          <ContactSection />
        </main>
        <Footer />
        {isLoaded && <ScrollToTop />}
        {isLoaded && <CursorFollower />}
      </div>
    </LoadingProvider>
  );
}
