import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import Bubblesstats from "./Bubblesstats.tsx";
import { useLanguage } from "../../Context/LanguageContext.tsx";

function AnimatedCounter({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) {
  const [count, setCount] = useState(from);
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      opacity: [0, 1],
      transition: { duration: 0.5 }
    });

    const increment = to / (duration * 60);

    if (from < to) {
      const timer = setInterval(() => {
        setCount(prev => {
          const next = prev + increment;
          return next >= to ? to : next;
        });
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [from, to, duration, controls]);

  return (
    <motion.span animate={controls}>
      {Math.floor(count).toLocaleString()}
    </motion.span>
  );
}

function StatsSection() {
  const languageContext = useLanguage();
  if (!languageContext) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  const { isSinhala } = languageContext;

  const translations = {
    title: isSinhala ? "ස්ථාපනයේ තොරතුරු" : "Institute Insights",
    subtitle: isSinhala ? "අපගේ ආයතනයේ කාර්ය සාධනය සහ වර්ධන මෙට්රික්ස් පිළිබඳ ප්රධාන සංඛ්යාලේඛන" : "Key statistics about our institute's performance and growth metrics",
    stats: [
      {
        title: isSinhala ? "ලියාපදිංචි විද්‍යාර්ථීන්" : "Student Enrolled",
        value: 500,
        change: "+15.2%",
        description: isSinhala ? "සක්‍රීය විද්‍යාර්ථීන්ගේ සම්පූර්ණ ගණන" : "Total active students",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        ),
      },
      {
        title: isSinhala ? "පාඨමාලා පිරිනැමීම" : "Courses Offered",
        value: 4,
        change: "+8.4%",
        description: isSinhala ? "සක්‍රීය වැඩසටහන්වල සම්පූර්ණ ගණන" : "Total active programs",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        ),
      },
      {
        title: isSinhala ? "ප්‍රායෝගික ව්‍යාපෘතිය" : "Practical Project",
        value: 50 ,
        change: "+2.1%",
        description: isSinhala
          ? "පාඨමාලා සාර්ථකව අවසන් කළ විද්‍යාර්ථීන්ගේ සාමාන්‍යය"
          : "Average students completing programs",
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        ),
      },
    ]
  };

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  const imageVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <div className="container mx-auto bg-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <Bubblesstats/>
      <motion.div
        className="text-center mx-auto mb-12 lg:mb-16 max-w-3xl z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#253859] to-[#3A5881]">
          {translations.title}
        </h1>
        <p className="text-lg text-gray-500 mt-4">
          {translations.subtitle}
        </p>
      </motion.div>
      <div className="flex flex-col lg:flex-row gap-8 z-10" ref={ref}>
        <motion.div
          className="w-full lg:w-1/2 order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {translations.stats.map((stat, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-xl bg-gradient-to-r from-[#253859] to-[#3A5881] text-white shadow-xl hover:shadow-2xl transition-shadow duration-300 h-48 flex flex-col justify-between"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-white/20">
                      {stat.icon}
                    </div>
                    <h3 className="text-xl font-semibold">{stat.title}</h3>
                  </div>
                  <p className="text-white/80 text-sm">{stat.description}</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">
                    {inView ? <AnimatedCounter to={stat.value} duration={2} /> : "0"}
                  </p>
                  <div className="flex items-center mt-2">
                    <span
                      className={`text-sm font-medium ${stat.change.startsWith("+") ? "text-green-300" : "text-red-300"}`}
                    >
                      {stat.change}
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 ml-1 ${stat.change.startsWith("+") ? "text-green-300" : "text-red-300 rotate-180"}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="w-full lg:w-1/2 order-1 lg:order-2 flex items-center justify-center z-20"
          variants={imageVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="relative rounded-2xl overflow-hidden w-full h-80 sm:h-96 lg:h-[28rem] ">
            <img
              src="https://res.cloudinary.com/dx7waof09/image/upload/v1754469288/vkylh2mjhzvdmei4pacn.png"
              alt={isSinhala ? "පරිසරයේ සිසුන්" : "Students on campus"}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default StatsSection;