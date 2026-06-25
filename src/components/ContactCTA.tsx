import { Phone, Mail, MapPin } from 'lucide-react';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const ContactCTA = () => {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      if (form.current) {
        const formData = {
          to_name: "Laptop Admin",
          from_name: (form.current.elements.namedItem('name') as HTMLInputElement).value,
          message: (form.current.elements.namedItem('message') as HTMLTextAreaElement).value,
          reply_to: (form.current.elements.namedItem('email') as HTMLInputElement).value,
          phone: (form.current.elements.namedItem('phone') as HTMLInputElement).value,
          service: (form.current.elements.namedItem('service') as HTMLSelectElement).value,
        };

        const result = await emailjs.send(
          'service_8qtzdhk',
          'template_cq2ik5i',
          formData,
          'boQPeWK6PRoeDHZ4u'
        );

        if (result.text === 'OK') {
          setSubmitStatus({
            type: 'success',
            message: 'Thank you! Your message has been sent successfully.'
          });
          if (form.current) {
            form.current.reset();
          }
        }
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Sorry, something went wrong. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-blue-600 dark:bg-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Need Computer & Laptop Repair?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact us now for quick and professional computer & laptop repair services. We're here to help!
            </p>
            <div className="space-y-4">
              <div className="flex items-center text-white">
                <Phone className="w-6 h-6 mr-3" />
                <span className="text-lg">+91 8386670345</span>
              </div>
              <div className="flex items-center text-white">
                <Mail className="w-6 h-6 mr-3" />
                <span className="text-lg">admintech.yogesh@gmail.com</span>
              </div>
              <div className="flex items-center text-white">
                <MapPin className="w-6 h-6 mr-3" />
                <span className="text-lg">Dr residency plot no 47 near BLS WORD SCHOOL Sector 16b Greater Noida West</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-6 dark:text-white">Request Service</h3>
            
            {/* Status Message */}
            {submitStatus.type && (
              <div
                className={`mb-6 p-4 rounded-lg ${
                  submitStatus.type === 'success'
                    ? 'bg-green-100 text-green-700 dark:bg-green-800/30 dark:text-green-400'
                    : 'bg-red-100 text-red-700 dark:bg-red-800/30 dark:text-red-400'
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <form ref={form} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Your Name" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>  
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Enter Your Email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Enter Your Phone Number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Service Needed</label>
                <select 
                  name="service"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="">Select a service</option>
                  <option value="Laptop Repair">Laptop Repair</option>
                  <option value="Desktop Repair">Desktop Repair</option>
                  <option value="Data Recovery">Data Recovery</option>
                  <option value="Virus Removal">Virus Removal</option>
                  <option value="Hardware Upgrade">Hardware Upgrade</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                <textarea
                  name="message"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  rows={4}
                  placeholder="Describe your issue"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Sending...
                  </>
                ) : (
                  'Submit Request'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;