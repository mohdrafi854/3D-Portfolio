import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Code2,
  Users,
  Star,
} from "lucide-react";

const achievements = [
  {
    text: "12+ Years Industry Experience",
    icon: <Award size={32} />,
  },
  {
    text: "Delivered Enterprise Apps",
    icon: <Code2 size={32} />,
  },
  {
    text: "React.js Specialist",
    icon: <Star size={32} />,
  },
  {
    text: "MERN Stack Developer",
    icon: <Users size={32} />,
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-slate-50"
    >
      {/* Background Effects */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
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
          className="text-center mb-20"
        >
          <span className="text-blue-600 font-semibold uppercase tracking-[4px]">
            Highlights
          </span>

          <h2 className="text-5xl font-bold text-slate-800 mt-4">
            Achievements
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            Key milestones and expertise accumulated over
            years of frontend and full-stack development.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: false,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -15,
                scale: 1.05,
                rotateX: 8,
                rotateY: 8,
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="
                relative
                bg-white
                border
                border-slate-200
                rounded-3xl
                p-8
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-300
                overflow-hidden
                cursor-pointer
              "
            >
              {/* Hover Glow */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-blue-500/5
                  via-purple-500/5
                  to-cyan-500/5
                  opacity-0
                  hover:opacity-100
                  transition-opacity
                  duration-500
                "
              />

              <div
                className="relative z-10"
                style={{
                  transform: "translateZ(40px)",
                }}
              >
                {/* Floating Icon */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                  }}
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    bg-blue-100
                    flex
                    items-center
                    justify-center
                    text-blue-600
                    mb-6
                  "
                >
                  {item.icon}
                </motion.div>

                <h3 className="text-xl font-bold text-slate-800 leading-relaxed">
                  {item.text}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;