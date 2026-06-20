import Link from "next/link";

export default function RoboticsHero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/robotics-training/robotics-bg.jpg"
          alt="Robotics and AI Training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid md:grid-cols-2 gap-12 items-center py-12 md:py-20">
        
        {/* LEFT CONTENT */}
        <div className="max-w-2xl">
          
          <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-indigo-600">
            Certified Robotics & AI Program
          </span>

          <p className="mb-4 text-sm text-gray-600">
            In collaboration with <strong>Radoms Digital</strong> &{" "}
            <strong>HALA Tech</strong>
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
            Robotics & Artificial Intelligence Training
          </h1>

          <p className="mt-6 text-lg text-gray-700 leading-relaxed">
            A structured, hands-on training program in Robotics, Artificial
            Intelligence, and Coding — designed to prepare students for
            real-world technology careers.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-4">
            
            <Link
              href="/Robotics-students"
              className="bg-gradient-to-r from-yellow-400 via-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              Apply for Enrollment
            </Link>

            <Link
              href="/robotics-training"
              className="bg-white border border-gray-300 text-gray-900 px-8 py-4 rounded-full font-semibold hover:border-orange-500 hover:text-orange-600 transition duration-300"
            >
              View Curriculum
            </Link>

          </div>

          {/* Features */}
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-600">
            <span>✔ Industry-Aligned Curriculum</span>
            <span>✔ Expert Faculty</span>
            <span>✔ Certification Included</span>
          </div>

        </div>

      </div>
    </section>
  );
}
