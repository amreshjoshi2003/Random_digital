'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AIAgentsPage() {
  const agentTypes = [
    {
      slug: 'customer-service-agents',
      title: 'Customer Service Agents',
      description:
        'AI-powered agents that provide 24/7 customer support, answering inquiries and resolving issues efficiently.',
      icon: '🤝',
    },
    {
      slug: 'sales-agents',
      title: 'Sales Agents',
      description:
        'Intelligent agents that qualify leads, provide product information, and guide customers through the sales process.',
      icon: '💼',
    },
    {
      slug: 'support-agents',
      title: 'Support Agents',
      description:
        'Technical support agents that troubleshoot issues, provide solutions, and escalate complex problems when necessary.',
      icon: '🛠️',
    },
    {
      slug: 'chat-agents',
      title: 'Chat Agents',
      description:
        'Conversational AI agents for website and app integration, providing instant responses to visitor queries.',
      icon: '💬',
    },
    {
      slug: 'virtual-assistants',
      title: 'Virtual Assistants',
      description:
        'Comprehensive AI assistants that can schedule meetings, manage emails, and handle routine administrative tasks.',
      icon: '🤖',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            AI Agent Services
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Our cutting-edge AI agents leverage advanced NLP and machine learning
            to provide intelligent, responsive solutions for every business need.
          </p>
        </div>

        {/* Agent Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {agentTypes.map((agent, index) => (
            <motion.div
              key={agent.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/services/ai-agents/${agent.slug}`}
                className="group block p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:shadow-xl hover:border-white/20 hover:scale-[1.02] hover:rotate-[0.5deg] transition-transform duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg flex items-center justify-center text-3xl mb-4"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {agent.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2">{agent.title}</h3>
                  <p className="text-white/70 text-sm">{agent.description}</p>
                  <div className="mt-4 text-green-400 font-medium flex items-center justify-center gap-1 group-hover:translate-x-1 transition-transform">
                    Learn more
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-20 text-center">
          <Link
            href="/agenting-ai"
            className="inline-block bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium px-8 py-3 rounded-full shadow-lg transition-all"
          >
            Explore All AI Services
          </Link>
        </div>
      </div>
    </div>
  );
}
