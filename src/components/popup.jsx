"use client";

import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { PopupImg } from "@/data/home";

export default function ConsultationPopup() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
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
      .then(() => {
        setLoading(false);
        setForm({ name: "", email: "", message: "" });
        setSuccessMessage("✅ Thank you! Your message has been sent.");
        setTimeout(() => {
          setShowPopup(false);
          setSuccessMessage("");
        }, 2500);  // Auto close after 2.5 sec
      })
      .catch(() => {
        setLoading(false);
        alert("Something went wrong. Please try again.");
      });
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="relative flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl w-full">

        {/* Close Button */}
        <button
          onClick={() => {
            setShowPopup(false);
            setSuccessMessage("");
          }}
          className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition"
          aria-label="Close"
        >
          <IoClose className="w-6 h-6" />
        </button>

        {/* Left Info */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-green-100 to-green-50 p-8 md:w-1/2">
          <div>
            <h2 className="text-3xl font-bold text-green-800 mb-4 leading-snug">
              Got a Project in Mind? 👋
            </h2>
            <p className="text-gray-700 font-medium mb-5 text-sm leading-relaxed">
              Let’s build something extraordinary together. We help businesses scale with the right technology and vision.
            </p>
            <ul className="space-y-2 text-sm text-gray-800 font-medium">
              <li>✅ Custom Web & App Development</li>
              <li>✅ Scalable & Future-Ready Tech</li>
              <li>✅ Dedicated Team Support</li>
            </ul>
          </div>
          <div className="mt-6 flex justify-center">
            <Image
              src={PopupImg}
              alt="Popup illustration"
              width={140}
              height={140}
              className="rounded-full shadow-lg"
              priority
            />
          </div>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 bg-white p-8 flex flex-col justify-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Request a Free Consultation
          </h3>

          {successMessage && (
            <p className="mb-4 text-green-600 font-medium text-sm">{successMessage}</p>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>

            <div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full border border-gray-300 focus:border-green-500 focus:outline-none py-3 px-3 text-sm rounded-md text-black placeholder-gray-400"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
                className="w-full border border-gray-300 focus:border-green-500 focus:outline-none py-3 px-3 text-sm rounded-md text-black placeholder-gray-400"
              />
            </div>

            <div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Briefly describe your project idea"
                className="w-full border border-gray-300 focus:border-green-500 focus:outline-none py-3 px-3 text-sm rounded-md text-black placeholder-gray-400 resize-none h-28"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-br from-green-600 to-lime-500 hover:from-green-700 hover:to-lime-600 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
