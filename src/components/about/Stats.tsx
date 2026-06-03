"use client";

import { useEffect, useState } from "react";
import { Users, Server, Trophy, Globe } from "lucide-react";

const stats = [
  {
    icon: Users,
    label: "Happy Customers",
    value: 10000,
    suffix: "+",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Server,
    label: "Servers Worldwide",
    value: 50,
    suffix: "+",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Trophy,
    label: "Industry Awards",
    value: 15,
    suffix: "",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Globe,
    label: "Countries Served",
    value: 120,
    suffix: "+",
    color: "from-green-500 to-teal-500",
  },
];

const Counter = ({
  end,
  duration = 2000,
}: {
  end: number;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 },
    );

    const element = document.getElementById("stats-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats-section"
      className="py-20 bg-linear-to-br from-gray-50 to-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Hosty by the{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Numbers
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real numbers that reflect our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg text-center hover:scale-105 transition-all duration-300"
              >
                <div
                  className={`w-16 h-16 mx-auto bg-linear-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  {isVisible ? <Counter end={stat.value} /> : "0"}
                  {stat.suffix}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
