import { motion } from "framer-motion";
import Header from "./Header";
function Navbar() {
  return (
    <>
    <div className="flex justify-between px-42 py-12 bg-[#fff]">
      <div className="bg-gradient-to-br from-pink-400 via-violet-500 to-blue-500 rounded-full w-12 justify-center flex mb-2">
        <h1 className="text-2xl font-bold">
          Bilo'o_Franck
        </h1>
      </div>
      <div>
        <ul className="flex space-x-6 ">
          <li className="hover:text-indigo-600 hover:scale-110 hover:rotate-[-10deg] transition-all duration-300 ease-in-out">
            <a href="#Home">Home</a>
          </li>
          <li className="hover:text-indigo-600 hover:scale-110 hover:rotate-10 transition-all duration-300 ease-in-out">
            <a href="#About">About</a>
          </li>
          <li className="hover:text-indigo-600 hover:scale-110 hover:rotate-[-10deg] transition-all duration-300 ease-in-out">
            <a href="#Services">Services</a>
          </li>
          <li className="hover:text-indigo-600 hover:scale-110 hover:rotate-10 transition-all duration-300 ease-in-out">
            <a href="#Resume">Resume</a>
          </li>
          <li className="hover:text-indigo-600 hover:scale-110 hover:rotate-[-10deg] transition-all duration-300 ease-in-out">
            <a href="#Projects">Projects</a>
          </li>
        </ul>
      </div>
      <div>
        <motion.button
          whileHover={{
            transition: { duration: 2, delay: 0.5, ease: "backOut" },
            scale: 1.1,
            rotate: 10,
          }}
          className="text-2xl font-semibold bg-gradient-to-tr from-blue-500 via-indigo-600 to-pink-600 text-white p-2 rounded-lg cursor-pointer"
        >
          Contact Me
        </motion.button>
      </div>
    </div>
    <Header/>
    </>
    
  );
}

export default Navbar;
