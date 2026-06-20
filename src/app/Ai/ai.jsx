"use client";  
import { motion } from "framer-motion";  
import React from "react";  
import { useRouter } from "next/navigation";  

const AiPage = () => {  
  const router = useRouter();  

  const handleRedirect = () => {  
    router.push("/contact");  
  };  

  return (  
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] py-20 px-6 md:px-16">  
      <div className="absolute inset-0 bg-gradient-to-r from-[#E63946]/10 via-[#F77F00]/10 to-[#F9C74F]/10 blur-3xl opacity-70 animate-pulse" />  

      <div className="relative max-w-5xl mx-auto text-center">  
        {/* Caption */}  
        <motion.p  
          initial={{ opacity: 0, y: 20 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          transition={{ duration: 0.5, ease: "easeOut" }}  
          viewport={{ once: true }}  
          className="text-sm md:text-base font-semibold uppercase tracking-widest text-[#E63946] mb-4"  
        >  
          Next-Gen AI  
        </motion.p>  

        {/* Title */}  
        <motion.h1  
          initial={{ opacity: 0, y: 25 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          transition={{ duration: 0.6, ease: "easeOut" }}  
          viewport={{ once: true }}  
          className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900 mb-6"  
        >  
          AI Development &{" "}  
          <span className="bg-gradient-to-r from-[#E63946] via-[#F77F00] to-[#F9C74F] text-transparent bg-clip-text">  
            Automation Services 
          </span>  
        </motion.h1>  

        {/* Description */}  
        <motion.p  
          initial={{ opacity: 0, y: 30 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          transition={{ duration: 0.7, ease: "easeOut" }}  
          viewport={{ once: true }}  
          className="text-[#444] text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8"  
        >  
         Empower your business with next-gen AI solutions designed to automate processes, predict outcomes, and enhance decision-making. Our AI development services integrate automation, predictive analytics, and data intelligence to boost efficiency, reduce costs, and drive smarter business performance. 
        </motion.p>  

        {/* Call to Action */}  
        <motion.div  
          initial={{ opacity: 0, y: 40 }}  
          whileInView={{ opacity: 1, y: 0 }}  
          transition={{ duration: 0.8, ease: "easeOut" }}  
          viewport={{ once: true }}  
          className="mt-10"  
        >  
          <button  
            onClick={handleRedirect}  
            className="relative px-8 py-4 text-lg font-semibold text-white rounded-full bg-gradient-to-r from-[#E63946] via-[#F77F00] to-[#F9C74F] shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"  
          >  
            Schedule Your Free Consultation Now 
          </button>  
        </motion.div>  
      </div>  

      {/* Subtle glowing orb effects */}  
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-[#F77F00]/30 to-[#F9C74F]/30 rounded-full blur-3xl animate-pulse" />  
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-[#E63946]/30 to-[#F77F00]/20 rounded-full blur-3xl animate-pulse" />  
    </section>  
  );  
};  

export default AiPage;
