import { motion } from 'framer-motion';
import { Wrench, Clock, Shield, Cpu, Zap, CheckCircle2 } from 'lucide-react';
import laptopadmin from '../public/images/laptopadmin.png';
import { Link } from 'react-router-dom';

const LaptopRepairPage = () => {
  const repairServices = [
    {

      icon: Wrench,
      title: "Hardware Repairs",
      description: "Screen replacement, keyboard fixes, battery replacement, and more",
      price: "Starting from ₹350",
      features: ["Free Diagnosis", "90-Day Warranty", "1-Hour Response"]

    },
    {
      icon: Shield,
      title: "Virus Removal",
      description: "Complete system cleanup and protection from malware",
      price: "Starting from ₹350",
      features: ["Deep Scan", "Antivirus Setup", "Security Tips"]


    },
    {
      icon: Cpu,
      title: "Performance Upgrade",
      description: "RAM upgrade, SSD installation, system optimization",
      price: "Starting from ₹350",
      features: ["Speed Boost", "Storage Upgrade", "Memory Enhancement"]


    },
    {
      icon: Zap,
      title: "Express Service",
      description: "Same-day emergency repairs for urgent cases",
      price: "Starting from ₹350",
      features: ["4-Hour Service", "Priority Support", "Instant Quote"]

    }
  ];

  const brands = ["Dell", "HP", "Lenovo", "Apple", "Asus", "Acer", "Microsoft", "MSI"];

  return (
    <div className="pt-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section with Video Background */}
      <div className="relative h-[600px] overflow-hidden bg-black/80">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/laptop-repair.mp4" type="video/mp4" />
        </video>
        
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Expert Laptop
              <span className="text-blue-400"> Repair Services</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Professional repairs with quick turnaround time and lifetime warranty on all services
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105">
                Get Free Diagnosis
              </button>
              </Link>

              <Link to="/services">
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg hover:bg-white/20 transition-all">
                View Services
              </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Brands Section */}
      <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-md py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gray-600 dark:text-gray-400">Authorized Service Center for</p>
          </div>
          <div className="flex justify-center flex-wrap gap-8">
            {brands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-gray-600 dark:text-gray-400 font-semibold"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Repair Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Professional solutions for all your laptop problems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {repairServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="p-6">
                <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-xl inline-block mb-4">
                  <service.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-400">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-blue-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <p className="text-blue-600 dark:text-blue-400 font-bold text-xl">
                  {service.price}
                </p>
              </div>
              <div className="px-6 pb-6">
                <button className="w-full bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-blue-600 dark:bg-blue-700 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/circuit-pattern.svg')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Why Choose Our Laptop Repair Service?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <Shield className="w-6 h-6 text-blue-200 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Lifetime Warranty</h3>
                    <p className="text-blue-100">All our repairs come with lifetime warranty coverage</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-blue-200 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Quick Turnaround</h3>
                    <p className="text-blue-100">Most repairs completed within 24-48 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Wrench className="w-6 h-6 text-blue-200 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Genuine Parts</h3>
                    <p className="text-blue-100">We only use authentic manufacturer parts</p>
                  </div>
                </div>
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
                alt="Laptop Repair Expert" 
                className="rounded-2xl shadow-2xl"
              />


              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
                <p className="text-3xl font-bold text-blue-600">15+ Years</p>
                <p className="text-gray-600 dark:text-gray-300">Experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Fix Your Laptop?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Get professional laptop repair service with our lifetime warranty and free diagnosis
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105">
                Contact us
              </button>
              </Link>

              <Link to="/desktoprepair">
              <button className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-all">
                Desktop Repair
              </button>
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LaptopRepairPage; 