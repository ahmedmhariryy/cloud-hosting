import { Rocket, Shield, Headphones, Zap, Users, Code } from "lucide-react";

const values = [
  {
    icon: Rocket,
    title: "Innovation First",
    description:
      "We constantly push boundaries to bring you cutting-edge hosting technology.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Security Focused",
    description:
      "Your data security is our top priority with enterprise-grade protection.",
    color: "from-green-500 to-teal-500",
  },
  {
    icon: Headphones,
    title: "Customer-Centric",
    description: "24/7 expert support that actually cares about your success.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Performance Driven",
    description:
      "Blazing fast speeds with 99.9% uptime guarantee across all plans.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Users,
    title: "Community Focused",
    description:
      "Building a community of successful website owners and developers.",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Developer Friendly",
    description:
      "Powerful tools and APIs for developers to build amazing things.",
    color: "from-indigo-500 to-purple-500",
  },
];

const Values = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our Core{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Hosty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all group"
              >
                <div
                  className={`w-14 h-14 bg-linear-to-r ${value.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
