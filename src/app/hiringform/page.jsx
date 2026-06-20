"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";

export default function HirePage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    company: "",
    techStack: "",
    developers: "",
    hiringType: "",
    budget: "",
    timeline: "",
    message: "",
    nda: false,
  });

  // STEP 1
  const handleNext = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.company.trim()
    ) {
      alert("Please fill all required fields");
      return;
    }

    setStep(2);
  };

  // FINAL SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.techStack || !formData.developers) {
      alert("Please complete all required selections");
      return;
    }

    if (!formData.nda) {
      alert("Please accept NDA");
      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        "service_9he0m1i",
        "template_pz2qatx",
        {
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          company: formData.company,
          role: formData.role,
          tech_stack: formData.techStack,
          developers: formData.developers,
          hiring_type: formData.hiringType,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message,
          nda: formData.nda ? "Yes" : "No",
          reply_to: formData.email,
        },
        "M-1wK3x4kYrRGNoZ3"
      );

      setLoading(false);
      setStep(3);

      setTimeout(() => {
        router.push("/");
      }, 2000);

    } catch (error) {
      console.error("EMAIL ERROR:", error);
      setLoading(false);
      alert("❌ Failed to send. Check console.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl grid md:grid-cols-2 overflow-hidden">

        {/* LEFT */}
        <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Hire Experts 🚀
          </h2>

          <p className="text-gray-600 text-sm">
            Tell us about your hiring needs and we’ll connect you with the right developers.
          </p>
        </div>

        {/* RIGHT */}
        <div className="p-6 sm:p-8 md:p-10">

          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={handleNext}>
              <h3 className="text-xl font-semibold mb-5 text-black">
                Client Information
              </h3>

              <div className="space-y-4">

                <input
                  value={formData.name}
                  onChange={(e)=>setFormData({...formData,name:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                  placeholder="Full Name *"
                />

                <input
                  value={formData.email}
                  onChange={(e)=>setFormData({...formData,email:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                  placeholder="Work Email *"
                />

                <input
                  value={formData.phone}
                  onChange={(e)=>setFormData({...formData,phone:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                  placeholder="Phone Number *"
                />

                <input
                  value={formData.company}
                  onChange={(e)=>setFormData({...formData,company:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                  placeholder="Company Name *"
                />

                <input
                  value={formData.role}
                  onChange={(e)=>setFormData({...formData,role:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                  placeholder="Your Role (Founder / CTO / Manager)"
                />

              </div>

              <button className="w-full mt-6 py-3 bg-black text-white rounded">
                Continue →
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={handleSubmit}>
              <h3 className="text-xl font-semibold mb-5 text-black">
                Hiring Requirements
              </h3>

              <div className="space-y-4">

                {/* TECH STACK */}
                <select
                  value={formData.techStack}
                  onChange={(e)=>setFormData({...formData,techStack:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                >
                  <option value="">Select Developer Type *</option>

                  <option>Mobile App Developers</option>
                  <option>Angular Developers</option>
                  <option>ReactJS Developers</option>
                  <option>Flutter Developers</option>
                  <option>Xamarin Developers</option>
                  <option>Golang Developers</option>
                  <option>React Native Developers</option>
                  <option>UI/UX Developers</option>
                  <option>E-Commerce Developers</option>
                  <option>Blockchain Developers</option>
                  <option>Chatbot Developers</option>
                  <option>Salesforce Developers</option>
                  <option>AWS Developers</option>
                  <option>Healthcare Developers</option>
                  <option>Odoo Developers</option>
                  <option>DevOps Engineers</option>
                  <option>Cloud Consultants</option>
                  <option>QA Engineers</option>
                  <option>Generative AI Developers</option>
                </select>

                {/* DEVELOPERS */}
                <select
                  value={formData.developers}
                  onChange={(e)=>setFormData({...formData,developers:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                >
                  <option value="">Number of Developers *</option>
                  <option>1</option>
                  <option>2-3</option>
                  <option>4-6</option>
                  <option>6+</option>
                </select>

                {/* HIRING TYPE */}
                <select
                  value={formData.hiringType}
                  onChange={(e)=>setFormData({...formData,hiringType:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                >
                  <option value="">Hiring Type *</option>
                  <option>Full-Time</option>
                  <option>Part-Time</option>
                  <option>Hourly</option>
                </select>

                {/* BUDGET */}
                <select
                  value={formData.budget}
                  onChange={(e)=>setFormData({...formData,budget:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                >
                  <option value="">Budget *</option>
                  <option>₹50K - ₹1L</option>
                  <option>₹1L - ₹3L</option>
                  <option>₹3L+</option>
                </select>

                {/* TIMELINE */}
                <select
                  value={formData.timeline}
                  onChange={(e)=>setFormData({...formData,timeline:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                >
                  <option value="">Start Timeline *</option>
                  <option>Immediately</option>
                  <option>Within 2 Weeks</option>
                  <option>Within 1 Month</option>
                </select>

                {/* MESSAGE */}
                <textarea
                  value={formData.message}
                  onChange={(e)=>setFormData({...formData,message:e.target.value})}
                  className="w-full border p-3 rounded text-black"
                  placeholder="Describe your project requirements..."
                />

                {/* NDA */}
                <label className="flex items-center text-sm text-black">
                  <input
                    type="checkbox"
                    checked={formData.nda}
                    onChange={(e)=>setFormData({...formData,nda:e.target.checked})}
                    className="mr-2"
                  />
                  Accept NDA *
                </label>

              </div>

              <button
                disabled={loading}
                className="w-full mt-6 py-3 bg-black text-white rounded"
              >
                {loading ? "Sending..." : "Submit →"}
              </button>
            </form>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-black">
                🎉 Request Submitted
              </h2>
              <p className="mt-2 text-gray-600">
                Redirecting...
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}