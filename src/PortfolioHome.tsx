import { useEffect } from "react";
import { useLanguage } from "./i18n/language";
import HeroSection from "./sections/HeroSection";
import MarqueeSection from "./sections/MarqueeSection";
import AboutSection from "./sections/AboutSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectsSection from "./sections/ProjectsSection";
import ContactSection from "./sections/ContactSection";

export default function PortfolioHome() {
  const { t } = useLanguage();
  const title = t(
    "Tony Aloysius -- Mobile App Developer | YNOT Labs",
    "Tony Aloysius -- Développeur d’applications mobiles | YNOT Labs",
  );

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div className="bg-[#0C0C0C]" style={{ overflowX: "clip" }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
