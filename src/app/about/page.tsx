import { Metadata } from "next";
import Hero from "@/components/about/Hero";
import Mission from "@/components/about/Mission";
import Stats from "@/components/about/Stats";
import Team from "@/components/about/Team";
import Values from "@/components/about/Values";
import Timeline from "@/components/about/Timeline";
import CTASection from "@/components/about/CTASection";

export const metadata: Metadata = {
  title: "About Us - Hosty Cloud Hosting",
  description:
    "Learn about Hosty, our mission to provide lightning-fast cloud hosting, and meet the team behind the best hosting service in the industry.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      <Hero />
      <Mission />
      <Stats />
      <Values />
      <Timeline />
      <Team />
      <CTASection />
    </main>
  );
}
