"use client";

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="section-heading">About Finn Consulting</h2>
          <p className="section-subheading mx-auto">
            We are dedicated to providing personalized health insurance solutions that protect what matters most to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="relative z-10 rounded-xl overflow-hidden shadow-lg bg-gray-200 h-80 md:h-96">
                <img 
                  src="/images/ceo-portrait.jpg" 
                  alt="Amrit Dhaliwal, CEO of Finn Consulting" 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary-500 w-32 h-32 rounded-lg"></div>
              <div className="absolute -top-4 -left-4 bg-accent-500 w-20 h-20 rounded-lg"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Our Mission</h3>
              <p className="text-gray-600 text-lg">
                At Finn Consulting, we believe everyone deserves access to quality healthcare without financial stress. 
                Our mission is to simplify the complex world of health insurance and provide tailored solutions that 
                meet the unique needs of each client.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Leadership</h3>
              <p className="text-gray-600 mb-4 text-lg">
                Founded by Amrit Dhaliwal, Finn Consulting brings together a team of experienced insurance professionals 
                with a passion for client service. Our CEO's vision is to transform how people experience health insurance, 
                making it more accessible, understandable, and personalized.
              </p>
              
              <div className="flex items-center gap-4">
                <div className="h-1 w-12 bg-primary-500"></div>
                <p className="font-bold text-primary-700">Amrit Dhaliwal, CEO</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-primary-500 mb-2">15+</div>
                <p className="text-gray-600">Years of industry experience</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-primary-500 mb-2">98%</div>
                <p className="text-gray-600">Client satisfaction rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About; 