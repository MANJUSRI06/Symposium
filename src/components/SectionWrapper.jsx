import { motion } from "framer-motion";

const SectionWrapper = ({ children, id, className = "" }) => (
  <section
    id={id}
    className={`relative overflow-hidden py-20 sm:py-24 ${className}`}
  >
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      {children}
    </motion.div>
  </section>
);

export default SectionWrapper;
