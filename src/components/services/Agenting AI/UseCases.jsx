'use client';
import React from 'react';
import {
  Building2,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Car,
  Banknote
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const UseCases = () => {
  const industries = [
    {
      icon: Building2,
      title: "Enterprise & Corporate",
      description: "Streamline operations with AI agents for HR, procurement, and internal communications.",
      useCases: [
        "Employee onboarding automation",
        "IT helpdesk support",
        "Document processing",
        "Compliance monitoring"
      ],
      roi: "45% cost reduction",
      path: "/services"
    },
    {
      icon: ShoppingBag,
      title: "E-commerce & Retail",
      description: "Enhance customer experience with personalized shopping assistants and inventory management.",
      useCases: [
        "Product recommendations",
        "Order tracking",
        "Inventory optimization",
        "Customer support chat"
      ],
      roi: "35% increase in sales",
      path: "/ecommerce"
    },
    {
      icon: Banknote,
      title: "Financial Services",
      description: "Secure AI agents for fraud detection, customer onboarding, and investment advisory.",
      useCases: [
        "Fraud detection",
        "KYC automation",
        "Investment advice",
        "Claims processing"
      ],
      roi: "60% faster processing",
      path: "/finance"
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      description: "HIPAA-compliant AI agents for patient support, appointment scheduling, and medical assistance.",
      useCases: [
        "Appointment scheduling",
        "Patient triage",
        "Medical record management",
        "Insurance verification"
      ],
      roi: "50% efficiency gain",
      path: "/healthcare"
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Intelligent tutoring systems and administrative assistants for educational institutions.",
      useCases: [
        "Student support",
        "Course recommendations",
        "Administrative tasks",
        "Grading assistance"
      ],
      roi: "40% time savings",
      path: "/education"
    },
    {
      icon: Car,
      title: "Automotive",
      description: "AI agents for customer service, parts management, and service scheduling in automotive sector.",
      useCases: [
        "Service booking",
        "Parts inventory",
        "Customer inquiries",
        "Warranty processing"
      ],
      roi: "30% cost optimization",
      path: "/logistics"
    }
  ];

  return (
    <section id="cases" className="py-20 bg-gradient-to-br from-white via-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI Agents Across Industries
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how leading organizations across various industries are leveraging 
            our AI agents to drive innovation and achieve measurable results.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={industry.path} className="block">
                <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full cursor-pointer">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-tr from-orange-400 to-pink-500 p-3 rounded-lg mr-4">
                      <industry.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{industry.title}</h3>
                      <div className="text-sm text-green-600 font-semibold">{industry.roi}</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{industry.description}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Key Use Cases:</h4>
                    <ul className="space-y-2">
                      {industry.useCases.map((useCase, caseIndex) => (
                        <li key={caseIndex} className="flex items-start text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          {useCase}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mt-6 text-blue-700 font-semibold hover:text-blue-800 transition-colors flex items-center">
                    View Industry Solutions →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-blue-50 rounded-2xl p-8 lg:p-12 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Don&apos;t See Your Industry?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              We develop custom AI agents for any industry. Schedule a consultation to discuss 
              your specific use case and learn how AI can transform your business.
            </p>
            <Link href="/contact">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105">
                Schedule Industry Consultation
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UseCases;
