import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "Jan 2025 - Present",
    desc: "Developing MERN stack applications, REST APIs, authentication systems and scalable business solutions."
  },
  {
    role: "Senior Frontend Developer",
    company: "Adglobal360",
    period: "Apr 2024 - Dec 2024",
    desc: "Led frontend architecture using React.js, TypeScript and Redux Toolkit while improving performance and maintainability."
  },
  {
    role: "Senior UI Developer",
    company: "Adglobal360",
    period: "Jun 2019 - Apr 2024",
    desc: "Built enterprise-level user interfaces and delivered responsive, pixel-perfect implementations."
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-32 bg-gradient-to-b from-white to-slate-50 overflow-hidden"
    >
      {/* Background Effects */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: false,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-center mb-24"
        >
          <span className="text-blue-600 font-semibold uppercase tracking-[4px]">
            Career Journey
          </span>

          <h2 className="text-6xl font-bold text-slate-800 mt-4">
            Experience
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-6">
            Building scalable web applications and delivering
            modern user experiences across startups and enterprises.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 md:left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 -translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -100 : 100,
                y: 100,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              viewport={{
                once: false,
                amount: 0.3,
              }}
              transition={{
                duration: 0.8,
                delay: 0.15,
              }}
              className={`relative flex mb-20 ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false }}
                transition={{
                  duration: 0.4,
                }}
                className="
                  absolute
                  left-5
                  md:left-1/2
                  top-10
                  w-6
                  h-6
                  rounded-full
                  bg-blue-600
                  border-4
                  border-white
                  shadow-lg
                  -translate-x-1/2
                "
              />

              {/* Card */}
              <motion.div
                whileHover={{
                  y: -10,
                  rotateX: 8,
                  rotateY: 8,
                  scale: 1.03,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
                className="
                  ml-16
                  md:ml-0
                  md:w-[45%]
                  bg-white
                  rounded-3xl
                  border
                  border-slate-200
                  p-8
                  shadow-xl
                  hover:shadow-2xl
                  transition-all
                  duration-300
                "
              >
                <div
                  className="flex items-center gap-4 mb-5"
                  style={{
                    transform: "translateZ(30px)",
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                    <Briefcase className="text-blue-600" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-slate-800">
                      {exp.role}
                    </h3>

                    <p className="text-slate-500">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div
                  className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full text-sm mb-5"
                  style={{
                    transform: "translateZ(20px)",
                  }}
                >
                  <Calendar size={16} />
                  {exp.period}
                </div>

                <p
                  className="text-slate-600 leading-7"
                  style={{
                    transform: "translateZ(15px)",
                  }}
                >
                  {exp.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;