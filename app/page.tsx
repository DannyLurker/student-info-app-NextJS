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
  title:
    "SMK Advent Batam | Portal Resmi Sekolah & Informasi Siswa",
  description:
    "Portal resmi SMK Advent Batam untuk informasi siswa seputar nilai, absensi, dan poin pelanggaran.",

  verification: {
    google: "googlec2021259fa231b99",
  },

  keywords: [
    "portal siswa SMK Advent Batam",
    "aplikasi siswa SMK Advent Batam",
    "login siswa SMK Advent Batam",
    "sistem informasi siswa SMK Advent Batam",
    "website siswa SMK Advent Batam",
    "cara login portal siswa SMK Advent Batam",
  ],

  openGraph: {
    title: "SMK Advent Batam | Portal Resmi Sekolah & Informasi Siswa",
    description:
      "Portal resmi SMK Advent Batam untuk informasi siswa seputar nilai, absensi, dan poin pelanggaran.",
    url: "https://smk-advent.vercel.app",
    siteName: "SMK Advent Batam",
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
