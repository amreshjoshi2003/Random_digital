"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";
import Head from "next/head";

export default function Hero() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ name: "", email: "" });

  const router = useRouter();

  const validateForm = () => {
    let valid = true;
    const nameRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const newErrors = { name: "", email: "" };

    if (!nameRegex.test(form.name.trim())) {
      newErrors.name = "Please enter a valid name (letters only).";
      valid = false;
    }

    if (!emailRegex.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    emailjs
      .send(
        "service_9he0m1i",
        "template_pz2qatx",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_name: "Radoms Digital",
          to_email: "info@radomsdigital.com",
        },
        "M-1wK3x4kYrRGNoZ3"
      )
      .then(() => {
        setLoading(false);
        setForm({ name: "", email: "", message: "" });
        setErrors({ name: "", email: "" });
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const handleRedirect = () => {
    router.push("/contact");
  };

  return (
    <>
      <Head>
        <title>SEO for eCommerce | Radoms Digital</title>
        <meta name="description" content="Radoms Digital provides expert eCommerce SEO services..." />
        <meta name="keywords" content="eCommerce SEO, Radoms Digital" />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="SEO for eCommerce | Radoms Digital" />
        <meta property="og:description" content="Affordable, high-performance SEO strategies..." />
        <meta property="og:image" content="/mountan.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/ecommerce-seo" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SEO for eCommerce | Radoms Digital" />
        <meta name="twitter:description" content="Affordable, high-performance SEO strategies..." />
        <meta name="twitter:image" content="/mountan.jpg" />
        <link rel="canonical" href="https://radomsdigital.com/ecommerce-seo" />
      </Head>

      <section
        className="relative bg-cover bg-center min-h-screen flex items-center py-16 px-4 sm:px-6 lg:px-12"
        style={{ backgroundImage: "url('/mountan.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          <div className="text-white max-w-xl mx-auto lg:mx-0 px-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              SEO For <span className="text-emerald-500 block">Ecommerce</span>
            </h1>
            <p className="text-base sm:text-lg mb-5 text-gray-300">
              Looking to attract more visitors and increase your e-commerce revenue? We’re here to guide you.
            </p>
            <button
              onClick={handleRedirect}
              className="bg-emerald-500 text-white font-semibold py-3 px-8 rounded-full hover:bg-emerald-600 transition-all duration-300 w-full sm:w-auto mb-4"
            >
              📞 Book a Free 30-Minute Call
            </button>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl max-w-md mx-auto lg:mx-0 w-full">
            <h3 className="text-xl font-semibold mb-5 text-gray-800">
              Message us to discuss your project in detail
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name *"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-black text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address *"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-black text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Message *"
                rows="4"
                required
                className="w-full p-3 border border-gray-300 rounded-lg text-black text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-500 text-white py-3 rounded-full font-semibold hover:bg-emerald-600 transition-all duration-300 text-sm"
              >
                {loading ? "Sending..." : "Request Free Quote"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
