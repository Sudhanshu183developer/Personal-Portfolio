import { motion } from "framer-motion";


export default function About() {
  return (
    <section id="about" className="py-24 px-8 bg-[#0A0A0A] text-gray-300">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT IMAGE */}
        <motion.img
          src="/profile.jpeg"          // <-- your image from public folder
          alt="Sudhanshu Sachan"
          className="w-72 h-72 rounded-2xl object-cover shadow-[0_0_40px_#00eaff40]"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-semibold text-white mb-6 border-b-4 border-blue-500 inline-block">About Me</h2>

          {/* PARAGRAPH */}
          <p className="text-gray-400 leading-7 mb-6">
            Hi! I’m <span className="text-cyan-400 font-semibold">Sudhanshu Sachan</span>, 
            a passionate Computer Science student specializing in{" "}
            <span className="text-white">Data Structures & Algorithms (C++)</span> and{" "}
            <span className="text-white">Full Stack Web Development (MERN Stack)</span>.
            Currently, I’m working as a{" "}
            <span className="text-white">MERN Stack Developer Intern at Unified Mentor Pvt. Ltd.</span>,
            where I build real-world applications from responsive frontend designs to scalable backend systems.
          </p>

          <p className="text-gray-400 leading-7 mb-6">
            I am also an{" "}
            <span className="text-white">Oracle Certified Cloud Professional</span>, 
            strengthening my understanding of cloud infrastructure, DevOps concepts, and modern deployment workflows. 
            I enjoy solving coding challenges, exploring cloud computing, and improving system design thinking.
          </p>

          <p className="text-gray-400 leading-7 mb-8">
            My aim is to write clean, optimized, and impactful code that solves real-world problems. 
            I believe in learning by building and growing through consistent challenges.
          </p>

          {/* HIGHLIGHT BOXES */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-cyan-400">1+</h3>
              <p className="text-sm text-gray-400">Years<br />Experience</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
              <p className="text-sm text-gray-400">Skills<br />Mastered</p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-cyan-400">5+</h3>
              <p className="text-sm text-gray-400">Projects<br />Built</p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4">
            <a
              href="#skills"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-black font-semibold transition"
            >
              View Skills
            </a>
            <a
              href="/profile.pdf"
              className="px-6 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-black rounded-xl font-semibold transition"
            >
             Download Resume
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
