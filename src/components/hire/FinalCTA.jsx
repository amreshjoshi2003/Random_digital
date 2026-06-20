import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">

      {/* background glow */}
      <div className="absolute -top-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute -bottom-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-red-200 rounded-full blur-3xl opacity-30"></div>

      <div className="relative max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">

        {/* heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Start Building With Expert Developers Today
        </h2>

        {/* description */}
        <p className="text-gray-600 text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Partner with experienced engineers from{" "}
          <span className="font-semibold text-amber-500">Radoms</span>{" "}
          <span className="font-semibold text-cyan-600">Digital</span>{" "}
          and accelerate your product development with scalable,
          high-performance solutions.
        </p>

        {/* main button */}
        <Link
          href="/hiringform"
          className="inline-block bg-gradient-to-r from-yellow-400 to-red-500
          text-white px-7 py-3 sm:px-10 sm:py-4 rounded-full
          text-base sm:text-lg font-semibold
          shadow-lg hover:shadow-xl hover:opacity-90 transition"
        >
          Hire Developers
        </Link>

        {/* trust badges */}
        <div
          className="flex flex-col sm:flex-row flex-wrap justify-center
          items-center gap-3 sm:gap-6 text-gray-500 text-sm mt-10"
        >
          <span>✔ 50+ Developers</span>
          <span>✔ 120+ Projects Delivered</span>
          <span>✔ Global Clients</span>
        </div>

      </div>

    </section>
  );
}