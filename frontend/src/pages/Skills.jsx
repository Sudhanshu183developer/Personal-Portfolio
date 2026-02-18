import React from 'react';
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    "C",
    "C++",
    "DSA",
    "HTML",
    "CSS",
    "JavaScript",
    "MERN",
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "SQL",
  ];

  return (
    <section id="skills" className="text-center py-24 bg-[#0A0A0A] px-10 text-white">
      <div className=" ">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
         className="text-center text-4xl font-bold mb-10 border-b-4 border-blue-500 inline-block"

        >
          Skills
        </motion.h2>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-5 text-center rounded-xl border border-gray-700 bg-gray-900
                         hover:border-cyan-400 hover:shadow-[0_0_20px_#00eaff60]
                         transition-all duration-300 cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

