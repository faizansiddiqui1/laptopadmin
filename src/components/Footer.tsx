import { Facebook,  Instagram, Mail, Phone, MapPin, Clock, MessageCircle as WhatsApp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">DigiFlow</h3>
            <p className="mb-4">Professional laptop and computer repair services in Noida Extension. Trusted by 5000+ customers.</p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1BQ6epz1Kk/" className="hover:text-blue-500 transition-colors"><Facebook className="w-6 h-6" /></a>
              <a href="https://www.instagram.com/admintech.yogesh?igsh=MTY1aWJucXVtNjloZA==" className="hover:text-blue-500 transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="https://wa.me/918386670345" className="hover:text-blue-500 transition-colors"><WhatsApp className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/laptoprepair" className="hover:text-blue-500 transition-colors">Laptop Repair Services</Link></li>
              <li><Link to="/desktoprepair" className="hover:text-blue-500 transition-colors">Desktop Repair Services</Link></li>
              <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Shop Address</Link></li>
              <li><Link to="/about" className="hover:text-blue-500 transition-colors">About us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Contact us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <div className="space-y-3">
              <p className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                +91 83866-70345
              </p>
              <p className="flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                admintech.yogesh@gmail.com
              </p>
              <p className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Dr residency plot no 47 near BLS WORD SCHOOL Sector 16b Greater Noida West
              </p>
              <p className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Mon-Sat: 10:00 AM - 9:00 PM
              </p>
            </div>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Service Areas</h4>
            <ul className="space-y-2">
              <li>Noida Extension</li>
              <li>Greater Noida West</li>
              <li>Sector 16B Noida</li>
              <li>Crossings Republik</li>
              <li>Noida Extension</li>
              <li>Greater Noida West</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="text-center">
            <p>&copy; 2025 Laptop Admin. All rights reserved.</p>
            <Link to="/developerinfo" className="text-blue-500 hover:text-blue-600 transition-colors">Developer Information</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;