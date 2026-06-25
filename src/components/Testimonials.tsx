import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Aman Sharma",
      role: "Business Owner",
      image: "https://www.shutterstock.com/shutterstock/videos/1111376699/thumb/9.jpg?ip=x480",
      content: "Excellent service! They fixed my laptop's screen in just 2 hours. Very professional and affordable.",
      rating: 5
    },
    {
      name: "Nehru kalyan",
      role: "Graphic Designer",
      image: "https://t4.ftcdn.net/jpg/07/47/06/25/360_F_747062504_1yP6ApWDfzhsaUVp01H8YXiol2XYCALq.jpg",
      content: "The team went above and beyond to recover my important files from a crashed hard drive. Highly recommended!",
      rating: 5
    },
    {
      name: "Meena Shakya",
      role: "Student",
      image: "https://i.pinimg.com/736x/9c/f4/da/9cf4daa1185e463bd67c6ac53de356be.jpg",
      content: "Fast and reliable service. They upgraded my laptop's RAM and installed an SSD - now it's faster than ever!",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">Read testimonials from our satisfied customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300">{testimonial.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;