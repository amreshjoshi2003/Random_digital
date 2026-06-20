"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    personType: "",
    fullName: "",
    email: "",
    phone: "",
    className: "",
    schoolName: "",
    course: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validate = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Enter valid 10-digit Indian mobile number";
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    router.push("/thank-you");
  };

  return (
    <>
      <section className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-50 to-slate-200 py-6 md:py-24 px-3 md:px-6 flex items-start md:items-center justify-center">
        <div className="w-full max-w-6xl">

          {/* Heading */}
          <div className="text-center mb-5 md:mb-16">
            <h2 className="text-xl md:text-5xl font-bold tracking-tight text-gray-900">
              Admission Application
            </h2>
            <p className="mt-1 md:mt-5 text-xs md:text-lg text-gray-600 max-w-2xl mx-auto">
              Apply to join our Robotics & Artificial Intelligence Excellence Program.
            </p>
          </div>

          {/* Form Container */}
          <div className="bg-white shadow-md md:shadow-2xl rounded-xl md:rounded-[32px] border border-gray-200 p-4 md:p-16">

            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 gap-x-6 md:gap-x-12 gap-y-4 md:gap-y-10"
            >

              {/* Applicant Type */}
              <div className="md:col-span-2">
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                  Applicant Type
                </label>
                <select
                  name="personType"
                  value={formData.personType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg md:rounded-2xl border border-gray-300 bg-white text-black px-3 py-2 md:px-5 md:py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
                >
                  <option value="">Select Applicant Type</option>
                  <option value="Student">Student</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className={`w-full rounded-lg md:rounded-2xl border px-3 py-2 md:px-5 md:py-4 text-black focus:outline-none focus:ring-2 text-sm md:text-base ${
                    errors.fullName
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-orange-500"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full rounded-lg md:rounded-2xl border px-3 py-2 md:px-5 md:py-4 text-black focus:outline-none focus:ring-2 text-sm md:text-base ${
                    errors.email
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-orange-500"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10 digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  required
                  className={`w-full rounded-lg md:rounded-2xl border px-3 py-2 md:px-5 md:py-4 text-black focus:outline-none focus:ring-2 text-sm md:text-base ${
                    errors.phone
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-orange-500"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Course */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                  Select Course
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg md:rounded-2xl border border-gray-300 bg-white text-black px-3 py-2 md:px-5 md:py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
                >
                  <option value="">Choose Course</option>
                  <option value="Robotics Engineering">Robotics Engineering</option>
                  <option value="AI & ML">AI & Machine Learning</option>
                  <option value="Automation Systems">Automation Systems</option>
                  <option value="Capstone Project">Capstone Project</option>
                </select>
              </div>

              {/* Conditional Student Fields */}
              {formData.personType === "Student" && (
                <>
                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                      Current Class
                    </label>
                    <select
                      name="className"
                      value={formData.className}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg md:rounded-2xl border border-gray-300 bg-white text-black px-3 py-2 md:px-5 md:py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
                    >
                      <option value="">Select Class</option>
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Class {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                      School Name
                    </label>
                    <input
                      type="text"
                      name="schoolName"
                      placeholder="Enter school name"
                      value={formData.schoolName}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg md:rounded-2xl border border-gray-300 bg-white text-black px-3 py-2 md:px-5 md:py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
                    />
                  </div>
                </>
              )}

              {/* Message */}
              <div className="md:col-span-2">
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-1 md:mb-3">
                  Additional Message
                </label>
                <textarea
                  name="message"
                  rows="2"
                  placeholder="Optional message..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full rounded-lg md:rounded-2xl border border-gray-300 bg-white text-black px-3 py-2 md:px-5 md:py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base resize-none"
                />
              </div>

              {/* Submit */}
              <div className="md:col-span-2 mt-3 md:mt-6">
                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 md:py-5 rounded-lg md:rounded-2xl shadow-md md:shadow-lg transition-all duration-300 text-sm md:text-lg"
                >
                  Submit Application
                </button>
              </div>

            </form>
          </div>
        </div>
      </section>
    </>
  );
}