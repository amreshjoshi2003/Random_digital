"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import Head from "next/head";
import { useRouter } from "next/navigation";

export default function HeroSelection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [nameError, setNameError] = useState("");
  const router = useRouter();

  // General email format validator
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  // Gmail-specific validator
  const validateGmail = (email) => {
    return isValidEmail(email) && email.trim().toLowerCase();
  };

  // Name validation
  const validateName = (value) => {
    const nameRegex = /^[A-Za-z ]+$/;
    return nameRegex.test(value.trim());
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "email") {
      setEmailError(validateGmail(value) ? "" : "Only valid Email addresses are allowed");
    }

    if (name === "name") {
      setNameError(validateName(value) ? "" : "Only alphabetic characters and spaces are allowed");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateName(form.name)) {
      setNameError("Only alphabetic characters and spaces are allowed");
      return;
    }

    if (!validateGmail(form.email)) {
      setEmailError("Only valid Email addresses are allowed");
      return;
    }

    setLoading(true);

    const finalMessage = `
      ${form.message}

      ---------------
      📋 PLAN INFO:
      Mobile App Development Service Inquiry
      Plan Type: Custom Consultation Request (from Hero Section)
      ---------------
    `;

    emailjs
      .send(
        "service_9he0m1i",
        "template_pz2qatx",
        {
          from_name: form.name,
          from_email: form.email,
          message: finalMessage,
          to_name: "Radoms Digital",
          to_email: "info@radomsdigital.com",
        },
        "M-1wK3x4kYrRGNoZ3"
      )
      .then(() => {
        setLoading(false);
        setResponseMessage("✅ Your request has been sent! We will contact you soon.");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => {
        setLoading(false);
        setResponseMessage("❌ Failed to send. Please try again later.");
      });
  };

  const redirectToContact = () => {
    router.push("/contact");
  };

  return (
    <>
      <Head>
        <title>Mobile App Development Solutions | Radoms Digital </title>
        <meta name="description" content="Radoms Digital offers expert mobile app development services." />
        <meta name="keywords" content="Mobile App Development, App Development Company, Cross-Platform App" />
        <meta name="author" content="Radoms Digital" />
        <link rel="canonical" href="https://radomsdigital.com/mobile-app-development" />
      </Head>

      <section
        className="relative bg-cover bg-center min-h-screen flex items-center py-16 px-4 sm:px-6 lg:px-12"
        style={{ backgroundImage: "url('/mountan.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          <div className="text-white max-w-xl mx-auto lg:mx-0 px-2">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Mobile App <span className="text-emerald-500 block">Development Services</span>
            </h1>
            <p className="text-lg mb-6 text-gray-300">
              Build scalable, cross-platform apps with our expert team at Radoms Digital.
            </p>
            <button
              onClick={redirectToContact}
              className="bg-emerald-500 text-white font-semibold py-3 px-8 rounded-full hover:bg-emerald-600 transition-all duration-300 w-full sm:w-auto mb-4"
            >
              📞 Book a Free 30-Minute Call
            </button>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-emerald-400">✔</span> 100% Confidential
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-emerald-400">✔</span> NDA Guaranteed
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl max-w-md mx-auto lg:mx-0 w-full">
            <h2 className="text-xl font-semibold mb-5 text-gray-800">
              Message us to discuss your project
            </h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name *"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
              {nameError && <p className="text-red-600 text-sm">{nameError}</p>}
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address Only *"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
              {emailError && <p className="text-red-600 text-sm">{emailError}</p>}
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Message *"
                rows="4"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm resize-none"
              ></textarea>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 text-white py-3 rounded-full font-semibold hover:bg-emerald-600 transition-all duration-300 text-sm"
              >
                {loading ? "Sending..." : "Request Free Quote"}
              </button>
              {responseMessage && (
                <p className="text-sm text-center mt-3 text-emerald-600">{responseMessage}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
