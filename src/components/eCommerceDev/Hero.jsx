'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaArrowUp,
  FaBolt,
  FaShieldAlt,
  FaHeadset,
} from 'react-icons/fa';

export default function Hero() {
  const stats = [
    {
      icon: <FaArrowUp className="text-purple-600 text-3xl mb-2" />,
      stat: '40%',
      title: 'Revenue Growth',
      description: 'In just 6 months',
      bg: 'bg-purple-100',
      text: 'text-purple-700',
    },
    {
      icon: <FaBolt className="text-green-500 text-3xl mb-2" />,
      stat: '3x',
      title: 'Faster Load Speeds',
      description: 'Guaranteed optimization',
      bg: 'bg-green-50',
      text: 'text-green-600',
    },
    {
      icon: <FaShieldAlt className="text-pink-600 text-3xl mb-2" />,
      stat: '99.9%',
      title: 'Uptime SLA',
      description: 'Enterprise-grade reliability',
      bg: 'bg-pink-100',
      text: 'text-pink-700',
    },
    {
      icon: <FaHeadset className="text-blue-600 text-3xl mb-2" />,
      stat: '24/7',
      title: 'Dedicated Support',
      description: 'Always available',
      bg: 'bg-blue-50',
      text: 'text-blue-700',
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-white via-purple-50 to-purple-100 py-20 px-6 md:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Transform Your <br /> eCommerce Empire
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Partner with our elite development team to unlock exponential growth. We’ve empowered 500+ US businesses to drive results with high-converting Shopify apps, blazing-fast Magento Hyva themes, and performance-first architecture.
          </p>

          <div className="mt-10">
           <Link href="/contact">
             <motion.button
                   whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
           className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
               >
                 Get Free Strategy Call
                  </motion.button>
               </Link>

          </div>
        </motion.div>

        {/* Right Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
          className="grid grid-cols-2 gap-6"
        >
          {stats.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className={`${card.bg} p-6 rounded-2xl text-center shadow-md`}
            >
              <div className="flex justify-center">{card.icon}</div>
              <p className={`text-3xl font-bold ${card.text}`}>{card.stat}</p>
              <p className="text-gray-800 font-medium">{card.title}</p>
              <p className="text-sm text-gray-500 mt-1">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
