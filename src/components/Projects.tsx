"use client";

import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Project Alpha",
    category: "E-Commerce",
    description: "A next-generation shopping experience built with Next.js and WebGL.",
  },
  {
    id: 2,
    title: "Beta Interface",
    category: "UI/UX Design",
    description: "Dashboard application focusing on data visualization and accessibility.",
  },
  {
    id: 3,
    title: "Gamma Studio",
    category: "Web Development",
    description: "Creative agency portfolio with custom interactions and smooth routing.",
  },
  {
    id: 4,
    title: "Delta Mobile",
    category: "App Development",
    description: "Cross-platform mobile application for fitness tracking and social sharing.",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#121212] py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Works</h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            A showcase of recent projects blending technical excellence with thoughtful design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              {/* Subtle hover glow effect */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />
              
              <div className="h-48 md:h-64 w-full rounded-xl bg-gradient-to-br from-gray-800 to-black mb-8 overflow-hidden relative border border-white/5">
                {/* Placeholder for project image, using a subtle gradient */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium tracking-wider text-gray-400 uppercase">
                  {project.category}
                </span>
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-gray-400 mt-2 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
