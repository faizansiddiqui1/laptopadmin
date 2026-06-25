import { Laptop, Monitor, Cpu, HardDrive, Wifi, Shield, Wrench, Clock } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
    </div>
    <h3 className="text-xl font-semibold mb-2 dark:text-white">{title}</h3>
    <p className="text-gray-600 dark:text-gray-300">{description}</p>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: Laptop,
      title: "Laptop Repair",
      description: "Expert repairs for all laptop brands including screen replacement, keyboard fixes, and hardware upgrades."
    },
    {
      icon: Monitor,
      title: "Desktop Service",
      description: "Complete desktop computer repairs and maintenance, from hardware troubleshooting to performance optimization."
    },
    {
      icon: Cpu,
      title: "Component Upgrade",
      description: "Professional installation of RAM, SSDs, graphics cards, and other hardware components."
    },
    {
      icon: HardDrive,
      title: "Data Recovery",
      description: "Advanced data recovery services for failed hard drives, corrupted storage, and accidental deletions."
    },
    {
      icon: Wifi,
      title: "Network Setup",
      description: "Professional networking solutions including Wi-Fi setup, troubleshooting, and security configuration."
    },
    {
      icon: Shield,
      title: "Virus Removal",
      description: "Comprehensive virus and malware removal with advanced security software installation."
    },
    {
      icon: Wrench,
      title: "Maintenance",
      description: "Regular maintenance services to keep your computer running at peak performance."
    },
    {
      icon: Clock,
      title: "Express Service",
      description: "Same-day repair service for urgent computer problems and emergencies."
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Professional computer repair services for all your needs</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;