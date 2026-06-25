import { motion } from 'framer-motion';
import { Users, Award, Building2, Trophy, CheckCircle, BarChart3 } from 'lucide-react';

import laptopadmin from '../public/images/laptopadmin.png';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const stats = [
    {
      number: "15+",
      label: "Years Experience",
      icon: Building2,
    },
    {
      number: "5000+",
      label: "Repairs Completed",
      icon: Trophy,
    },

    {
      number: "99%",
      label: "Customer Satisfaction",
      icon: Users,
    },
    {
      number: "24/7",
      label: "Support Available",
      icon: Award,
    },
  ];

  const expertise = [
    {
      title: "Laptop Repair",
      description: "Specialized in all major brands including Dell, HP, Lenovo, Apple, and more. We handle everything from screen replacements to motherboard repairs.",
      services: [
        "Screen Replacement",
        "Keyboard Repair",
        "Battery Replacement",
        "Motherboard Repair",
        "Data Recovery",
        "Virus Removal"
      ]
    },
    {
      title: "Desktop Repair",
      description: "Complete desktop computer repair and upgrade services for both personal and business computers.",
      services: [
        "Hardware Upgrades",
        "Custom PC Building",
        "Power Supply Repair",
        "CPU/GPU Installation",
        "Cooling System Setup",
        "Performance Optimization"
      ]
    },
    {
      title: "Business IT Solutions",
      description: "Comprehensive IT support and maintenance services for businesses of all sizes.",
      services: [
        "Network Setup",
        "Server Maintenance",
        "Cloud Solutions",
        "IT Consulting",
        "Security Services",
        "Regular Maintenance"
      ]
    }
  ];

  return (
    <div className="pt-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-blue-600 dark:bg-blue-700">
        <div className="absolute inset-0 bg-[url('/images/circuit-pattern.svg')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About Our Tech Repair Center
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              With over 15 years of experience, we're your trusted partner for all computer repair needs.
              Our certified technicians deliver professional service with guaranteed satisfaction.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-lg">
                  <stat.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.number}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission & Values
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              We strive to provide the highest quality repair services while maintaining 
              transparency, integrity, and customer satisfaction. Our team is committed to 
              staying ahead of the latest technological advances to offer you the best solutions.
            </p>
            <div className="space-y-4">
              {[
                "Customer-First Approach",
                "Transparent Pricing",
                "Quality Guaranteed",
                "Rapid Response Time"
              ].map((value, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700 dark:text-gray-200">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src={laptopadmin} 
              alt="Our Repair Center"
              className="rounded-2xl shadow-2xl"
            />

            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-6 h-6 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900 dark:text-white">98%</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300">Success Rate</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Expertise Section */}
      <div className="bg-gray-100 dark:bg-gray-800/50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Areas of Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Comprehensive solutions for all your technology needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {item.description}
                </p>
                <ul className="space-y-3">
                  {item.services.map((service, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700 dark:text-gray-200">{service}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us today for a free diagnosis and experience our professional repair services
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all">
              Contact us
            </button>
            </Link>

            <Link to="/services">
            <button className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">
             Our Services
            </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage; 