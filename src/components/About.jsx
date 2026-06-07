import { motion } from "framer-motion";

export default function About() {
  const skills = [
    "React.js",
    "TypeScript",
    "Redux Toolkit",
    "Node.js",
    "MongoDB",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            grid md:grid-cols-2
            gap-12
            items-center
            bg-white
            rounded-3xl
            shadow-xl
            border
            border-slate-200
            p-10
          "
        >
          {/* Left Image */}
          <div className="flex justify-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43"
                alt="Profile"
                className="
                  w-72
                  h-72
                  object-cover
                  rounded-2xl
                  shadow-lg
                "
              />

  
            </div>
          </div>

          {/* Right Content */}
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-widest">
              About Me
            </span>

            <h2 className="text-5xl font-bold text-slate-800 mt-4 mb-6">
              Frontend Developer
            </h2>

            <p className="text-slate-600 leading-8 text-lg">
              I am a Frontend Developer with 5+ years of experience
              creating modern web applications and enterprise-level
              user interfaces using React.js, TypeScript,
              Redux Toolkit and MERN stack technologies.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="
                    px-5
                    py-2
                    rounded-full
                    bg-blue-50
                    border
                    border-blue-200
                    text-blue-700
                    font-medium
                    hover:bg-blue-600
                    hover:text-white
                    transition
                  "
                >
                  {skill}
                </div>
              ))}
            </div>


          </div>
        </motion.div>
      </div>
    </section>
  );
}