"use client";

import emailjs from "@emailjs/browser";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Phone, User, MessageSquare, FileText } from "lucide-react";

const ContactForm = () => {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    subject: plan ? `${plan} Plan Inquiry` : "",
    message: "",
    captchaAnswer: "",
    nda: false,
  });

  const [captcha, setCaptcha] = useState({ question: "", answer: null });
  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [errors, setErrors] = useState({});
  const router=useRouter()

  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    setCaptcha({ question: `${a} + ${b} =`, answer: a + b });
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required.";

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    // Phone number with country code (e.g., +91 9876543210)
    const phoneRegex = /^\+\d{1,3}\s?\d{6,14}$/;
    if (!phoneRegex.test(form.phone)) {
      newErrors.phone = "Enter phone number with country code (e.g., +1 7733961740).";
    }

    if (!form.service) newErrors.service = "Please select a service.";
    if (!form.budget) newErrors.budget = "Please select a budget range.";

    if (!form.subject.trim()) newErrors.subject = "Subject is required.";
    if (!form.message.trim()) newErrors.message = "Message is required.";

    if (parseInt(form.captchaAnswer) !== captcha.answer) {
      newErrors.captcha = "Incorrect answer to verification question.";
    }

    if (!form.nda) {
      newErrors.nda = "You must agree to receive the NDA.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    emailjs
      .send(
        "service_9he0m1i",
        "template_pz2qatx",
        {
          from_name: `${form.name} - [${plan || "No Plan Selected"}]`,
          from_email: form.email,
          from_phone: form.phone,
          service: form.service,
          budget: form.budget,
          subject: form.subject,
          message: form.message,
          to_name: "Radoms Digital",
          to_email: "info@radomsdigital.com",
        },
        "M-1wK3x4kYrRGNoZ3"
      )
      .then(() => {
        setLoading(false);

        router.push("/thank-you")
        setResponseMessage("✅ Message sent successfully!");
        setForm({
          name: "",
          email: "",
          phone: "",
          service: "",
          budget: "",
          subject: plan ? `${plan} Plan Inquiry` : "",
          message: "",
          captchaAnswer: "",
          nda: false,
        });
        setErrors({});
        generateCaptcha();
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
        setResponseMessage("❌ Failed to send message. Please try again later.");
      });
  };

  return (
    <section id="contact" className="bg-white text-[#111827] py-6 px-3 sm:py-16 sm:px-20">
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#111827]">
          Let&apos;s Work Together
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-[#4B5563]">
          Connect with our team to build, innovate, and grow. Whether it&apos;s a project inquiry or collaboration—drop us a message.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Form */}
        <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-md border border-gray-200 text-black">
          <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            {/* Name */}
            <div>
              <label className="block mb-1">Name *</label>
              <div className="flex items-center border border-gray-300 p-2 rounded">
                <User className="text-gray-500 mr-2" size={18} />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="What's your name?"
                  className="bg-transparent outline-none w-full"
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1">Email *</label>
              <div className="flex items-center border border-gray-300 p-2 rounded">
                <Mail className="text-gray-500 mr-2" size={18} />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="bg-transparent outline-none w-full"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-1">Phone (with country code) *</label>
              <div className="flex items-center border border-gray-300 p-2 rounded">
                <Phone className="text-gray-500 mr-2" size={18} />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="bg-transparent outline-none w-full"
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            {/* Service Dropdown */}
            <div>
              <label className="block mb-1">Service Interested In *</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded w-full bg-white"
              >
                <option value="">-- Select Service --</option>
                <option value="AI Agents">AI Agents</option>
                <option value="Web Development">Web Development</option>
                <option value="iOS App Development">iOS App Development</option>
                <option value="SEO Optimization">SEO Optimization</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Other">Other</option>
              </select>
              {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
            </div>

            {/* Budget Dropdown */}
            <div>
              <label className="block mb-1">Project Budget Range *</label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="border border-gray-300 p-2 rounded w-full bg-white"
              >
                <option value="">-- Select Budget --</option>
                <option value="Under $5K">Under $5K</option>
                <option value="$5K - $10K">$5K - $10K</option>
                <option value="$10K - $50K">$10K - $50K</option>
                <option value="$50K+">$50K+</option>
              </select>
              {errors.budget && <p className="text-red-500 text-sm mt-1">{errors.budget}</p>}
            </div>

            {/* Subject */}
            <div>
              <label className="block mb-1">Subject *</label>
              <div className="flex items-center border border-gray-300 p-2 rounded">
                <FileText className="text-gray-500 mr-2" size={18} />
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Your Subject"
                  readOnly={!!plan}
                  className="bg-transparent outline-none w-full"
                />
              </div>
              {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="block mb-1">Your Message *</label>
              <div className="flex items-start border border-gray-300 p-2 rounded">
                <MessageSquare className="text-gray-500 mr-2 mt-1" size={18} />
                <textarea
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Type your message..."
                  className="bg-transparent outline-none w-full resize-none"
                />
              </div>
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>

            {/* NDA + CAPTCHA */}
            <div className="md:col-span-2 flex flex-col md:flex-row items-center justify-between gap-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-black">
                <input
                  type="checkbox"
                  name="nda"
                  checked={form.nda}
                  onChange={handleChange}
                  className="w-4 h-4 accent-blue-500"
                />
                <span>I agree to receive the NDA on my email.</span>
              </label>

              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{captcha.question}</span>
                <input
                  type="number"
                  name="captchaAnswer"
                  value={form.captchaAnswer}
                  onChange={handleChange}
                  placeholder="Answer"
                  className="w-24 border border-gray-300 p-2 rounded outline-none"
                />
              </div>
            </div>

            {errors.nda && <p className="text-red-500 text-sm mt-1">{errors.nda}</p>}
            {errors.captcha && <p className="text-red-500 text-sm mt-1">{errors.captcha}</p>}

            {/* Submit */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="bg-gradient-to-r from-[#F4A300] to-[#FF4E50] hover:opacity-90 transition px-6 py-2 rounded-full text-white font-semibold"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
              {responseMessage && (
                <p className="mt-3 text-green-600 text-sm">{responseMessage}</p>
              )}
            </div>
          </form>
        </div>

        {/* Contact Info */}
        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
          <h3 className="text-xl font-semibold mb-6">Talk to Us</h3>
        <p className="mb-4">
  <Phone className="inline mr-2" size={18} />
  <a href="tel:+919415770571">+91 94157 70571</a>
  <span className="ml-3 text-sm">
    (<a
      href="https://wa.me/919415770571"
      target="_blank"
      rel="noopener noreferrer"
      className="text-green-600 font-medium hover:underline"
    >
      WhatsApp
    </a>)
  </span>
</p>

<p className="mb-4">
  <Phone className="inline mr-2" size={18} />
  <a href="tel:01205150892">0120-5150892</a>
</p>

          <p className="mb-4">
            <Mail className="inline mr-2" size={18} />
            <a href="mailto:info@radomsdigital.com">info@radomsdigital.com</a>
          </p>
          <p>
            <span className="inline-block mr-2">📍</span>
            O 1234, Floor 12, Gaur City Centre,<br />
            Gaur Chowk, West, Sector 4,<br />
            Greater Noida, UP – 203207
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
