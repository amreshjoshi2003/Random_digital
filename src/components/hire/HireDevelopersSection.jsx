import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function HireDevelopersSection() {

  const developers = [
    "Mobile App Developers",
    "Angular Developers",
    "ReactJS Developers",
    "Flutter Developers",
    "Xamarin Developers",
    "Golang Developers",
    "React Native Developers",
    "UI/UX Developers",
    "E-Commerce Developers",
    "Blockchain Developers",
    "Chatbot Developers",
    "Salesforce Developers",
    "AWS Developers",
    "Healthcare Developers",
    "Odoo Developers",
    "DevOps Engineers",
    "Cloud Consultants",
    "QA Engineers",
    "Generative AI Developers"
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">

      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Hire Developers From{" "}
            <span className="text-amber-500">Radoms</span>{" "}
            <span className="text-cyan-600">Digital</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Scale your development team with skilled engineers across modern technologies.
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">

          {developers.map((dev, index) => (
            <Link key={index} href="/hiringform">

              <div
                className="group bg-white border border-gray-200 rounded-xl
                px-4 py-3 flex items-center justify-between
                shadow-sm md:shadow-md hover:shadow-xl
                transform md:hover:-translate-y-1 md:hover:scale-[1.03]
                hover:bg-gradient-to-r hover:from-yellow-400 hover:to-red-500
                transition duration-300 ease-out cursor-pointer"
              >

                <span className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-white">
                  Hire {dev}
                </span>

                <ArrowUpRight
                  size={16}
                  className="text-gray-400 group-hover:text-white transition transform group-hover:translate-x-1"
                />

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}