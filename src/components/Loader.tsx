import { motion } from "framer-motion";

function Loader() {
  return (
    <div className=" flex flex-row space-x-2">
      {[...Array(3)].map((_, index) => (
        <motion.div
          key={index}
          className="w-10 h-10 bg-teal-500 rounded-full"
          animate={{ y: [0, -22, 0], scale: [1] }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: index * 0.2,
          }}
        ></motion.div>
      ))}
    </div>
  );
}

export default Loader;
