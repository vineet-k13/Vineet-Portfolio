import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-4xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-8"
        >
          Get In Touch
        </motion.h2>

        <p className="text-gray-400 mb-10">
          I'm open to internships, collaborations, and backend / full stack-focused
          opportunities. Feel free to reach out.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          
          <a
            href="mailto:vineet.ka05@gmail.com"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition duration-300"
          >
            Email Me
          </a>

          <a
            href="https://github.com/vineet-k13"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 hover:border-blue-400 px-6 py-3 rounded-lg transition duration-300"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/vineet-kashyap-ba0645321/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-600 hover:border-blue-400 px-6 py-3 rounded-lg transition duration-300"
          >
            LinkedIn
          </a>

        </div>
      </div>
    </section>
  );
}
