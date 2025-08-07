import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Bubbles from "./Bubbles.tsx";
import { useLanguage } from "../../Context/LanguageContext.tsx";

function Home() {
  const languageContext = useLanguage();
  if (!languageContext) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  const { isSinhala } = languageContext;
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });

  const translations = {
    title: isSinhala
      ? "සාර්ථක මෘදුකාංග ඉංජිනේරුවෙකු වීම ඔබේ සිහිනයක්ද?"
      : "Is your dream to become a successful software engineer quickly?",
    subtitle: isSinhala
      ? "එසේනම් අප හා එකතුවී ඔබේ අනාගතය කරා පියවර ගන්න!"
      : "Then join us now and take the first step toward your future!",
    learnMore: isSinhala ? "තවත් ඉගෙන ගන්න" : "Learn More",
    getStarted: isSinhala ? "ආරම්භ කරන්න" : "Get Started"
  };

  return (
    <div className="md:h-auto lg:min-h-screen">
      <div
        className="bg-gradient-to-br from-[#253859] to-[#3D5D87] w-full md:h-auto lg:h-screen overflow-hidden"
        ref={ref}
      >
        <div className="max-w-7xl mx-auto h-full flex md:flex-col  lg:flex-row items-center px-6">
          <div className="mt-8 md:w-full  md:mx-auto md:justify-center text-center items-center md:m-7 lg:text-left lg:w-1/2 text-white py-12 md:py-0 md:order-2  lg:order-1">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              key={`title-${isSinhala}`}
            >
              {translations.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-10"
              key={`subtitle-${isSinhala}`}
            >
              {translations.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col md:justify-center text-center items-center lg:float-left sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#253859] hover:bg-gray-100 font-semibold py-3 px-8 rounded-full text-lg transition duration-300"
              >
                {translations.learnMore}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#253859] font-semibold py-3 px-8 rounded-full text-lg transition duration-300"
              >
                {translations.getStarted}
              </motion.button>
            </motion.div>
          </div>

          <div className="hidden md:w-3/6 h-auto  lg:w-1/2 relative lg:h-full sm:flex items-center justify-center md:order-1 lg:order-2">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.img
                src="coding-illustration.png"
                alt={isSinhala ? "මෘදුකාංග විසඳුම් නිදර්ශනය" : "Software solutions illustration"}
                className="md:mt-15 lg:mt-0 lg:max-w-full h-auto object-cover"
                whileHover={{ scale: 1.03 }}
              />
              <Bubbles />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
