import { motion } from "framer-motion";
const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center">
      <div className="text-center">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-6xl font-bold"
        >
          Mohd Rafi
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-xl"
        >
          Senior Frontend Developer | React.js Developer
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;