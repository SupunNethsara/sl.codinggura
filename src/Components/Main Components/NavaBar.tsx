import { useState } from 'react';

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className=" absolute w-full  text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <div><img src="/main-logo.png" alt="Logo" className="w-auto h-12" /></div>

        <div className="hidden md:flex space-x-6 p-2">
          <button className="hover:text-gray-300 transition-colors mr-10">Home</button>
          <button className="hover:text-gray-300 transition-colors mr-10">Courses</button>
          <button className="hover:text-gray-300 transition-colors mr-10">About US</button>
          <button className="hover:text-gray-300 transition-colors mr-10">LMS</button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="pt-2">
            <button className="flex items-center space-x-2 bg-[#253859]/40 text-gray-100 text-sm font-semibold py-3 px-4 rounded-full hover:text-gray-300 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
            </button>
          </div>
          <button className="hidden md:block bg-[#253859] text-gray-100 text-sm font-semibold py-3 px-4 rounded-full hover:bg-gray-100 transition-colors">
            Join With Us
          </button>

          <button className="md:hidden" onClick={toggleMenu}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-[#253859] z-50 shadow-lg">
          <div className="flex flex-col space-y-4 p-4 max-w-7xl mx-auto">
            <button className="hover:text-gray-300 transition-colors text-left py-2">Home</button>
            <button className="hover:text-gray-300 transition-colors text-left py-2">Courses</button>
            <button className="hover:text-gray-300 transition-colors text-left py-2">About</button>
            <button className="hover:text-gray-300 transition-colors text-left py-2">Contact</button>
            <button className="bg-white text-[#253859] font-semibold py-2 px-4 rounded-full hover:bg-gray-100 transition-colors mt-2">
              Join With Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
