import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-gray-800">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
          I’m a Computer Science Engineering student with strong
          backend and full-stack experience building scalable MERN
          applications. I focus on secure authentication systems,
          role-based access control, and production-grade REST APIs.
        </p>

        <p className="text-gray-500 mt-6 max-w-3xl mx-auto">
          I enjoy modeling complex business logic, optimizing API
          performance, and building software that is reliable,
          maintainable, and secure.
        </p>
      </motion.div>
    </section>
  );
}
