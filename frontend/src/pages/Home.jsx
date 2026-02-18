import React from 'react';
import { motion } from 'framer-motion';
import { name } from '../data/profile';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <motion.section 
      className="relative min-h-screen bg-[#0A0A0A] text-white flex items-center px-10 py-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* TOP RIGHT PROFILE IMAGE */}
      <img
        src="/profile.jpeg"       // change this name to your actual file name
        alt="profile"
        className="w-24 h-24 rounded-full object-cover border-2 border-cyan-400 shadow-[0_0_20px_#00eaff60] absolute top-6 right-6"
      />
      <div className="max-w-4xl">

        {/* Title */}
        <motion.h1 className="text-5xl font-bold mb-4" variants={itemVariants}>Hi, I'm {name}</motion.h1>
        <motion.h2 className="text-xl text-cyan-400 mb-6" variants={itemVariants}>Full Stack MERN Developer | React & Node.js Engineer 
        | JavaScript Architect</motion.h2>

        {/* Description */}
        <motion.p className="text-gray-400 max-w-lg mb-10" variants={itemVariants}>
          I build responsive, modern and visually stunning websites
          using React + Tailwind. I focus on clean UI and smooth UX.
        </motion.p>

        {/* Social Buttons */}
        <motion.div className="flex gap-4" variants={itemVariants}>
          
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/YOUR-USERNAME"
            target="_blank"
            className="w-12 h-12 flex items-center justify-center rounded-full border border-cyan-500 hover:bg-cyan-500 hover:text-black transition shadow-lg shadow-cyan-500/20"
          >
            <i className="fa-brands fa-linkedin text-xl"></i>
          </a>

          {/* Gmail */}
          <a
            href="mailto:YOUR-EMAIL@gmail.com"
            target="_blank"
            className="w-12 h-12 flex items-center justify-center rounded-full border border-red-400 hover:bg-red-500 transition shadow-lg shadow-red-500/20"
          >
            <i className="fa-solid fa-envelope text-xl"></i>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/YOUR-USERNAME"
            target="_blank"
            className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-400 hover:bg-gray-300 hover:text-black transition shadow-lg shadow-gray-400/20"
          >
            <i className="fa-brands fa-github text-xl"></i>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/YOUR-USERNAME"
            target="_blank"
            className="w-12 h-12 flex items-center justify-center rounded-full border border-pink-500 hover:bg-pink-500 hover:text-black transition shadow-lg shadow-pink-500/20"
          >
            <i className="fa-brands fa-instagram text-xl"></i>
          </a>

        </motion.div>
      </div>
    </motion.section>
  );
}
