import { motion } from "framer-motion";
import { useLanguage } from "../../Context/LanguageContext.tsx";
import { useNavigate} from "react-router-dom";

function Courses() {
    const navigate = useNavigate();
    const languageContext = useLanguage();
    if (!languageContext) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    const { isSinhala } = languageContext;

    const courses = [

        {
            title: "PHP & LARAVEL",
            subtitle: "",
            description: isSinhala
                ? "මෙම පාඨමාලාව මෘදුකාංග කර්මාන්තයේ ඉහළ ඉල්ලුමක් ඇති PHP පරිගණක භාෂාව සහ එහි ජනප්‍රියම රාමුවක් වන Laravel පිළිබඳ ගැඹුරු පුහුණුවක් ලබා දෙයි. ඔබට වස්තු-සන්නද්ධ ක්‍රමලේඛණය (OOP), MySQL, REST API සහ පරීක්ෂණ පිළිබඳ ගොඩනැගිලි දැනුමක් ද ලැබෙනු ඇත."
                : "This course provides in-depth training on PHP, a highly in-demand programming language in the software industry, and Laravel, one of its most popular frameworks. You will also gain solid knowledge of Object-Oriented Programming (OOP), MySQL, REST APIs, and Testing.",
            image: "https://res.cloudinary.com/dx7waof09/image/upload/v1754480803/fjzneaasqhvmdhqwgbim.jpg",
            reverse: true,
            skills: ["PHP", "Laravel", "MySQL", "REST APIs"],
            path: "laravel"
        }
        ,
        {
            title: isSinhala ? "React Native Developer Training" : "React Native Developer Training",
            subtitle: isSinhala ? "(මොබයිල් යෙදුම්)" : "(Mobile App) Course",
            description: isSinhala
                ? "මෙම පාඨමාලාව තුලින් ඔබට Mobile App Developer කෙනෙකු වශයෙන් මෘදුකාංග ක්ෂේත්‍රයට පිවිසීමට අවශ්‍ය වන React Native, Typescript, Javascript හා Laravel (Back-end) යනාදී දෑ පිළිබඳව ඔබට මනා පුහුණුවක් ලබා ගත හැකි වේ."
                : "This course provides comprehensive training in React Native, TypeScript, JavaScript and Laravel (Back-end), equipping you with the essential skills to enter the software industry as a Mobile App Developer. You'll gain hands-on experience in building cross-platform mobile applications using modern development techniques.",
            image: "https://res.cloudinary.com/dx7waof09/image/upload/v1754539359/b8i17mxblciwmqnsdygp.jpg",
            reverse: false,
            skills: ["React Native", "TypeScript", "JavaScript", "Laravel", "Mobile UI", "API Integration"],
            path: "reactnative"
        },
        {
            title: "Full Stack Web Development",
            subtitle: "",
            description: isSinhala
            ?"මෘදුකාංග ක්ෂේත්‍රය තුල ඉහල ඉල්ලුමක් පවතින PHP පරිගණක භාෂාව හා එහි framework එකක් වන Laravel භාවිතා කරන අකාරය පිළිබදව හා OOP, MySql, REST API හා Testing පිළිබදවද ඔබට මනා පුහුණුවක් මෙම පාඨමාලව තුලින් ලබාගත හැක."
                : "Through this course, you will be able to enter the software field as a Full-Stack Developer after receiving thorough training in React, Laravel, and MySql, which are in high demand in the software field."
        , image: "https://res.cloudinary.com/dx7waof09/image/upload/v1754482214/xvzgmvut3no36ybhop6h.png",
            reverse: true,
            skills: ["PHP", "Laravel", "MySQL", "REST APIs"],
            path: "fullstack"
        }
    ];

    return (
        <div className="w-full bg-gradient-to-b from-[#253859] to-[#3A5881] py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <div className="inline-block mb-4">
                        <span className="text-sm font-semibold tracking-wider text-[#B8C7E0] uppercase">
                            {isSinhala ? "ගුරුත්වය" : "Premium Education"}
                        </span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        {isSinhala ? "අපගේ පාඨමාලා" : "Our Courses"}
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-[#B8C7E0] to-transparent mx-auto"></div>
                </motion.div>

                {courses.map((course, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={`flex flex-col ${course.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-[#21314E] rounded-2xl overflow-hidden shadow-2xl items-stretch mb-16`}
                    >
                        <div className="lg:w-1/2 w-full relative group">
                            <img
                                src={course.image}
                                alt={course.title}
                                className="w-full h-full object-cover min-h-[300px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <div className="flex flex-wrap gap-2">
                                    {course.skills.map((skill, i) => (
                                        <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-white backdrop-blur-sm">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 w-full p-8 lg:p-12 flex flex-col justify-center">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#253859] to-[#3A5881] flex items-center justify-center text-white font-bold shadow-lg">
                                    {index + 1}
                                </div>
                                <div className="ml-4">
                                    <h3 className="text-2xl font-bold text-white">{course.title}</h3>
                                    {course.subtitle && (
                                        <p className="text-[#B8C7E0] font-medium">{course.subtitle}</p>
                                    )}
                                </div>
                            </div>

                            <p className="text-[#B8C7E0] mb-8 leading-relaxed">{course.description}</p>

                            <div className="mt-auto">
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="group relative overflow-hidden px-6 py-3 rounded-lg bg-gradient-to-r from-[#253859] to-[#3A5881] text-white font-medium shadow-lg"
                                    onClick={() => {
                                        console.log("Navigating to:", "/" + course.path);
                                        navigate("/" + course.path);
                                    }}
                                >
                                    <span className="relative z-10 flex items-center">
                                        {isSinhala ? "තවත් විස්තර" : "More Details"}
                                        <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </span>
                                    <span className="absolute inset-0 bg-gradient-to-r from-[#3A5881] to-[#253859] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="w-full flex justify-center mt-8">
                <motion.div
                    className="group flex items-center space-x-2 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <p className="text-[#B8C7E0] text-sm font-semibold tracking-wider uppercase">
                        See More About Our Courses
                    </p>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-[#B8C7E0] group-hover:translate-x-1 transition-transform"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <div className="h-px bg-gradient-to-r from-[#B8C7E0] to-transparent w-8 group-hover:w-12 transition-all duration-300"></div>
                </motion.div>
            </div>
        </div>
    );
}

export default Courses;
