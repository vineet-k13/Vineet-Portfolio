import { motion } from "framer-motion";

const projects = [
  {
    title: "OptiMargin",
    description:
      "Enterprise-grade multi-tenant SaaS platform for financial analytics with strict tenant-level data isolation, JWT authentication, RBAC, and performance-optimized API design. Reduced API latency by offloading heavy aggregations to background jobs.",
    tech: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "RBAC",
    ],
    github: "https://github.com/vineet-k13/optimargin", 
  },
  {
    title: "MERN E-Commerce Platform",
    description:
      "Production-style e-commerce application featuring secure authentication, admin dashboard, product management, reviews, filtering, and centralized REST API error handling.",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "REST APIs",
    ],
    github: "https://github.com/vineet-k13/MERN-Ecommerce-app", 
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#1e293b] border border-gray-700 rounded-xl p-8 hover:-translate-y-2 hover:border-blue-400 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold text-blue-400 mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-[#0f172a] border border-gray-700 px-3 py-1 rounded-md text-sm text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition duration-300 text-sm"
                >
                  View Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
