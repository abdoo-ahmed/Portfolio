import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import Spline from "@splinetool/react-spline";
import { MdOutlineFileDownload } from "react-icons/md";

const HeroSection = () => {
  return (
    <>
      <section
        id="Home"
        className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden"
      >
        <div className="z-40 xl:mb-0 mb-[20%]">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.5,
              delay: 1.3,
              type: "spring",
              stiffness: 40,
              damping: 25,
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold z-10 mb-6"
          >
            Building fast <br /> reliable results
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.5,
              delay: 1.8,
              type: "spring",
              stiffness: 40,
              damping: 25,
            }}
            className="text-xl text-purple-200 md:text-1xl lg:text-2xl max-w-2xl"
          >
            A passionate Front-End Developer specialized in building interactive
            and responsive user interfaces using React.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.5,
              delay: 2,
              type: "spring",
              stiffness: 40,
              damping: 25,
            }}

            href="/Abdelrahman_Ahmed_Mohamed.pdf"
            download="Abdelrahman_Ahmed_Frontend_CV.pdf"
            whileHover={{
              scale: 1.05,  
            }}
            className="group flex w-[220px] mt-8 justify-center gap-3 items-center 
              border border-violet-400 
              bg-violet-600/20 
              backdrop-blur-md
              text-white 
              p-4 
              rounded-full 
              transition-all 
              duration-300
              hover:bg-violet-600 
              hover:text-white
              hover:border-violet-300
              hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]"
            >
            <motion.span
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                ease: "easeInOut",
              }}
              className="group-hover:text-white"
            >
              <MdOutlineFileDownload size={25} />
            </motion.span>
            DOWNLOAD CV
          </motion.a>
        </div>

        <Spline
          className="absolute xl:right-[-28%] right-0 top-[-20%] lg:top-0"
          scene="https://prod.spline.design/ZH0N0X5EF3nNQdC1/scene.splinecode"
        />
      </section>
    </>
  );
};

export default HeroSection;
