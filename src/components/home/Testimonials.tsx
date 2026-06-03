import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Mohammed",
    role: "Web Developer",
    content:
      "Excellent service and blazing fast speed! The support team is very responsive and solves problems quickly. Highly recommended.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    name: "Sarah Khalid",
    role: "Graphic Designer",
    content:
      "The best hosting service I've ever used. The website runs smoothly and the control panel is very easy to use.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    name: "Mohammed Ali",
    role: "E-commerce Owner",
    content:
      "Great products and excellent support. Website uptime is amazing and the staff is very professional.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-linear-to-br from-blue-50 to-purple-50">
      <div className="container-custom">
        <div className="text-center mb-12 ">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            What Our{" "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Customers Say
            </span>
          </h2>
          <p className="text-xl text-gray-600">
            Trust the voices of thousands of customers who trust our services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {testimonial.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
