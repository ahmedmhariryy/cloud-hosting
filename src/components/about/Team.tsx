"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { useState } from "react";
import { FaLinkedin, FaTwitter } from "react-icons/fa";

const team = [
  {
    name: "Ahmed Mansour",
    role: "CEO & Founder",
    bio: "Former Google engineer with 15+ years in cloud infrastructure.",
    image:
      "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
    social: { linkedin: "#", twitter: "#", email: "ahmed@hosty.com" },
  },
  {
    name: "Sarah Johnson",
    role: "CTO",
    bio: "Cloud architecture expert passionate about scalable solutions.",
    image:
      "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
    social: { linkedin: "#", twitter: "#", email: "sarah@hosty.com" },
  },
  {
    name: "Mike Chen",
    role: "Head of Product",
    bio: "Product leader focused on delivering exceptional user experiences.",
    image:
      "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
    social: { linkedin: "#", twitter: "#", email: "mike@hosty.com" },
  },
  {
    name: "Emma Wilson",
    role: "Customer Success",
    bio: "Dedicated to ensuring every customer succeeds with Hosty.",
    image:
      "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg",
    social: { linkedin: "#", twitter: "#", email: "emma@hosty.com" },
  },
];

const Team = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-linear-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Meet the{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate people behind Hosty who work tirelessly to provide
              you with the best hosting experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={400}
                    priority
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div
                    className={`absolute inset-0 bg-linear-to-t from-black/70 to-transparent transition-opacity duration-300 ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                      <a
                        href={member.social.linkedin}
                        className="p-2 bg-white rounded-full hover:bg-blue-600 transition-colors"
                      >
                        <FaLinkedin className="w-4 h-4 text-gray-700 hover:text-white" />
                      </a>
                      <a
                        href={member.social.twitter}
                        className="p-2 bg-white rounded-full hover:bg-blue-600 transition-colors"
                      >
                        <FaTwitter className="w-4 h-4 text-gray-700 hover:text-white" />
                      </a>
                      <a
                        href={`mailto:${member.social.email}`}
                        className="p-2 bg-white rounded-full hover:bg-blue-600 transition-colors"
                      >
                        <Mail className="w-4 h-4 text-gray-700 hover:text-white" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
