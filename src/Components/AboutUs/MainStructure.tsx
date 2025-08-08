import { useState } from 'react';
import { useLanguage } from "../../Context/LanguageContext.tsx";
import { motion } from 'framer-motion';

function MainStructure() {
    const languageContext = useLanguage();
    if (!languageContext) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    const { isSinhala } = languageContext;

    const [activeTab, setActiveTab] = useState('mission');

    const containerVariants :any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut" as const
            }
        }
    };

    const imageVariants = {
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut" as const
            }
        }
    };

    const contentVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut" as const
            }
        }
    };

    const tabContentVariants : any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    const content = {
        aboutUs: isSinhala ? "අපි ගැන" : "About Us",
        tagline: isSinhala ? "අරමුණු සහිත පුහුණුවක් සමඟ අධ්‍යාපනය සහ කර්මාන්තය සම්බන්ධ කිරීම" : "Bridging Education and Industry with Purposeful Training",
        ourMission: isSinhala ? "අපගේ මෙහෙවර" : "Our Mission",
        ourVision: isSinhala ? "අපගේ දැක්ම" : "Our Vision",
        missionText: isSinhala ?
            "කෝඩින් ගුරා අපි ශ්‍රී ලංකාවේ වත්මන් ආර්ථික අර්බුදය හමුවේ සිසුන් මුහුණ දෙන අභියෝග තේරුම් ගන්නෙමු. ගුණාත්මක අධ්‍යාපනයට ප්‍රවේශ වීමට බොහෝ විට සැලකිය යුතු මූල්ය ආයෝජනයක් අවශ්‍ය වන අතර, විශ්වවිද්‍යාල සිසුන් විශේෂයෙන් මෙම බරය දැනෙයි." :
            "At Coding Gura, we understand the challenges students face due to Sri Lanka's current economic crisis. Accessing quality education often requires a significant financial investment, and university students especially feel this burden.",
        visionText: isSinhala ?
            "අපි සිතන්නේ සෑම සිසුවෙකුටම ඔවුන්ගේ මූල්ය තත්ත්වය නොතකා ගුණාත්මක තාක්ෂණ අධ්‍යාපනයට සමාන ප්‍රවේශය ඇති ශ්‍රී ලංකාවක්. ප්‍රායෝගික, රැකියා සඳහා සුදානම් කුසලතා සැපයීමෙන් ඇකඩමිය සහ කර්මාන්තය අතර පරතරය පුරවන්න අපගේ ඉලක්කයයි." :
            "We envision a Sri Lanka where every student has equal access to quality tech education regardless of their financial situation. Our goal is to bridge the gap between academia and industry by providing practical, job-ready skills.",
        missionItems: [
            isSinhala ? "මොබයිල් සහ වෙබ් සංවර්ධනය" : "Mobile & Web Development",
            isSinhala ? "React Native, PHP, Laravel, JavaScript & TypeScript වැනි ඉල්ලුමක් ඇති තාක්ෂණ" : "In-demand technologies like React Native, PHP, Laravel, JavaScript & TypeScript",
            isSinhala ? "රැකියා-කේන්ද්‍රීය කුසලතා REST APIs, OOP, MySQL, සහ මෘදුකාංග පරීක්ෂණ" : "Job-focused skills like REST APIs, OOP, MySQL, and software testing",
            isSinhala ? "ප්‍රායෝගික ව්‍යාපෘති-ආශ්‍රිත ඉගෙනීම" : "Hands-on project-based learning"
        ],
        visionItems: [
            isSinhala ? "ශ්‍රී ලාංකික සංවර්ධකයින්ගේ ඊළඟ පරපුර බලගැන්වීම" : "Empowering the next generation of Sri Lankan developers",
            isSinhala ? "කර්මාන්ත සඳහා සුදානම් වෘත්තිකයින් නිර්මාණය කිරීම" : "Creating industry-ready professionals",
            isSinhala ? "අඛණ්ඩ ඉගෙනුම් ගන්නන්ගේ ප්‍රජාවක් පෝෂණය කිරීම" : "Fostering a community of continuous learners",
            isSinhala ? "ශ්‍රී ලංකාවේ ඩිජිටල් පරිවර්තනයට සහාය වීම" : "Supporting Sri Lanka's digital transformation"
        ]
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="bg-white py-12 px-4 sm:px-6 lg:px-8"
        >
            <div className="max-w-7xl mx-auto">
                <motion.div variants={itemVariants} className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-[#30496e] sm:text-4xl lg:text-5xl">
                        {content.aboutUs}
                    </h2>
                    <motion.p
                        variants={itemVariants}
                        className="text-gray-500 text-lg mt-2"
                    >
                        {content.tagline}
                    </motion.p>
                    <motion.div
                        variants={containerVariants}
                        className="mt-6 flex justify-center space-x-4"
                    >
                        <motion.button
                            variants={itemVariants}
                            onClick={() => setActiveTab('mission')}
                            className={`px-6 py-3 rounded-md text-lg font-medium ${activeTab === 'mission' ? 'bg-[#21314f] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {content.ourMission}
                        </motion.button>
                        <motion.button
                            variants={itemVariants}
                            onClick={() => setActiveTab('vision')}
                            className={`px-6 py-3 rounded-md text-lg font-medium ${activeTab === 'vision' ? 'bg-[#21314f] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {content.ourVision}
                        </motion.button>
                    </motion.div>
                </motion.div>

                <div className="mt-10 flex flex-col md:flex-row items-center gap-8">
                    <motion.div
                        variants={imageVariants}
                        className="md:w-1/2"
                    >
                        <img
                            src="https://res.cloudinary.com/dx7waof09/image/upload/v1754640329/u8ap1sjp7onxbge3kb46.png"
                            alt={isSinhala ? "එක්ව වැඩ කරන කණ්ඩායම" : "Team working together"}
                            className="rounded-lg shadow-lg w-full h-auto"
                        />
                    </motion.div>

                    <motion.div
                        variants={contentVariants}
                        className="md:w-1/2"
                    >
                        <motion.div
                            key={activeTab}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            variants={tabContentVariants}
                        >
                            {activeTab === 'mission' ? (
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{content.ourMission}</h3>
                                    <p className="text-lg text-gray-600 mb-6">
                                        {content.missionText}
                                    </p>
                                    <ul className="space-y-3">
                                        {content.missionItems.map((item, index) => (
                                            <motion.li
                                                key={index}
                                                className="flex items-start"
                                                variants={itemVariants}
                                                whileHover={{ x: 5 }}
                                            >
                                                <span className="text-green-500 mr-2">✅</span>
                                                <span className="text-gray-700">{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{content.ourVision}</h3>
                                    <p className="text-lg text-gray-600 mb-6">
                                        {content.visionText}
                                    </p>
                                    <ul className="space-y-3">
                                        {content.visionItems.map((item, index) => (
                                            <motion.li
                                                key={index}
                                                className="flex items-start"
                                                variants={itemVariants}
                                                whileHover={{ x: 5 }}
                                            >
                                                <span className="text-blue-500 mr-2">🔹</span>
                                                <span className="text-gray-700">{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

export default MainStructure;