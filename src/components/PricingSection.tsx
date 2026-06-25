import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingSection = () => {
  const services = [
    {
      category: "Laptop Repairs",
      items: [
        { service: "Display Replacement", info: "Professional Screen Repair" },
        { service: "Keyboard Replacement", info: "All Brands Available" },
        { service: "Battery Replacement", info: "Genuine Parts" },
        { service: "Motherboard Repair", info: "Expert Diagnosis" },
        { service: "Gaming Laptop Service", info: "Performance Tuning" },
        { service: "Virus Removal", info: "Complete Protection" }
      ]
    },
    {
      category: "Desktop Services",
      items: [
        { service: "CPU Repair", info: "All Processors" },
        { service: "Power Supply Replacement", info: "Certified Parts" },
        { service: "RAM Upgrade", info: "Performance Boost" },
        { service: "HDD to SSD Upgrade", info: "Speed Enhancement" },
        { service: "Graphics Card Installation", info: "Expert Setup" },
        { service: "OS Installation", info: "All Windows Versions" }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Service Details</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Professional repair services for all your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((category, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
              <div className="bg-blue-600 p-6">
                <h3 className="text-2xl font-bold text-white">{category.category}</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  {category.items.map((item, index) => (
                    <li key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Check className="w-5 h-5 text-blue-500 mr-2" />
                        <span className="text-gray-700 dark:text-gray-300">{item.service}</span>
                      </div>
                      <span className="text-sm text-blue-600 dark:text-blue-400">{item.info}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">Contact us for a personalized quote</p>
          <Link to="/contact">
            <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors">
              Request Quote
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;