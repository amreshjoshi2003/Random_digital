import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Hands-On Robotics & AI Projects",
    description:
      "Students design, prototype, and deploy real robotics systems and AI-driven applications. Every module includes practical lab implementation aligned with modern industry standards.",
    image: "/robotics/11.jpeg",
  },
  {
    title: "Mentorship by Industry Experts",
    description:
      "Learn directly from engineers and AI professionals with real-world experience in automation, machine learning, and intelligent systems development.",
    image: "/robotics/2.jpeg",
  },
  {
    title: "Strategically Structured Curriculum",
    description:
      "Our curriculum is designed in progressive stages—starting from strong technical foundations and advancing toward advanced robotics integration and AI deployment.",
    image: "/robotics/3.jpeg",
  },
  {
    title: "Career & Placement Preparation",
    description:
      "Dedicated career support including resume development, portfolio building, mock interviews, and industry networking guidance.",
    image: "/robotics/4.jpeg",
  },
  {
    title: "Recognized Professional Certification",
    description:
      "Industry-recognized certification validating both theoretical knowledge and applied project expertise.",
    image: "/robotics/18.jpeg",
  },
  {
    title: "Real-World Industry Exposure",
    description:
      "Case studies, collaborative lab simulations, and real-world problem-solving sessions aligned with current global technology trends.",
    image: "/robotics/10.jpeg",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative w-full bg-gradient-to-b from-gray-50 to-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Badge */}
        <div className="text-center">
          <span className="inline-block px-5 py-2 text-sm font-semibold bg-orange-50 text-orange-600 rounded-full tracking-wide">
            Excellence in Robotics & Artificial Intelligence Education
          </span>
        </div>

        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mt-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            Transforming Students into
            <span className="block bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Industry-Ready AI Professionals
            </span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            Our comprehensive Robotics & Artificial Intelligence program blends
            academic rigor, real-world implementation, and structured mentorship
            to prepare students for high-impact careers in emerging technologies.
          </p>
        </div>

        {/* ================= STATS SECTION ================= */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

          <div>
            <h3 className="text-4xl font-bold text-gray-900">
              100+
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Hands-On Projects
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-gray-900">
              15+
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Expert Mentors
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-gray-900">
              95%
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Student Satisfaction
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-gray-900">
              Industry
            </h3>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Aligned Curriculum
            </p>
          </div>

        </div>

        {/* ================= FEATURE GRID ================= */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-8">
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ================= CTA SECTION ================= */}
        <div className="mt-20 text-center">
          <Link
            href="/Robotics-students"
            className="inline-block px-10 py-4 text-lg font-semibold text-white 
                       bg-gradient-to-r from-orange-500 to-orange-600 
                       rounded-2xl shadow-lg 
                       hover:shadow-[0_10px_30px_rgba(249,115,22,0.35)] 
                       hover:scale-[1.04] transition-all duration-300"
          >
            Enroll Now & Start Your AI Journey
          </Link>
        </div>

      </div>
    </section>
  );
}
