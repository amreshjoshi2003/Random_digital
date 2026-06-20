import Image from "next/image";
import Link from "next/link";

export default function RoboticsLabOverview() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white pt-8 pb-20 md:pt-12 md:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Badge */}
            <span className="inline-flex items-center px-5 py-2 text-sm font-semibold bg-orange-50 text-orange-600 rounded-full tracking-wide">
              Robotics & Artificial Intelligence Infrastructure
            </span>

            {/* Heading */}
            <h2 className="mt-6 text-4xl md:text-6xl font-extrabold text-gray-900 leading-[1.05] tracking-tight">
              Engineering Innovation Labs for
              <span className="block bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Future-Ready Institutions
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
              We design and deploy institution-scale Robotics & AI laboratories
              that combine infrastructure planning, academic integration,
              and faculty enablement — ensuring long-term innovation impact
              and measurable student transformation.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-5">
              <Link
                href="/Robotics-students"
                className="px-8 py-4 rounded-2xl text-lg font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all duration-300"
              >
                Schedule Consultation
              </Link>

              <Link
                href="/Robotics-students"
                className="px-8 py-4 rounded-2xl text-lg font-semibold border border-gray-300 text-gray-800 bg-white hover:bg-gray-100 transition-all duration-300"
              >
                Explore Solutions
              </Link>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative group">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-orange-200 rounded-full blur-3xl opacity-40"></div>

            <div className="relative h-[420px] w-full rounded-[28px] overflow-hidden shadow-2xl ring-1 ring-gray-200 transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
              <Image
                src="/robotics/20.jpeg"
                alt="Robotics Lab Infrastructure Setup"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
