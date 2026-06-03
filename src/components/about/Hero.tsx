import { Cloud, Zap, Shield } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 bg-linear-to-br from-blue-600 via-purple-600 to-pink-600">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <span className="text-white font-semibold">✨ Our Story</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            We're on a Mission to
            <span className="block mt-2">Revolutionize Hosting</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Founded in 2024, Hosty has grown from a small team of developers to
            a leading cloud hosting provider trusted by thousands of customers
            worldwide.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Cloud className="w-5 h-5 text-white" />
              <span className="text-white">10K+ Customers</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Zap className="w-5 h-5 text-yellow-300" />
              <span className="text-white">99.9% Uptime</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Shield className="w-5 h-5 text-green-300" />
              <span className="text-white">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
