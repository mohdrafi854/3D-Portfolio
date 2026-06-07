import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Terminal,
  Cpu,
  Layout,
  GitBranch,
  Box,
  Server,
  Globe,
} from "lucide-react";

const skills = [
  { name: "React.js", icon: <Layout size={32} /> },
  { name: "JavaScript", icon: <Code2 size={32} /> },
  { name: "TypeScript", icon: <Box size={32} /> },
  { name: "Redux Toolkit", icon: <Cpu size={32} /> },
  { name: "Tailwind CSS", icon: <Globe size={32} /> },
  { name: "Node.js", icon: <Server size={32} /> },
  { name: "Express.js", icon: <Terminal size={32} /> },
  { name: "MongoDB", icon: <Database size={32} /> },
  { name: "PostgreSQL", icon: <Database size={32} /> },
  { name: "Git", icon: <GitBranch size={32} /> },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden" style={{padding:"50px 0"}}
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-[3px]">
            Expertise
          </span>

          <h2 className="text-5xl font-bold text-slate-800 mt-4" style={{marginBottom:"30px"}}>
            Technical Skills
          </h2>

        
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
              whileHover={{
                y: -12,
                rotateX: 10,
                rotateY: -10,
                scale: 1.05,
              }}
              className="
                group
                relative
                bg-white
                rounded-3xl
                border
                border-slate-200
                p-8
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-300
                cursor-pointer
              "
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              {/* Glow Layer */}
              <div
                className="
                  absolute
                  inset-0
                  rounded-3xl
                  bg-gradient-to-br
                  from-blue-500/5
                  via-purple-500/5
                  to-cyan-500/5
                  opacity-0
                  group-hover:opacity-100
                  transition
                "
              />

              <div
                className="flex flex-col items-center gap-5 relative"
                style={{
                  transform: "translateZ(30px)",
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -6, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                  className="
                    w-16 h-16
                    flex items-center justify-center
                    rounded-2xl
                    bg-slate-100
                    text-blue-600
                    shadow-md
                  "
                >
                  {skill.icon}
                </motion.div>

                <h3 className="font-semibold text-slate-800 text-center">
                  {skill.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;