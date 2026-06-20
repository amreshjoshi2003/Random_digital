"use client";
import { clients } from "@/data/home";
import Image from "next/image";
import { motion } from "framer-motion";

// Animation variant
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const Client = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-900 font-extrabold text-3xl sm:text-4xl md:text-5xl mb-4 tracking-tight"
        >
          Trusted by Industry Leaders
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto mb-16"
        >
          Our clients span multiple industries and trust us to deliver exceptional digital solutions.
        </motion.p>

        {/* Client Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10 justify-items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              viewport={{ once: true }}
              className="flex justify-center items-center w-full max-w-[180px] p-6 rounded-2xl bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={160}
                height={80}
                loading="lazy"
                className="object-contain max-h-[80px]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Client;
