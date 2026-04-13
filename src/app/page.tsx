// src/app/page.tsx
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import DashboardCTA from "@/components/DashboardCTA";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Page() {
  return (
    <main className="flex flex-col">
      <Navbar />
      <Hero />
      <HowItWorks />
      {/* <DashboardCTA /> */}
      <AboutSection />
      <Footer />
    </main>
  );
}
