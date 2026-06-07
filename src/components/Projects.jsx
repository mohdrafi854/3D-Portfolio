import React from "react";
import { motion } from "framer-motion";
import {
  FolderKanban,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "Engineering Resource Management System",
    tech: "React, TypeScript, Redux Toolkit, Node.js",
    desc: "Enterprise resource management platform with role-based access and dashboards.",
  },
  {
    title: "E-Commerce Platform",
    tech: "MERN Stack",
    desc: "Full-stack e-commerce application with authentication and product management.",
  },
  {
    title: "WorkAsana",
    tech: "React, Express, MongoDB",
    desc: "Task management and collaboration platform for teams.",
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-24 overflow-hidden bg-gradient-to-b from-slate-50 to-white"
    >
      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-blue-600 font-semibold uppercase tracking-[3px]">
            Portfolio
          </span>

          <h2 className="text-5xl font-bold text-slate-800 mt-4">
            Featured Projects
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            A selection of projects built using React, MERN Stack,
            TypeScript and modern frontend technologies.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: false,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -15,
                scale: 1.03,
              }}
              className="
                bg-white
                rounded-3xl
                p-8
                border
                border-slate-200
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-300
              "
            >
              {/* Project Number */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <FolderKanban className="text-blue-600" />
                </div>

                <span className="text-5xl font-bold text-slate-100">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {project.title}
              </h3>

              <p className="text-slate-500 mb-5">
                {project.desc}
              </p>

              <div className="inline-block px-4 py-2 rounded-full bg-slate-100 text-sm text-slate-600 mb-8">
                {project.tech}
              </div>

              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">
                  <ExternalLink size={18} />
                  Demo
                </button>

                <button className="flex items-center gap-2 border border-slate-300 px-4 py-2 rounded-xl hover:bg-slate-100 transition">
                  
                  Code
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;