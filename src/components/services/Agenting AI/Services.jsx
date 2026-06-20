'use client';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Bot,
  MessageSquare,
  ShoppingCart,
  Users
} from 'lucide-react';

const services = [
  {
    icon: MessageSquare,
    title: "Customer Service Agents",
    description: "AI-powered chatbots and virtual assistants that handle customer inquiries 24/7 with human-like accuracy.",
    features: ["Multi-language support", "Sentiment analysis", "Escalation management", "CRM integration"],
    slug: "customer-service-agents"
  },
  {
    icon: ShoppingCart,
    title: "Sales Agents",
    description: "Intelligent sales agents that qualify leads, schedule meetings, and nurture prospects through the funnel.",
    features: ["Lead qualification", "Meeting scheduling", "Pipeline management", "Personalized outreach"],
    slug: "sales-agents"
  },
  {
    icon: MessageSquare,
    title: "Support Agents",
    description: "Technical support agents that troubleshoot issues, provide solutions, and escalate complex problems when necessary.",
    features: ["Technical troubleshooting", "Knowledge base integration", "Smart escalation", "Self-learning capabilities"],
    slug: "support-agents"
  },
  {
    icon: Users,
    title: "Chat Agents",
    description: "Conversational AI agents for website and app integration, providing instant responses to visitor queries.",
    features: ["Real-time response", "Sentiment analysis", "Seamless handoff to humans", "Multi-channel support"],
    slug: "chat-agents"
  },
  {
    icon: Bot,
    title: "Virtual Assistants",
    description: "Comprehensive AI assistants that can schedule meetings, manage emails, and handle routine administrative tasks.",
    features: ["Email management", "Calendar scheduling", "Task prioritization", "Document organization"],
    slug: "virtual-assistants"
  },
  {
    icon: Bot,
    title: "Custom AI Solutions",
    description: "Bespoke AI agents tailored to your specific industry needs and business requirements.",
    features: ["Industry-specific", "Custom integrations", "Scalable architecture", "Ongoing optimization"],
    slug: "virtual-assistants"
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 }
  })
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-white via-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Comprehensive AI Agent Development Services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From customer service to data analysis, our AI agents are designed to transform every aspect of your business operations.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="h-full"
            >
              <Link href={`/services/ai-agents/${service.slug}`} className="block h-full">
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col justify-between">
                  <div className="flex items-center mb-4">
                    <div className="bg-orange-100 p-3 rounded-lg mr-3">
                      <service.icon className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-600 text-sm">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="text-orange-600 font-semibold mt-auto hover:text-orange-700 transition-colors">
                    Learn More →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        
      </div>
    </section>
  );
};

export default Services;
