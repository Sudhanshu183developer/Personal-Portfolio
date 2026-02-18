import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="w-full px-6 py-20 bg-[#0B0C10] text-white flex justify-center"
    >
      <div className="max-w-3xl w-full">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-6 border-b-4 border-blue-500 inline-block">
          Contact Me
        </h2>

        {/* Intro Text */}
        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          I’m always open to new opportunities, collaborations, freelance work,
          or tech discussions. Whether you have a question or just want to say
          hello — feel free to reach out! I usually reply within a few hours.
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <a
            href="mailto:sudhanshusachan703@gmail.com"
            className="bg-[#1F2833] p-5 rounded-xl shadow-md hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">📩 Email</h3>
            <p className="text-gray-300">sudhanshusachan9@gmail.com</p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/sudhanshu-sachan-b26ab4349/"
            target="_blank"
            className="bg-[#1F2833] p-5 rounded-xl shadow-md hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">🔗 LinkedIn</h3>
            <p className="text-gray-300">linkedin.com/in/sudhanshu-sachan</p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Sudhanshu183developer"
            target="_blank"
            className="bg-[#1F2833] p-5 rounded-xl shadow-md hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">💻 GitHub</h3>
            <p className="text-gray-300">github.com/sudhanshu</p>
          </a>

          {/* Location */}
          <div className="bg-[#1F2833] p-5 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">📍 Location</h3>
            <p className="text-gray-300">Kanpur, Uttar Pradesh, India</p>
          </div>
        </div>

        {/* Contact Form (Optional) */}
        <form className="mt-12 bg-[#1F2833] p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold mb-6">Send Me a Message</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg bg-[#0B0C10] border border-gray-600 text-white"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg bg-[#0B0C10] border border-gray-600 text-white"
              required
            />
          </div>

          <textarea
            placeholder="Your Message"
            className="w-full mt-6 p-3 rounded-lg bg-[#0B0C10] border border-gray-600 text-white h-40"
            required
          ></textarea>

          <button
            type="submit"
            className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold shadow-md transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

