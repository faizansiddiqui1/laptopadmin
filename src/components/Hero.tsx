import { ArrowRight, Laptop, Shield, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import ltpadmin1 from '../public/images/ltpadmin1.png';
import { Link } from 'react-router-dom';

const Hero = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-gray-900 to-black opacity-90"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)]">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Professional
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
                {" "}Computer Repair{" "}
              </span>
              Services
            </h1>

            <p className="text-xl text-gray-300">
              Expert repair services for all your tech needs. We specialize in laptop, desktop, 
              and motherboard repairs with industry-leading warranty coverage.
            </p>

            {/* Features List */}
            <div className="space-y-4">
              {[
                "Advanced Diagnostic Equipment",
                "Certified Repair Technicians",
                "Same-Day Emergency Service",
                "Genuine Parts Guarantee"
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 * index }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-200">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-6"
              {...fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <Link to="/contact">
              <button className="group bg-gradient-to-r from-blue-600 to-blue-500 text-white px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:scale-105 flex items-center gap-2">
                Book Repair Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              </Link>

              <Link to="/services">
              <button className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Our Services
              </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={ltpadmin1}
                alt="Computer Repair Expert"
                className="w-full h-auto rounded-2xl"
              />
              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <Shield className="w-10 h-10 text-blue-600" />
                  <div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">15+</p>
                    <p className="text-gray-600 dark:text-gray-300">Years Experience</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Service Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl"
            >
              <div className="flex items-center gap-3">
                <Laptop className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Fast Repairs</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Same Day Service</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;