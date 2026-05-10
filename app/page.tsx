import { Metadata } from "next";
import { Navbar } from "@/components/landing-page/navbar/Navbar";
import { HeroSection } from "@/components/landing-page/hero/HeroSection";
import { AboutSection } from "@/components/landing-page/about/AboutSection";
import { ValuesSection } from "@/components/landing-page/values/ValuesSection";
import { FacilitiesSection } from "@/components/landing-page/facilities/FacilitiesSection";
import { ActivitiesSection } from "@/components/landing-page/activities/ActivitiesSection";
import { StatisticsSection } from "@/components/landing-page/statistics/StatisticsSection";
import { PortalCTA } from "@/components/landing-page/portal-cta/PortalCTA";
import { TestimonialsSection } from "@/components/landing-page/testimonials/TestimonialsSection";
import { Footer } from "@/components/landing-page/footer/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://smk-advent.vercel.app"),
  title: "YPAB | Yayasan Pendidikan Advent Batam - Membangun Karakter, Iman, dan Masa Depan",
  description:
    "Yayasan Pendidikan Advent Batam (YPAB) - Pendidikan Kristen berkualitas dengan fokus pada pembentukan karakter, iman, dan akademik untuk generasi pemimpin masa depan.",

  verification: {
    google: "googlec2021259fa231b99",
  },

  keywords: [
    "YPAB",
    "Yayasan Pendidikan Advent Batam",
    "sekolah Advent Batam",
    "pendidikan Kristen Batam",
    "SD Advent Batam",
    "SMP Advent Batam",
    "SMA Advent Batam",
    "sekolah karakter Batam",
  ],

  openGraph: {
    title: "YPAB | Yayasan Pendidikan Advent Batam",
    description:
      "Membangun Karakter, Iman, dan Masa Depan - Pendidikan holistik berlandaskan nilai Kristiani",
    url: "https://smk-advent.vercel.app",
    siteName: "Yayasan Pendidikan Advent Batam",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <FacilitiesSection />
      <ActivitiesSection />
      <StatisticsSection />
      <PortalCTA />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
