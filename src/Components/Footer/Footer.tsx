import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

const Footer = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: false
    });

    useEffect(() => {
        if (inView) {
            controls.start('visible');
        }
    }, [controls, inView]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                when: "beforeChildren"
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

    return (
        <motion.footer
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={containerVariants}
            className="w-full bg-[#263A5B] text-white"
        >
            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
                <motion.div
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-4 gap-10"
                >

                    <motion.div
                        variants={itemVariants}
                        className="space-y-4"
                    >
                        <h2 className="text-2xl font-bold">Coding Gura</h2>
                        <p className="text-gray-300">
                            Transforming careers through quality tech education. Join us on the journey to mastery.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube].map((Icon, index) => (
                                <motion.a
                                    key={index}
                                    variants={itemVariants}
                                    href="#"
                                    className="text-gray-300 hover:text-white transition-colors"
                                    whileHover={{ y: -3 }}
                                >
                                    <Icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h3 className="text-lg font-semibold mb-4 text-[#385780]">Quick Links</h3>
                        <ul className="space-y-2">
                            {['Home', 'Courses', 'About Us', 'Success Stories', 'Blog'].map((link, index) => (
                                <motion.li
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ x: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <a href="#" className="text-gray-300 hover:text-white transition-colors">{link}</a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h3 className="text-lg font-semibold mb-4 text-[#385780]">Courses</h3>
                        <ul className="space-y-2">
                            {['Full Stack Development', 'Data Science', 'UI/UX Design', 'Mobile Development', 'DevOps'].map((course, index) => (
                                <motion.li
                                    key={index}
                                    variants={itemVariants}
                                    whileHover={{ x: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    <a href="#" className="text-gray-300 hover:text-white transition-colors">{course}</a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h3 className="text-lg font-semibold mb-4 text-[#385780]">Contact Us</h3>
                        <ul className="space-y-3">
                            <motion.li
                                variants={itemVariants}
                                className="flex items-start"
                            >
                                <MdLocationOn className="w-5 h-5 mt-1 flex-shrink-0 text-[#385780]" />
                                <span className="ml-2 text-gray-300">123 Tech Street, Colombo, Sri Lanka</span>
                            </motion.li>
                            <motion.li
                                variants={itemVariants}
                                className="flex items-center"
                            >
                                <MdEmail className="w-5 h-5 text-[#385780]" />
                                <a href="mailto:info@codinggura.com" className="ml-2 text-gray-300 hover:text-white transition-colors">info@codinggura.com</a>
                            </motion.li>
                            <motion.li
                                variants={itemVariants}
                                className="flex items-center"
                            >
                                <MdPhone className="w-5 h-5 text-[#385780]" />
                                <a href="tel:+94112345678" className="ml-2 text-gray-300 hover:text-white transition-colors">+94 112 345 678</a>
                            </motion.li>
                        </ul>
                    </motion.div>
                </motion.div>

                <motion.div
                    variants={itemVariants}
                    className="mt-12 pt-6 border-t border-[#385780] text-center text-gray-400 text-sm"
                >
                    <p>© {new Date().getFullYear()} Coding Gura Academy. All rights reserved.</p>
                    <div className="flex justify-center space-x-4 mt-2">
                        {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, index) => (
                            <motion.a
                                key={index}
                                variants={itemVariants}
                                href="#"
                                className="hover:text-white transition-colors"
                                whileHover={{ scale: 1.05 }}
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.footer>
    );
};

export default Footer;