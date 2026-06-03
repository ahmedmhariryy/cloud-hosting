import { Calendar, Rocket, Users, Globe, Award } from "lucide-react";

const timeline = [
  {
    year: "2024",
    title: "Company Founded",
    description:
      "Hosty was founded with a vision to revolutionize cloud hosting.",
    icon: Calendar,
    color: "blue",
  },
  {
    year: "2024",
    title: "Launch of Platform",
    description:
      "First version of Hosty platform launched with basic hosting features.",
    icon: Rocket,
    color: "purple",
  },
  {
    year: "2025",
    title: "10,000 Customers",
    description: "Reached 10,000 satisfied customers milestone.",
    icon: Users,
    color: "green",
  },
  {
    year: "2025",
    title: "Global Expansion",
    description: "Expanded to 5 continents with 50+ servers worldwide.",
    icon: Globe,
    color: "orange",
  },
  {
    year: "2026",
    title: "Industry Recognition",
    description: "Received 15+ awards for excellence in cloud hosting.",
    icon: Award,
    color: "pink",
  },
];

const Timeline = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Our{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Key milestones in our journey to excellence
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-linear-to-b from-blue-500 to-purple-500 hidden md:block"></div>

            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full hidden md:block"></div>

                <div
                  className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 bg-${item.color}-100 rounded-lg flex items-center justify-center`}
                      >
                        <item.icon
                          className={`w-5 h-5 text-${item.color}-600`}
                        />
                      </div>
                      <span className="text-2xl font-bold text-blue-600">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
