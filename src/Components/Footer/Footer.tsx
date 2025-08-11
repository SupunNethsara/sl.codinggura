import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTiktok } from "react-icons/fa6";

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

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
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

  const socialMedia = [
    { Icon: FaFacebook, url: "https://web.facebook.com/profile.php?id=61554020794717" },
    { Icon: FaTiktok, url: "https://www.tiktok.com/@sl.codinggura?_t=ZS-8ymsDSUVi32&_r=1" },
    { Icon: FaInstagram, url: "" },
    { Icon: FaLinkedin, url: "https://www.linkedin.com/company/codinggura/" },
    { Icon: FaYoutube, url: "https://www.youtube.com/@slcodinggura" }
  ];

  return (
    <motion.footer
      id="contact"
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
            <img src="/main-logo.png" alt="Logo" className="h-16 w-auto" />
            <p className="text-gray-300">
              Transforming careers through quality tech education. Join us on the journey to mastery.
            </p>
            <div className="flex space-x-4 pt-2">
              {socialMedia.map(({ Icon, url }, index) => (
                <motion.a
                  key={index}
                  variants={itemVariants}
                  href={url}
                  className="text-gray-300 hover:text-white transition-colors"
                  whileHover={{ y: -3 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4 text-[#385780]">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'Home', id: 'home' },
                { name: 'Courses', id: 'courses' },
                { name: 'About Us', id: 'about' },
                { name: 'Success Stories', id: 'feedback' },
                { name: 'Blog', url: '' }
              ].map((item, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {item.id ? (
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-gray-300 hover:text-white transition-colors text-left w-full"
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link to={item.url || '#'} className="text-gray-300 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4 text-[#385780]">Courses</h3>
            <ul className="space-y-2">
              {[
                { name: 'Full Stack Development', path: '' },
                { name: 'Laravel', path: '' },
                { name: 'React Native', path: '' },
                { name: 'UI/UX Design', path: '' },
              ].map((course, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Link
                    to={course.path}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {course.name}
                  </Link>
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
                <span className="ml-2 text-gray-300">Nugegoda, Colombo, Sri Lanka</span>
              </motion.li>
              <motion.li
                variants={itemVariants}
                className="flex items-center"
              >
                <MdEmail className="w-5 h-5 text-[#385780]" />
                <a
                  href="mailto:kalpanaudara058@gmail.com"
                  className="ml-2 text-gray-300 hover:text-white transition-colors"
                >
                  kalpanaudara058@gmail.com
                </a>
              </motion.li>
              <motion.li
                variants={itemVariants}
                className="flex items-center"
              >
                <MdPhone className="w-5 h-5 text-[#385780]" />
                <a
                  href="tel:+94763330844"
                  className="ml-2 text-gray-300 hover:text-white transition-colors"
                >
                  +94 763 330 844
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-12 pt-6 border-t border-[#385780] text-center text-gray-400 text-sm"
        >
          <p>© {new Date().getFullYear()} Coding Gura Academy. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;