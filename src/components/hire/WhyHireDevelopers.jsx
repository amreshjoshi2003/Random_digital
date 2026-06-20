import { Users, Clock, Star, Globe, DollarSign, RefreshCcw } from "lucide-react";
import Link from "next/link";

export default function WhyHireDevelopers() {

  const features = [
    {
      icon: <Users size={24} />,
      title: "30+ Expert Developers",
      desc: "A talented team of experienced developers ready to build scalable mobile and web applications."
    },
    {
      icon: <Clock size={24} />,
      title: "Hire in 48 Hours",
      desc: "Quickly onboard highly skilled developers and start your project within just two days."
    },
    {
      icon: <Star size={24} />,
      title: "5+ Years of Expertise",
      desc: "Our developers bring deep industry knowledge and experience building modern applications."
    },
    {
      icon: <Globe size={24} />,
      title: "Work in Your Time Zone",
      desc: "Collaborate seamlessly with developers who align with your preferred working hours."
    },
    {
      icon: <DollarSign size={24} />,
      title: "Up to 40% Cost Saving",
      desc: "Reduce development costs while maintaining exceptional code quality and performance."
    },
    {
      icon: <RefreshCcw size={24} />,
      title: "Easy Replacement Policy",
      desc: "Flexible hiring models with quick developer replacement if needed."
    }
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-20 lg:py-24">

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Hire Developers From{" "}
            <span className="text-amber-500">Radoms</span>{" "}
            <span className="text-cyan-600">Digital</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto">
            Work with highly skilled developers who deliver scalable,
            high-performance applications with innovation, reliability,
            and modern technology.
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {features.map((item, index) => (
            <Link key={index} href="/hiringform">

              <div
                className="bg-white border border-gray-200 rounded-xl p-6 md:p-7
                shadow-md hover:shadow-2xl
                transform hover:-translate-y-2 hover:scale-[1.02]
                transition duration-300 ease-out cursor-pointer"
              >

                {/* Icon + Title */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-4">

                  <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center
                  bg-gradient-to-br from-gray-100 to-gray-200
                  rounded-full text-gray-700">
                    {item.icon}
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>

                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}