import Image from "next/image";
import CloudHosting from "../../../public/hosting.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 container-custom">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
            <span className="text-blue-600 font-semibold">
              🚀 Limited Time Offer - Save 40%
            </span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            Lightning Fast
            <br />
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Cloud Hosting
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
            Experience blazing fast speeds, 99.9% uptime guarantee, and 24/7
            expert support. Start hosting your website with Hosty today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg">
              Get Started Now
            </button>
            <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all">
              View Offers
            </button>
          </div>

          {/* Stats Container */}
          <div className="grid grid-cols-3 gap-8 mt-12 max-w-md mx-auto lg:mx-0">
            <div>
              <div className="text-3xl font-bold text-blue-600">99.9%</div>
              <div className="text-gray-600">Uptime</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">10K+</div>
              <div className="text-gray-600">Customers</div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 animate-float">
          <Image
            src={CloudHosting}
            alt="Cloud Hosting"
            width={500}
            height={500}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
