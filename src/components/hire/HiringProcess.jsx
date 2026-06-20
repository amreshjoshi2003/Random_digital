import { ClipboardList, Users, Code2, Rocket } from "lucide-react";
import Link from "next/link";

export default function HiringProcess() {

  const steps = [
    {
      icon: <ClipboardList size={30} strokeWidth={2} />,
      title: "Share Your Requirements",
      desc: "Tell us about your project goals, technical requirements, and timeline. Our experts analyze your needs and prepare the best developer match."
    },
    {
      icon: <Users size={30} strokeWidth={2} />,
      title: "Get Matched With Experts",
      desc: "We carefully match you with highly skilled developers from our talent pool based on your project needs and technology stack."
    },
    {
      icon: <Code2 size={30} strokeWidth={2} />,
      title: "Start Development Quickly",
      desc: "Your developers begin working on your project immediately with transparent communication and agile workflows."
    },
    {
      icon: <Rocket size={30} strokeWidth={2} />,
      title: "Scale Your Team Anytime",
      desc: "As your project grows, easily scale your development team by adding more specialists to accelerate delivery."
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white">

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Simple Hiring Process
          </h2>

          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Hiring skilled developers from{" "}
            <span className="text-amber-500 font-semibold">Radoms</span>{" "}
            <span className="text-cyan-600 font-semibold">Digital</span>{" "}
            is simple, fast, and transparent. Follow our streamlined process
            to start building your project with top-tier developers.
          </p>

        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">

          {steps.map((step, index) => (
            <Link key={index} href="/hiringform">

              <div
                className="group bg-gray-50 border border-gray-200 rounded-xl p-6 md:p-7
                shadow-sm hover:shadow-xl
                transform hover:-translate-y-1 hover:scale-[1.02]
                transition duration-300 cursor-pointer"
              >

                {/* Icon */}
                <div className="w-16 h-16 flex items-center justify-center
                rounded-full bg-gradient-to-br from-yellow-400 to-red-500
                text-white shadow-lg mb-5
                group-hover:scale-110 transition duration-300">
                  {step.icon}
                </div>

                {/* Step Number */}
                <p className="text-xs sm:text-sm text-gray-400 mb-1">
                  Step {index + 1}
                </p>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.desc}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}