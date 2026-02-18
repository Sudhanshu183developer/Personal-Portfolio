import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#0B0C10] text-white px-6 py-20 flex justify-center"
    >
      <div className="max-w-5xl w-full">

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-10 border-b-4 border-blue-500 inline-block">
          About Me
        </h2>

        {/* About Content */}
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          Hi! I’m <span className="text-blue-400 font-semibold">Sudhanshu Sachan</span>, 
          a passionate MERN Stack Developer and Computer Science student with a strong 
          interest in <span className="text-blue-400">Data Structures & Algorithms (C++)</span>, 
          scalable web development, and cloud technologies. I enjoy building modern, 
          responsive, and user-focused applications that solve real problems.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          I’m currently working as a <span className="text-blue-400 font-semibold">
          MERN Stack Developer Intern</span> at Unified Mentor Pvt Ltd, where I work on 
          full-stack projects—from designing smooth UIs to building optimized APIs. I am 
          also an <span className="text-blue-400 font-semibold">Oracle Certified Cloud Professional</span>, 
          which has strengthened my understanding of cloud infrastructure and DevOps workflows.
        </p>

        {/* Experience */}
        <h3 className="text-2xl font-bold mt-10 mb-4">Experience</h3>
        <ul className="space-y-3 text-gray-300 text-lg">
          <li>• MERN Stack Developer Intern @ Unified Mentor Pvt Ltd</li>
          <li>• Student Activities Coordinator @ VSICS Kanpur</li>
          <li>• Oracle Cloud Infrastructure Certified</li>
        </ul>

        {/* Tech Stack */}
        <h3 className="text-2xl font-bold mt-10 mb-4">Tech Stack</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-gray-300 text-lg">
          <div className="bg-[#1F2833] p-5 rounded-xl shadow-md hover:scale-[1.03] transition">
            <h4 className="text-xl font-semibold text-blue-400 mb-2">Programming</h4>
            <p>C | C++ | HTML | CSS | JavaScript (ES6+)</p>
          </div>

          <div className="bg-[#1F2833] p-5 rounded-xl shadow-md hover:scale-[1.03] transition">
            <h4 className="text-xl font-semibold text-blue-400 mb-2">Development</h4>
            <p>MongoDB | Express.js | React.js | Node.js</p>
          </div>

          <div className="bg-[#1F2833] p-5 rounded-xl shadow-md hover:scale-[1.03] transition">
            <h4 className="text-xl font-semibold text-blue-400 mb-2">Cloud & Tools</h4>
            <p>Git | GitHub | REST APIs | PostMan | Vite | Oracle Cloud </p>
          </div>
        </div>

        {/* Interests */}
        <h3 className="text-2xl font-bold mt-10 mb-4">Interests</h3>
        <p className="text-gray-300 text-lg">DSA | Web Development | Problem Solving | Open Source</p>

        {/* Learning */}
        <h3 className="text-2xl font-bold mt-10 mb-4">Currently Learning</h3>
        <p className="text-gray-300 text-lg">
          Advanced DSA | MERN Stack | Scalable Web App Architecture
        </p>

        {/* Goal */}
        <h3 className="text-2xl font-bold mt-10 mb-4">My Goal</h3>
        <p className="text-gray-300 text-lg">
          To create meaningful software and become a developer who writes clean,
          optimized, and impactful code.
        </p>
      </div>
    </section>
  );
}
