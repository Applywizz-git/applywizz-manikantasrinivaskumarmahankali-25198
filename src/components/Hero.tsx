import { motion } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#111] overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-900/10 blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-8 py-24 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 relative z-10 mt-10">
        
        {/* Text Section (Left) */}
        <div className="text-left max-w-2xl lg:w-3/5">
          <motion.p
            className="text-lg md:text-xl font-medium text-white mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Hello, I'm
          </motion.p>
          
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold leading-none mb-6 text-[#b983ff]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            MANIKUMAR<br />
            MAHANKALI
          </motion.h1>

          <motion.div
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight mb-8 text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Securing Scalable <span className="text-[#b983ff]">IT Systems</span><br />
            with Modern <span className="text-[#b983ff]">Cyber Controls</span>
          </motion.div>

          {/* Short paragraph summarizing the profile */}
          <motion.p
            className="text-sm md:text-base lg:text-lg text-gray-300 mb-10 max-w-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Cybersecurity Analyst with 4+ years of experience in Security Operations, Incident Response, and GRC across enterprise and financial environments, supporting secure and compliant IT systems.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-8 py-3 rounded-lg font-heading font-semibold text-black bg-[#e6d5c3] hover:bg-[#d8c5b0] transition-colors"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download="Manikumar_Mahankali_Resume.pdf"
              className="px-8 py-3 rounded-lg font-heading font-semibold text-white bg-black border border-gray-700 hover:bg-gray-900 transition-colors flex items-center gap-2"
            >
              <Download size={18} /> Download Resume
            </a>
          </motion.div>
        </div>

        {/* Photo Section (Right) */}
        <motion.div
          className="relative flex-shrink-0 lg:w-2/5 flex justify-center mt-12 lg:mt-0"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
        >
          {/* Floating Badge */}
          <div className="absolute -top-4 -left-6 md:top-4 md:-left-12 bg-[#e6d5c3] text-black text-sm md:text-base font-bold px-6 py-2 rounded-full shadow-lg z-20">
            4+ Years Experience
          </div>

          <div className="w-64 h-64 md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl relative z-10">
            <img src="/profile_photo.png" alt="Manikumar Mahankali" className="w-full h-full object-cover" />
          </div>
          
          {/* Image Glow */}
          <div className="absolute inset-0 rounded-full bg-[#b983ff] blur-[80px] opacity-20 -z-10 transform scale-110"></div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gray-500 rounded-full animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

