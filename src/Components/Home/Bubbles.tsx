import { motion } from "framer-motion";

function Bubbles() {
  return (
    <div className="relative w-full h-full">
      <motion.div
        className="absolute top-1/4 left-1/4 w-24 h-24 bg-blue-400/30 rounded-full backdrop-blur-sm border-2 border-white/30 shadow-lg flex items-center justify-center cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "0 10px 25px rgba(0, 100, 255, 0.4), inset 0 0 15px rgba(255,255,255,0.2)"
        }}
        animate={{
          y: [0, -30, 0],
          rotateY: [0, 180, 360],
          rotateX: [0, 15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 15px 35px rgba(0, 100, 255, 0.6)"
        }}
      >
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            transform: "translateZ(20px)",
          }}
        >
          <svg
            className="w-16 h-16"
            viewBox="0 0 128 128"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="64" cy="64" r="24" fill="#61DAFB"/>
            <path
              d="M64 24a40 40 0 1 0 0 80 40 40 0 1 0 0-80zm0 8.8a31.2 31.2 0 1 1 0 62.4 31.2 31.2 0 1 1 0-62.4z"
              fill="#61DAFB"
            />
            <path
              d="M64 38.4a25.6 25.6 0 1 0 0 51.2 25.6 25.6 0 1 0 0-51.2z"
              fill="#61DAFB"
            />
          </svg>
        </div>
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-1/4 w-28 h-28 bg-red-400/30 rounded-full backdrop-blur-sm border-2 border-white/30 shadow-lg flex items-center justify-center cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "0 10px 25px rgba(255, 50, 50, 0.4), inset 0 0 15px rgba(255,255,255,0.2)"
        }}
        animate={{
          y: [0, -40, 0],
          rotateY: [0, 360, 0],
          rotateZ: [0, 5, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 15px 35px rgba(255, 50, 50, 0.6)"
        }}
      >
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            transform: "translateZ(20px)",
          }}
        >
          <svg
            className="w-16 h-16"
            viewBox="0 0 128 128"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M127.67 46.696L98.321 117.314a3.99 3.99 0 0 1-5.09 2.235L4.406 89.698a3.992 3.992 0 0 1-2.24-5.085L31.515 14a3.99 3.99 0 0 1 5.09-2.24l88.826 29.852a3.99 3.99 0 0 1 2.24 5.084z"
              fill="#FF2D20"
            />
            <path
              d="M94.059 108.698L122.4 38.08a3.99 3.99 0 0 0-2.24-5.084L67.287 15.698a3.99 3.99 0 0 0-5.09 2.24L33.915 87.314a3.99 3.99 0 0 0 2.24 5.084l52.874 17.762a3.99 3.99 0 0 0 5.03-2.462z"
              fill="#FF2D20"
              opacity=".7"
            />
            <path
              d="M78.903 55.976L64 61.314l-14.903-5.338L64 14l14.903 41.976z"
              fill="#FFF"
            />
            <path
              d="M64 61.314l14.903 5.338L64 114l-14.903-47.348L64 61.314z"
              fill="#FFF"
              opacity=".7"
            />
          </svg>
        </div>
      </motion.div>

      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
        <div className="absolute inset-0 border-2 border-white/20 rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.1)]"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-white/40 to-transparent"></div>
      </div>
    </div>
  );
}

export default Bubbles;