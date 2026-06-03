import { Zap, Shield, Database, Globe, Headphones, Rocket } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Blazing Fast Speed",
    description:
      "NVMe SSD servers with global CDN for lightning-fast loading times",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "DDoS protection, free SSL certificates, and daily backups",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Database,
    title: "Unlimited Storage",
    description: "Unlimited storage space with high bandwidth capacity",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Globe,
    title: "Global Servers",
    description: "Data centers across 5 continents for optimal speed",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Headphones,
    title: "24/7 Expert Support",
    description: "Dedicated support team available around the clock",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Rocket,
    title: "Instant Setup",
    description: "Get your website online in minutes with easy setup",
    color: "from-indigo-500 to-purple-500",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-gray-50 container-custom">
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-5xl font-bold mb-4">
          Why Choose{" "}
          <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Hosty
          </span>
          ?
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We provide the best features to ensure your website performs at its
          peak
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
          >
            <div
              className={`w-16 h-16 rounded-xl bg-linear-to-r ${feature.color} flex items-center justify-center mb-4`}
            >
              <feature.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
