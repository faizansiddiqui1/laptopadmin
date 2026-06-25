import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Moon, Sun, Laptop, Monitor  } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo2 from '../public/images/logo2.png'; // Make sure your logo is in the public/images folder

const Navbar = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    {
      name: 'Services',
      path: '/services',
      subItems: [
        {
          name: 'Laptop Repair',
          path: '/laptoprepair',
          icon: Laptop,
          description: 'Professional laptop repair services'
        },
        {
          name: 'Desktop Repair',
          path: '/desktoprepair',
          icon: Monitor,
          description: 'Complete desktop repair solutions'
        },
      
      ],
    },
    { name: 'Contact', path: '/contact' },
  ];

  // Add hover intent delay
  const handleMouseEnter = () => {
    const timer = setTimeout(() => setIsServicesOpen(true), 200);
    return () => clearTimeout(timer);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <motion.img
              src={logo2}
              alt="Laptop Admin Logo"
              className="h-12 w-auto" // Adjust size as needed
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            />
            <motion.span
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent hidden sm:inline-block"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Laptop Admin
            </motion.span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.subItems ? (
                  <div
                    className="flex items-center cursor-pointer text-gray-900 font-bold dark:text-gray-300 hover:text-blue-600 transition-colors"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <span className="font-medium ">{link.name}</span>
                    <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                      isServicesOpen ? 'rotate-180' : ''
                    }`} />
                    <AnimatePresence>
                      {isServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-xl py-3 mt-2"
                        >
                          {link.subItems.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              className="flex items-center px-4 py-3 text-gray-700 dark:text-gray-900 hover:bg-blue-50 dark:hover:bg-gray-700 group"
                            >
                              <span className="text-blue-600 dark:text-blue-400 mr-3">
                                {subItem.icon && <subItem.icon className="w-5 h-5" />}
                              </span>
                              <div>
                                <div className="font-medium">{subItem.name}</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {subItem.description}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                        
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`text-gray-900 dark:text-gray-300 hover:text-blue-600 transition-colors ${
                      location.pathname === link.path ? 'text-blue-900 font-bold' : ''
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors transform hover:scale-105"
            >
              Book a Call
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-2 space-y-1">
              {navLinks.map((link) => (
                <React.Fragment key={link.name}>
                  {link.subItems ? (
                    <>
                      <div
                        className="flex items-center justify-between px-3 py-2 text-gray-700 dark:text-gray-300"
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={`w-4 h-4 transform transition-transform ${
                            isServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                      {isServicesOpen && (
                        <div className="pl-6 space-y-1">
                          {link.subItems.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              className="block px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-blue-600"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </React.Fragment>
              ))}
              <Link
                to="/contact"
                className="block px-3 py-2 text-blue-600 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book a Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;