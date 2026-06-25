import { motion } from 'framer-motion';
import { Cpu, HardDrive, Zap, Settings, CheckCircle } from 'lucide-react';
import laptopadmin from '../public/images/laptopadmin.png';
import { Link } from 'react-router-dom';


const DesktopRepairPage = () => {
  const repairServices = [
    {
      icon: Cpu,
      title: "CPU & Motherboard Repair",
      description: "Expert diagnostics and repair of processor and motherboard issues",
      price: "From ₹350"
    },


    {
      icon: HardDrive,
      title: "Storage Solutions",
      description: "HDD/SSD upgrades, data recovery, and storage optimization",
      price: "From ₹350"
    },


    {
      icon: Zap,
      title: "Power Supply Service",
      description: "PSU testing, replacement, and electrical troubleshooting",
      price: "From ₹350"
    },


    {
      icon: Settings,
      title: "Performance Optimization",
      description: "System tuning, overclocking, and cooling solutions",
      price: "From ₹350"
    }
  ];



  const features = [
    "Custom PC Building",
    "Gaming PC Optimization",
    "Liquid Cooling Installation",
    "Hardware Upgrades",
    "Dust Cleaning & Maintenance",
    "Windows OS Installation",
    "Driver Updates",
    "Anti-virus Setup"
  ];

  return (
    <div className="pt-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section with Parallax Effect */}
      <div className="relative overflow-hidden bg-gray-900 py-24">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/desktop-repair-hero.jpg')",
              filter: "brightness(0.3)"
            }}
          />
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
              Professional Desktop<br />
              <span className="text-blue-400">Repair Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Expert desktop computer repairs and upgrades with state-of-the-art diagnostics
            </p>
            <Link to="/contact">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105">
              Get Free Diagnosis
            </button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Services Grid with Hover Effects */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Desktop Repair Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Comprehensive solutions for all your desktop computer needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {repairServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg inline-block mb-4">
                <service.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {service.description}
              </p>
              <p className="text-blue-600 dark:text-blue-400 font-semibold">
                {service.price}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Section with Animation */}
      <div className="bg-gray-100 dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose Our Desktop Service?
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src={laptopadmin} 
                alt="Desktop Repair Technician" 
                className="rounded-2xl shadow-2xl"
              />

              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-xl">
                <p className="text-2xl font-bold">15+ Years</p>
                <p>Experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 dark:bg-blue-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Fix Your Desktop?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get professional desktop repair service with our 90-day warranty
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/contact">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors">
                Contact Us
              </button>
            </Link>


            <Link to="/laptoprepair">
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors">
              Laptop Repair
            </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DesktopRepairPage; 