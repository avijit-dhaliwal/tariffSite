"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Family of 4',
    quote: 'Finn Consulting took the confusion out of health insurance for our family. Their personalized approach helped us find coverage that meets all our needs while staying within our budget.',
    rating: 5,
    image: '/images/testimonial-1.jpg',
  },
  {
    name: 'Michael Chen',
    role: 'Small Business Owner',
    quote: 'As a business owner, I needed health insurance options for both myself and my employees. The team at Finn Consulting provided exceptional service and found plans that work for everyone.',
    rating: 5,
    image: '/images/testimonial-2.jpg',
  },
  {
    name: 'Emma Rodriguez',
    role: 'Freelance Designer',
    quote: 'I was worried about finding affordable health insurance as a freelancer. Amrit and his team found me a plan that offers great coverage at a price I can actually afford.',
    rating: 5,
    image: '/images/testimonial-3.jpg',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-primary-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="section-heading">What Our Clients Say</h2>
          <p className="section-subheading mx-auto">
            Hear from families and individuals who have found their perfect health insurance coverage with Finn Consulting.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 relative"
            >
              <div className="absolute -top-5 -right-5 bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center">
                <FaQuoteLeft className="text-primary-500" />
              </div>
              
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-6 italic">{testimonial.quote}</p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 bg-white rounded-xl shadow-md p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to find your perfect coverage?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients who have found the right health insurance solution with Finn Consulting.
          </p>
          <a href="#contact" className="btn-primary mx-auto">
            Get Your Free Quote Today
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  );
};

export default Testimonials; 