import { motion } from 'framer-motion';
import { Laptop, Monitor, HardDrive, Wifi } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ServicesPage = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Laptop,
      title: "Laptop Repair",
      description: "Expert repairs for all laptop brands including screen replacement, keyboard fixes, and hardware upgrades.",
      features: ["Dead Laptop Repair", "Laptop Hang and slow response", "No power on repair", "Screen Replacement", "Keyboard Repair",
        "Battery Replacement", "Motherboard Repair", "Laptop RAM reapir and replacement", "Mac motherboard repair", "Laptop body repair"],
      route: "/laptoprepair"
    },
    {
      icon: Monitor,
      title: "Desktop Service",
      description: "Complete desktop computer repairs and maintenance, from hardware troubleshooting to performance optimization.",
      features: ["Hardware Diagnostics", "Performance Tuning", "Component Upgrade", "Custom Builds", "Desktop body repair",
        "Desktop screen repair", "Desktop keyboard repair", "Desktop mouse repair", "Desktop power supply repair",

        "Desktop WiFi repair",],
      route: "/desktoprepair"
    },
    {
      icon: HardDrive,
      title: "Data Recovery",
      description: "Professional data recovery services for all storage devices with high success rate.",
      features: ["Hard Drive Recovery", "SSD Recovery", "Deleted File Recovery", "Backup Solutions"],
      route: "/contact"
    },
    {
      icon: Wifi,
      title: "Network Solutions",
      description: "Complete networking solutions for home and business including setup and troubleshooting.",
      features: ["Network Setup", "WiFi Installation", "Security Configuration", "Troubleshooting"],
      route: "/contact"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="pt-20 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-600 dark:bg-blue-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Professional computer repair services with guaranteed satisfaction. Fast, reliable, and affordable solutions for all your tech needs.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className="p-8">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300">
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(service.route)}
                  className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  Learn More
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Contact us now for quick and professional computer repair services
            </p>
            <Link to="/contact">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors transform hover:scale-105">
                Book a Service
              </button>
            </Link>  
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;