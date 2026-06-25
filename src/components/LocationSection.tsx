import { MapPin, Phone, Clock } from 'lucide-react';

const LocationSection = () => {
  const location = {
    area: "Greater Noida West",
    address: "Dr residency plot no 47 near BLS WORD SCHOOL Sector 16b Greater Noida West",
    phone: "+91 98765-43210",
    timing: "10:00 AM - 9:00 PM",
    mapsUrl: "https://maps.app.goo.gl/f9EZeekDerLsA7ff6"
  };

  const handleGetDirections = () => {
    window.open(location.mapsUrl, '_blank');
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Visit Our Store</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Conveniently located in Greater Noida West</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{location.area}</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <p className="text-gray-600 dark:text-gray-300">{location.address}</p>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
                <p className="text-gray-600 dark:text-gray-300">{location.phone}</p>
              </div>
              <div className="flex items-center">
                <Clock className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
                <p className="text-gray-600 dark:text-gray-300">{location.timing}</p>
              </div>
            </div>
            <button 
              onClick={handleGetDirections}
              className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Directions
            </button>
          </div>

          <div className="mt-12 bg-blue-50 dark:bg-blue-900/30 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Service Coverage Areas</h3>
            <div className="grid grid-cols-2 gap-4">
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Greater Noida West</li>
                <li>• Gaur City</li>
                <li>• Noida Extension</li>
              </ul>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Sector 16</li>
                <li>• Crossings Republik</li>
                <li>• Knowledge Park</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;