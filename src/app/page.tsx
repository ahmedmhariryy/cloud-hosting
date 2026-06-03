import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Pricing from "@/components/home/Pricing";
import Testimonials from "@/components/home/Testimonials";

const HomePage = () => {
  return (
    <main className="min-h-screen mx-autobg-linear-to-b from-gray-50 to-white">
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
    </main>
  );
};

export default HomePage;
