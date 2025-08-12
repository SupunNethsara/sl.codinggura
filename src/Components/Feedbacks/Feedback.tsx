import { useState, useRef, useEffect } from 'react';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { motion, useAnimation, useInView } from 'framer-motion';

type Feedback = {
    id: number;
    name: string;
    role: string;
    comment: string;
    rating: number;
    avatar: string;
    date: string;
};

const Feedback = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [touchStart, setTouchStart] = useState(0);
    const [touchEnd, setTouchEnd] = useState(0);
    const carouselRef = useRef<HTMLDivElement>(null);
    const controls = useAnimation();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, amount: 0.5 });

    const feedbacks: Feedback[] = [
        {
            id: 1,
            name: 'Nadl',
            role: 'Student in IIT',
            comment: 'Kalpana de Silva is an exceptional software development instructor who combines deep expertise with a clear, engaging teaching style. His practical, up-to-date lessons and hands-on activities make complex concepts easy to grasp, while his patience and approachability ensure every student\'s success. Highly recommended!',
            rating: 5,
            avatar: '/nadi.jpg',
            date: '2 weeks ago'
        },
        {
            id: 2,
            name: 'Thushan Wickramaarachchi',
            role: 'Senior Systems Engineer | Courtaulds Trading Company (Pvt) Ltd',
            comment: 'Highly recommended! The lecturer clearly explains concepts from basics to advanced, offers personal attention, and shares valuable industry insights. His practical training fully prepares students for a career in full stack web development.',
            rating: 5,
            avatar: 'Thushan.jpg',
            date: '1 month ago'
        },
        {
            id: 3,
            name: 'pasindu Lakshan',
            role: 'ICBT Student',
            comment: 'Learning with Coding Gura Academy is truly transformative. The lessons are clear and practical, making complex concepts easy to grasp. The instructors are patient, passionate, and dedicated to each student\'s success. Beyond coding, they inspire confidence and a love for problem-solving. Coding Gura Academy is where potential grows into achievement.',
            rating: 5,
            avatar: 'pasindu.jpg',
            date: '3 days ago'
        },
        {
            id: 4,
            name: 'Kaveesha',
            role: 'ICBT Student',
            comment:'I had an excellent experience with Coding Gura Academy\'s React and Laravel training. The instructors provided clear, practical lessons from basics to advanced topics, using real-life examples and offering quick support. The well-structured curriculum gave me a complete view of modern full-stack development. Highly recommended for anyone wanting strong web development skills.',
            rating: 5,
            avatar: '/kaveesha.jpg',
            date: '2 weeks ago'
        }
    ];

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [isInView, controls]);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? feedbacks.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev === feedbacks.length - 1 ? 0 : prev + 1));
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (touchStart - touchEnd > 50) {
            handleNext();
        } else if (touchStart - touchEnd < -50) {
            handlePrev();
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [activeIndex]);

    const cardVariants = {
        hidden: { opacity: 0, y: 50, rotateY: 15 },
        visible: {
            opacity: 1,
            y: 0,
            rotateY: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const
            }
        }
    };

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

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={containerVariants}
            className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white"
        >
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={containerVariants}
                    className="text-center mb-8 sm:mb-12"
                >
                    <motion.h2
                        variants={cardVariants}
                        className="text-3xl sm:text-3xl font-extrabold text-[#395880]"
                    >
                        What Our Students Say
                    </motion.h2>
                    <motion.p
                        variants={cardVariants}
                        className="mt-2 sm:mt-3 max-w-2xl mx-auto text-base sm:text-xl text-gray-600"
                    >
                        Hear from those who've transformed their careers with us
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    className="relative"
                >
                    <div className="md:hidden flex justify-between w-full px-2 absolute top-1/2 -translate-y-1/2 z-10">
                        <motion.button
                            variants={cardVariants}
                            onClick={handlePrev}
                            className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 border border-gray-200"
                            aria-label="Previous feedback"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaChevronLeft className="text-[#395880] text-sm" />
                        </motion.button>
                        <motion.button
                            variants={cardVariants}
                            onClick={handleNext}
                            className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 border border-gray-200"
                            aria-label="Next feedback"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaChevronRight className="text-[#395880] text-sm" />
                        </motion.button>
                    </div>

                    <motion.button
                        variants={cardVariants}
                        onClick={handlePrev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 hidden md:block border border-gray-200 hover:shadow-xl hover:-translate-x-1"
                        aria-label="Previous feedback"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FaChevronLeft className="text-[#395880] text-xl" />
                    </motion.button>

                    <motion.button
                        variants={cardVariants}
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 hidden md:block border border-gray-200 hover:shadow-xl hover:translate-x-1"
                        aria-label="Next feedback"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FaChevronRight className="text-[#395880] text-xl" />
                    </motion.button>

                    <div
                        ref={carouselRef}
                        className="relative overflow-hidden h-[400px] sm:h-[400px] md:h-[450px] flex items-center"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <div className="w-full px-2 sm:px-4">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5 }}
                                className="p-4 sm:p-6 md:p-8 rounded-xl shadow-2xl bg-white text-[#395880] mx-auto max-w-4xl border border-gray-100
                                transform transition-all duration-500 hover:shadow-3xl hover:-translate-y-1"
                                style={{
                                    transformStyle: 'preserve-3d',
                                    perspective: '1000px'
                                }}
                                whileHover={{
                                    rotateY: 2,
                                    rotateX: 1,
                                    scale: 1.01,
                                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
                                }}
                            >
                                <div className="flex items-start">
                                    <FaQuoteLeft className="text-xl sm:text-2xl mr-2 sm:mr-4 mt-1 flex-shrink-0 text-[#395880]" />
                                    <div>
                                        <p className="italic mb-4 sm:mb-6 text-gray-700 text-sm sm:text-base md:text-lg">{feedbacks[activeIndex].comment}</p>
                                        <div className="flex mb-3 sm:mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    whileHover={{ scale: 1.2 }}
                                                    transition={{ type: 'spring', stiffness: 300 }}
                                                >
                                                    <FaStar
                                                        className={`${i < feedbacks[activeIndex].rating
                                                            ? 'text-yellow-400'
                                                            : 'text-gray-300'} text-sm sm:text-base`}
                                                    />
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center mt-4 sm:mt-6">
                                    <motion.img
                                        src={feedbacks[activeIndex].avatar}
                                        alt={feedbacks[activeIndex].name}
                                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-blue-100"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: 'spring', stiffness: 400 }}
                                    />
                                    <div className="ml-3 sm:ml-4">
                                        <h4 className="font-semibold text-sm sm:text-base text-gray-800">{feedbacks[activeIndex].name}</h4>
                                        <p className="text-xs sm:text-sm text-gray-600">{feedbacks[activeIndex].role}</p>
                                        <p className="text-xs mt-0.5 sm:mt-1 text-gray-500">{feedbacks[activeIndex].date}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    <motion.div
                        variants={cardVariants}
                        className="flex justify-center mt-6 sm:mt-10 space-x-2"
                    >
                        {feedbacks.map((_, index) => (
                            <motion.button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-[#253859] sm:w-6 w-4' : 'bg-gray-300 hover:bg-gray-400'}`}
                                aria-label={`Go to feedback ${index + 1}`}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                            />
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-blue-100 rounded-full opacity-20 -z-10"
                initial={{ x: -50, y: -50 }}
                animate={{
                    x: [0, 20, 0],
                    y: [0, 20, 0],
                    rotate: [0, 10, 0]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 sm:h-48 bg-blue-200 rounded-full opacity-10 -z-10"
                initial={{ x: 50, y: 50 }}
                animate={{
                    x: [0, -30, 0],
                    y: [0, -30, 0],
                    rotate: [0, -15, 0]
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
        </motion.div>
    );
};

export default Feedback;