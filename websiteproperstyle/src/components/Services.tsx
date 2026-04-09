"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaUserFriends, FaBriefcaseMedical, FaChartLine, FaBuilding, FaRegHospital, FaTooth, FaHeartbeat } from 'react-icons/fa';

const serviceItems = [
  {
    icon: <FaShieldAlt className="w-6 h-6" />,
    title: 'Family Health Protection',
    description: 'Comprehensive coverage designed to protect your entire family with customized plans that grow with your needs.',
    color: 'primary',
  },
  {
    icon: <FaUserFriends className="w-6 h-6" />,
    title: 'Individual Plans',
    description: 'Personalized health insurance solutions tailored to your specific needs, lifestyle, and budget constraints.',
    color: 'accent',
  },
  {
    icon: <FaBriefcaseMedical className="w-6 h-6" />,
    title: 'Specialized Coverage',
    description: 'Targeted plans for specific health needs, including dental, vision, and specialized medical conditions.',
    color: 'secondary',
  },
  {
    icon: <FaChartLine className="w-6 h-6" />,
    title: 'Insurance Consulting',
    description: 'Expert guidance to navigate complex insurance options and make informed decisions about your healthcare coverage.',
    color: 'primary',
  },
];

const insuranceTypes = [
  {
    icon: <FaRegHospital className="w-6 h-6" />,
    title: 'HMO Plans',
    description: 'Health Maintenance Organization plans feature lower premiums with in-network care at reduced costs. Requires primary care physician referrals for specialists.',
    features: ['Lower cost option', 'Designated primary care physician', 'In-network focused care'],
    color: 'primary',
  },
  {
    icon: <FaHeartbeat className="w-6 h-6" />,
    title: 'PPO Plans',
    description: 'Preferred Provider Organization plans offer flexibility to see any provider without referrals. Out-of-network care is available at higher costs.',
    features: ['No referrals needed', 'Greater provider flexibility', 'Out-of-network coverage'],
    color: 'secondary',
  },
  {
    icon: <FaBuilding className="w-6 h-6" />,
    title: 'Group Insurance',
    description: 'Comprehensive group health plans for businesses with multiple plan options. Available for small businesses (2-50 employees) and large companies.',
    features: ['Lower group rates', 'Customizable benefits', 'Attracts and retains employees'],
    color: 'accent',
  },
  {
    icon: <FaTooth className="w-6 h-6" />,
    title: 'Supplemental Coverage',
    description: 'Additional coverage options including dental, vision, critical illness, and accident insurance to complement your primary health plan.',
    features: ['Dental & vision care', 'Specialized coverage', 'Affordable add-ons'],
    color: 'primary',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="section-heading">Our Services</h2>
          <p className="section-subheading mx-auto">
            We offer a wide range of health insurance solutions to meet your unique needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceItems.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300`}
            >
              <div className={`bg-${service.color}-500 h-2`}></div>
              <div className="p-6">
                <div className={`w-14 h-14 rounded-lg bg-${service.color}-100 flex items-center justify-center text-${service.color}-500 mb-4`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="section-heading">Insurance Plan Types</h2>
            <p className="section-subheading mx-auto">
              Explore our range of health insurance offerings to find the perfect coverage for your situation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {insuranceTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-full bg-${type.color}-100 flex items-center justify-center text-${type.color}-500 mr-4`}>
                      {type.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{type.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <ul className="space-y-2">
                    {type.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <div className={`w-4 h-4 rounded-full bg-${type.color}-100 flex-shrink-0 mr-2`}>
                          <div className={`w-2 h-2 rounded-full bg-${type.color}-500 m-1`}></div>
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-white rounded-xl shadow-md overflow-hidden p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Finn Consulting?</h3>
              <p className="text-gray-600 mb-6">
                In the complex world of health insurance, finding the right coverage at the right price 
                can be overwhelming. At Finn Consulting, we simplify this process by offering expert 
                guidance, personalized solutions, and ongoing support to ensure you and your loved ones 
                are always protected.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Personalized approach to every client',
                  'Transparent pricing with no hidden fees',
                  'Ongoing support even after enrollment',
                  'Access to a wide network of providers'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                    </div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-primary-50 rounded-lg p-6 flex flex-col justify-center">
              <h4 className="text-xl font-bold text-primary-700 mb-4">Need Help Choosing?</h4>
              <p className="text-gray-600 mb-6">
                Our insurance experts are here to guide you through your options and find the perfect coverage for your needs.
              </p>
              <a href="#contact" className="btn-primary text-center">Get Expert Advice</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 