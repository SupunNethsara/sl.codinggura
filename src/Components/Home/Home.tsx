import { useEffect } from 'react';
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Bubbles from "./Bubbles.tsx";


function Home() {
  useEffect(() => {
    }, []);

  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: false
  });

  return (
    <div className="min-h-screen">
      <div className='bg-gradient-to-br from-[#253859] to-[#3D5D87] w-full h-screen overflow-hidden' ref={ref}>
        <div className="max-w-7xl mx-auto h-full flex flex-col md:flex-row items-center px-6">
          {/* Left Side - Content */}
          <div className="md:w-1/2 text-white py-12 md:py-0">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              Is your dream to become a successful software engineer quickly?
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-10"
            >
              Then join us now and take the first step toward your future!
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-white text-[#253859] hover:bg-gray-100 font-semibold py-3 px-8 rounded-full text-lg transition duration-300">
                Learn More
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#253859] font-semibold py-3 px-8 rounded-full text-lg transition duration-300">
                Get Started
              </button>
            </motion.div>
          </div>

          <div className="md:w-1/2 relative h-full flex items-center justify-center">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.img
                src="coding-illustration.png"
                alt="Software solutions illustration"
                className="max-w-full h-auto object-cover"
                whileHover={{ scale: 1.03 }}
              />
              <Bubbles/>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Home;