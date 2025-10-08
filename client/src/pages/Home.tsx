import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import OurRoleSection from "@/components/OurRoleSection";
import PartnerNetworkSection from "@/components/PartnerNetworkSection";
import WhyROFICSection from "@/components/WhyROFICSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <OurRoleSection />
        <PartnerNetworkSection />
        <WhyROFICSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
