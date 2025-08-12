import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from "../../Context/LanguageContext.tsx";
import { Link, NavLink } from "react-router-dom";
import EmailForm from "../Emails/EmailForm.tsx";


function NavBar() {
  const { isSinhala, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const translations = {
    home: isSinhala ? "මුල් පිටුව" : "Home",
    courses: isSinhala ? "පාඨමාලා" : "Courses",
    about: isSinhala ? "අපි ගැන" : "About Us",
    lms: "LMS",
    join: isSinhala ? "අප හා එකතු වන්න" : "Join With Us",
    language: isSinhala ? "English" : "සිංහල"
  };

  return (
    <>
      <nav className={`fixed w-full text-white z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#253859]' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <div><img src="/main-logo.png" alt="Logo" className="w-auto h-12" /></div>

          <div className="hidden md:hidden lg:flex space-x-4 p-2">
            <Link to="/" >
              <button className="hover:text-gray-300 transition-colors mr-10">
                {translations.home}
              </button>
            </Link>
            <button
              onClick={() => scrollToSection('courses')}
              className="hover:text-gray-300 transition-colors mr-10"
            >
              {translations.courses}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-gray-300 transition-colors mr-10"
            >
              {translations.about}
            </button>
            <NavLink to="https://lms.codinggura.com/" >
              <button className="hover:text-gray-300 transition-colors mr-10">
                {translations.lms}
              </button>
            </NavLink>
          </div>

          <div className="flex items-center space-x-4">
            <div className="pt-2 relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-2 ${isScrolled ? 'bg-white/20' : 'bg-[#253859]/40'} text-gray-100 text-sm font-semibold py-3 px-4 rounded-full hover:text-gray-300 transition-colors`}
                onClick={toggleLanguage}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
                <span>{translations.language}</span>
              </motion.button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className={`hidden md:block ${isScrolled ? 'bg-white/20 text-white' : 'bg-[#253859] text-white'} text-sm font-semibold py-3 px-4 rounded-full hover:bg-gray-800 transition-colors`}
            >
              {translations.join}
            </button>

            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#253859] z-50 shadow-lg overflow-hidden"
            >
              <div className="flex flex-col space-y-4 p-4 max-w-7xl mx-auto">
                <Link to="/" >
                  <button className="hover:text-gray-300 transition-colors text-left">
                    {translations.home}
                  </button>
                </Link>
                <button
                  onClick={() => scrollToSection('courses')}
                  className="hover:text-gray-300 transition-colors text-left"
                >
                  {translations.courses}
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="hover:text-gray-300 transition-colors text-left"
                >
                  {translations.about}
                </button>
                <NavLink to="https://lms.codinggura.com/" >
                  <button className="hover:text-gray-300 transition-colors text-left">
                    {translations.lms}
                  </button>
                </NavLink>
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="bg-white text-[#253859] font-semibold py-2 px-4 rounded-full hover:bg-gray-100 transition-colors mt-2"
                >
                  {translations.join}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <EmailForm onClose={() => setIsModalOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default NavBar;