"use client";

import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_9he0m1i",
        "template_pz2qatx",
        {
          from_name: form.name,
          to_name: "Radoms Digital",
          from_email: form.email,
          to_email: "info@radomsdigital.com",
          message: form.message,
        },
        "M-1wK3x4kYrRGNoZ3"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you! We'll contact you soon.");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Something went wrong.");
        }
      );
  };

  useEffect(() => {
    gsap.fromTo(
      ".animate-form",
      { x: "100%", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".animate-form",
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      ".animate-text",
      { x: "-100%", opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".animate-text",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#1e3c72] via-[#2a5298] to-[#6dd5ed] py-10 px-4">
      <div
        className={`max-w-7xl mx-auto flex flex-col ${
          showFull ? "md:flex-row" : ""
        } items-start justify-between gap-10 relative z-10`}
      >
        {/* Left Side Text */}
        <div className="animate-text flex-1 text-white">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
            Contact Us & Unleash Your Ideas
          </h1>
          <p className="text-base mb-4 text-white/80">
            Reach out to our expert team for custom software development,
            innovative IT solutions, and dedicated support.
          </p>

          {/* Checklist - only show if showFull or desktop */}
          <div className={`${showFull ? "block" : "hidden"} md:block`}>
            <ul className="space-y-3 text-white/90">
              <li className="flex items-center gap-2">
                <IoIosCheckmarkCircle className="text-green-300" size={20} />
                24x7 Dedicated Support
              </li>
              <li className="flex items-center gap-2">
                <IoIosCheckmarkCircle className="text-green-300" size={20} />
                Tailored Software Solutions
              </li>
              <li className="flex items-center gap-2">
                <IoIosCheckmarkCircle className="text-green-300" size={20} />
                Transparent Communication
              </li>
            </ul>
          </div>

          {/* Read More Button – only on mobile */}
          <div className="mt-4 md:hidden">
            <button
              onClick={() => setShowFull((prev) => !prev)}
              className="text-sm text-white underline hover:text-cyan-300"
            >
              {showFull ? "Show Less" : "Read More"}
            </button>
          </div>
        </div>

        {/* Contact Form */}
        <div
          className={`animate-form flex-1 w-full max-w-md mt-8 md:mt-0 ${
            showFull ? "block" : "hidden"
          } md:block bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg p-6 sm:p-8 text-white`}
        >
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-2 font-medium">Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full p-3 bg-white/30 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder:text-white/60"
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">Your Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full p-3 bg-white/30 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder:text-white/60"
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">Your Message</label>
              <textarea
                rows="5"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Write your message here..."
                className="w-full p-3 bg-white/30 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder:text-white/60"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-teal-500 hover:bg-teal-600 transition-colors duration-300 font-bold text-white"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
