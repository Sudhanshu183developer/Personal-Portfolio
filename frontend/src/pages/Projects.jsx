import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function ProjectsSection() {
  const projects = [
    {
      title: "MERN Task Management System",
      desc: "A full-stack task management app with authentication, role-based access, and CRUD operations.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/your-username/project1",
      live: "https://project1-live.com",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio showcasing skills, projects, achievements, and certifications with modern UI/UX.",
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/your-username/portfolio",
      live: "https://your-portfolio.com",
    },
    {
      title: "Cloud-Based File Storage",
      desc: "Secure cloud file storage system built using Oracle Cloud with REST APIs and authentication.",
      tech: ["Oracle Cloud", "Node.js", "REST API"],
      github: "https://github.com/your-username/cloud-storage",
      live: "",
    },
  ];

  return (
    <section
      id="projects"
      className="w-full bg-[#0B0C10] text-white px-6 py-20 flex justify-center"
    >
      <div className="max-w-6xl w-full">

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-10 border-b-4 border-blue-500 inline-block">
          Projects
        </h2>

        <p className="text-gray-300 text-lg mb-14 max-w-3xl">
          A selection of projects that demonstrate my skills in full-stack development,
          problem-solving, and modern UI/UX design.
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#1F2833] p-6 rounded-xl border border-gray-700 
              hover:border-blue-500 hover:scale-[1.04] transition-all duration-300 
              shadow-lg group"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {project.desc}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-auto">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className="px-4 py-2 text-sm rounded-lg border border-gray-600 
                    hover:border-blue-500 hover:text-blue-400 transition"
                  >
                    GitHub
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    className="px-4 py-2 text-sm rounded-lg bg-blue-600 
                    hover:bg-blue-700 transition font-semibold"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

