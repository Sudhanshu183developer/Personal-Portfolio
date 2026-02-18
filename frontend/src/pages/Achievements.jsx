import React from 'react';
import { motion } from 'framer-motion';

export default function AchievementsSection() {
  const achievements = [
    {
      title: "CodeVita Challenge – 1st Runner Up",
      year: "2025",
      type: "Award",
      desc: "Secured top ranking in a highly competitive coding challenge showcasing strong DSA and problem-solving skills."
    },
    {
      title: "Oracle Cloud Infrastructure Classic Certified Foundation Architect",
      year: "2025",
      type: "Certification",
      desc: "Validated foundational knowledge of cloud architecture, deployment models, and core infrastructure services."
    },
    {
      title: "GeekforGeeks AlgoArena – Rank Holder",
      year: "2025",
      type: "Rank/Achievement",
      desc: "Recognized for strong performance in data structures, algorithms, and competitive programming challenges."
    },
    {
      title: "Oracle Cloud Infrastructure Certified Developer Professional",
      year: "2025",
      type: "Certification",
      desc: "Demonstrated expertise in building, deploying, and managing cloud-native applications efficiently."
    },
    {
      title: "Oracle Cloud Infrastructure Classic Certified DevOps Professional",
      year: "2025",
      type: "Certification",
      desc: "Validated advanced skills in CI/CD pipelines, automation workflows, and cloud DevOps tooling."
    },
  ];

  return (
    <section
      id="achievements"
      className="w-full bg-[#0B0C10] text-white px-6 py-20 flex justify-center"
    >
      <div className="max-w-6xl w-full">
        
        {/* Section Heading */}
        <h2 className="text-4xl font-bold mb-10 border-b-4 border-blue-500 inline-block">
          Achievements & Certifications
        </h2>

        <p className="text-gray-300 text-lg mb-12">
          Milestones earned through consistent learning, hands-on practice, and dedication.
        </p>

        {/* Cards Grid */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-[#1F2833] p-6 rounded-xl shadow-lg border border-gray-700 hover:border-blue-500 
              hover:scale-[1.04] transition-all duration-300 cursor-pointer group"
            >

              {/* Tag */}
              <span className="text-xs px-3 py-1 bg-blue-600 rounded-full text-white font-semibold group-hover:bg-blue-500 transition">
                {item.type}
              </span>

              {/* Title */}
              <h3 className="text-xl font-semibold mt-4 mb-2 group-hover:text-blue-400 transition">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {item.desc}
              </p>

              {/* Year */}
              <p className="text-blue-400 font-semibold text-sm">
                {item.year}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

