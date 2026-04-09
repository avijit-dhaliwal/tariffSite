"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';

type PlanType = 'individual' | 'family';

const planTypes = [
  { id: 'individual' as PlanType, label: 'Individual' },
  { id: 'family' as PlanType, label: 'Family' }
];

const planFeatures = {
  basic: [
    'Affordable monthly premiums',
    'Preventive care coverage',
    'Primary care physician visits',
    'Emergency services',
    'Prescription drug coverage (generic)',
  ],
  standard: [
    'All Basic features',
    'Specialist care with referrals',
    'Enhanced prescription coverage',
    'Mental health services',
    'Urgent care visits',
    'Outpatient procedures',
  ],
  premium: [
    'All Standard features',
    'Nationwide provider networks',
    'Lower deductibles and copays',
    'Premium prescription coverage',
    'Alternative medicine coverage',
    'Preventive dental and vision',
    'Concierge medical services',
  ],
};

interface Plan {
  name: string;
  description: string;
  planType: string;
  features: string[];
  color: string;
  popular: boolean;
}

const plans: Plan[] = [
  {
    name: 'Bronze',
    description: 'Basic coverage for essential health needs at an affordable price',
    planType: 'ACA plan with lower premiums and higher out-of-pocket costs',
    features: planFeatures.basic,
    color: 'primary',
    popular: false,
  },
  {
    name: 'Silver',
    description: 'Balanced coverage with moderate premiums and out-of-pocket costs',
    planType: 'Most popular ACA plan with cost-sharing reductions available',
    features: planFeatures.standard,
    color: 'secondary',
    popular: true,
  },
  {
    name: 'Gold',
    description: 'Comprehensive coverage with lower out-of-pocket costs',
    planType: 'Higher premium plan with more extensive benefits',
    features: planFeatures.premium,
    color: 'accent',
    popular: false,
  },
];

const Plans = () => {
  const [selectedType, setSelectedType] = useState<PlanType>('individual');

  return (
    <section id="plans" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="section-heading">Health Insurance Plans</h2>
          <p className="section-subheading mx-auto">
            Flexible coverage options designed to fit your needs and budget.
          </p>
        </div>

        <div className="max-w-xs mx-auto mb-12">
          <div className="bg-gray-100 p-1 rounded-lg flex">
            {planTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  selectedType === type.id
                    ? 'bg-white shadow-sm text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white rounded-xl overflow-hidden border ${
                plan.popular ? `border-${plan.color}-500 shadow-lg` : 'border-gray-200 shadow'
              } relative`}
            >
              {plan.popular && (
                <div className={`absolute top-0 right-0 bg-${plan.color}-500 text-white py-1 px-4 text-xs font-semibold rounded-bl-lg`}>
                  Most Popular
                </div>
              )}
              
              <div className={`p-6 ${plan.popular ? `bg-${plan.color}-50` : ''}`}>
                <h3 className={`text-2xl font-bold ${plan.popular ? `text-${plan.color}-700` : 'text-gray-800'} mb-2`}>{plan.name}</h3>
                <p className="text-gray-600 mb-3">{plan.description}</p>
                <p className="text-sm text-gray-500 italic mb-6">{plan.planType}</p>
                
                <a
                  href="#contact"
                  className={`btn block text-center w-full bg-${plan.color}-500 hover:bg-${plan.color}-600 text-white`}
                >
                  Get Started
                </a>
              </div>
              
              <div className="border-t border-gray-100 p-6 bg-gray-50">
                <p className="font-medium text-gray-800 mb-4">Plan includes:</p>
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-${plan.color}-100 flex items-center justify-center`}>
                        <FaCheck className={`w-3 h-3 text-${plan.color}-500`} />
                      </div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Need help choosing a plan? Our experts can guide you to the perfect coverage for your situation.
          </p>
          <a href="#contact" className="btn-outline">
            Get Personalized Recommendations
          </a>
        </div>
      </div>
    </section>
  );
};

export default Plans; 