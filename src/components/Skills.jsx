import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["JavaScript", "Java", "Python", "C++"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "HTML", "CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Authentication & Security",
    skills: ["JWT", "Role-Based Access Control (RBAC)"],
  },
  {
    title: "Concepts & Tools",
    skills: ["Data Structures & Algorithms", "Operating Systems", "Git", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#1e293b] border border-gray-700 rounded-xl p-6 hover:border-blue-400 hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-lg font-semibold text-blue-400 mb-4">
                {category.title}
              </h3>

              <ul className="space-y-2 text-gray-300 text-sm">
                {category.skills.map((skill, i) => (
                  <li key={i}>• {skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
