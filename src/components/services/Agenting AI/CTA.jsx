'use client';
import React, { useState } from 'react';
import { ArrowRight, Phone, Mail, Calendar } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';

const CTA = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    budgetRange: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({});

  const isValidEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  };

  const validate = () => {
    const newErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = 'First name is required.';
    } else if (!/^[a-zA-Z]+$/.test(form.firstName)) {
      newErrors.firstName = 'Only letters are allowed in first name.';
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = 'Last name is required.';
    } else if (!/^[a-zA-Z]+$/.test(form.lastName)) {
      newErrors.lastName = 'Only letters are allowed in last name.';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!isValidEmail(form.email)) {
      newErrors.email = 'Invalid email format.';
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(form.phone)) {
      newErrors.phone = 'Enter a valid mobile number.';
    }

    if (!form.company.trim()) {
      newErrors.company = 'Company name is required.';
    }

    if (!form.budgetRange) {
      newErrors.budgetRange = 'Please select your budget range.';
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    emailjs
      .send(
        'service_9he0m1i',
        'template_pz2qatx',
        {
          from_name: `${form.firstName} ${form.lastName}`,
          to_name: 'Radoms Digital',
          from_email: form.email,
          to_email: 'info@radomsdigital.com',
          message: `Company: ${form.company}, Budget: ${form.budgetRange}, Phone: ${form.phone}, Message: ${form.message}`
        },
        'M-1wK3x4kYrRGNoZ3'
      )
      .then(() => {
        setLoading(false);
        setSuccessMessage("✅ Thank you! We'll get back to you shortly.");
        setForm({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          company: '',
          budgetRange: '',
          message: ''
        });
      })
      .catch(() => {
        setLoading(false);
        alert('Something went wrong. Please try again.');
      });
  };

  const contactCards = [
    {
      icon: <Phone className="h-6 w-6 mx-auto text-orange-500" />,
      label: 'Call Us',
      value: '0120-5150892'

    },
    {
      icon: <Mail className="h-6 w-6 mx-auto text-orange-500" />,
      label: 'Email',
      value: 'info@radomsdigital.com'
    },
    {
      icon: <Calendar className="h-6 w-6 mx-auto text-orange-500" />,
      label: 'Response Time',
      value: '< 2 Hours',
      colSpan: 2
    },
    {
      icon: (
        <svg
          className="w-6 h-6 mx-auto text-orange-500"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 20l-5.447-2.724A2 2 0 013 15.382V6a2 2 0 012-2h14a2 2 0 012 2v9.382a2 2 0 01-1.553 1.894L15 20l-3-1.5L9 20z"
          />
        </svg>
      ),
      label: 'Address',
      value: (
        <div>
          <strong>Radoms Digital</strong>
          <br />
          O 1234, Floor 12, Gaur City Centre,
          <br />
          Gaur Chowk, Sector 4, Greater Noida
          <br />
          UP - 203207
        </div>
      ),
      colSpan: 2
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Ready to Transform Your Business with AI?
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Leading companies use our AI agents to boost productivity, lower costs, and deliver exceptional customer experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left side - Info & Contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-orange-500 mb-4">What You Get</h3>
              <ul className="space-y-2 text-gray-700">
                {[
                  'In-depth AI readiness audit to evaluate your business potential',
                  'Custom AI agent blueprint designed for your unique workflows',
                  'ROI forecast + step-by-step execution roadmap tailored to your goals',
                  'Private 30-minute strategy session with an AI transformation expert'
                ].map((text, i) => (
                  <li key={i} className="flex items-start">
                    <span className="w-2 h-2 mt-2 bg-orange-500 rounded-full mr-3"></span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              {contactCards.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className={`bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm hover:shadow-md ${
                    item.colSpan === 2 ? 'sm:col-span-2' : ''
                  }`}
                >
                  {item.icon}
                  <div className="text-orange-500 font-semibold mt-2">{item.label}</div>
                  <div className="text-gray-900 mt-1">{item.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-xl border border-gray-200 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">Get Your Free AI Consultation</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                {['firstName', 'lastName'].map((field) => (
                  <div key={field}>
                    <input
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      placeholder={field === 'firstName' ? 'First Name' : 'Last Name'}
                      className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                      required
                    />
                    {errors[field] && <p className="text-red-600 text-sm mt-1">{errors[field]}</p>}
                  </div>
                ))}
              </div>
              {['email', 'phone', 'company'].map((field) => (
                <div key={field}>
                  <input
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    required
                  />
                  {errors[field] && <p className="text-red-600 text-sm mt-1">{errors[field]}</p>}
                </div>
              ))}
              <div>
                <select
                  name="budgetRange"
                  value={form.budgetRange}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                >
                  <option value="">Select Your Budget</option>
                  <option value="Under $1,000">Under $1,000</option>
                  <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                  <option value="$5,000 – $20,000">$5,000 – $20,000</option>
                  <option value="$20,000+">$20,000+</option>
                </select>
                {errors.budgetRange && <p className="text-red-600 text-sm mt-1">{errors.budgetRange}</p>}
              </div>
              <div>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us your AI needs..."
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                ></textarea>
                {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center transition-transform duration-300 hover:scale-105"
              >
                {loading ? 'Submitting...' : 'Get Free Consultation'}
                {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
              </button>
              {successMessage && (
                <p className="text-green-600 text-center font-medium mt-2 animate-pulse">{successMessage}</p>
              )}
            </form>
            <p className="text-xs text-gray-500 text-center mt-4">
              We respect your privacy. Your data is safe with us.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
