import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">

      <div className="absolute w-[500px] h-[500px] bg-blue-600 opacity-20 blur-3xl rounded-full top-20 left-1/2 -translate-x-1/2"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-6"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Hi, I'm{" "}
          <span className="text-blue-400">
            Vineet Kashyap
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Backend & Full-Stack Developer focused on building secure,
          scalable applications with clean architecture.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">

          <a
            href="#projects"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/10"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-gray-600 hover:border-blue-400 px-6 py-3 rounded-lg transition duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/10"
          >
            Contact Me
          </a>

          <a
            href="/Vineet Kashyap_resume.pdf"
            download
            className="border border-blue-500 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-lg transition duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/10"
          >
            Download Resume
          </a>

        </div>
      </motion.div>
    </section>
  );
}
