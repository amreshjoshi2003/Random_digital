import Link from "next/link";

export default function HireHero() {
  return (
    <section className="bg-white py-16 md:py-20 border-b border-gray-200">

      <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-5">
          Hire Dedicated Developers
        </h1>

        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Build powerful digital products with experienced developers.
          Scale your team with experts in mobile, web, cloud, and AI
          technologies to accelerate your business growth.
        </p>

        <div className="mt-8">
          <Link
            href="/hiringform"
            className="inline-block bg-gradient-to-r from-yellow-400 to-red-500 text-white px-7 py-3 rounded-full hover:opacity-90 transition text-base font-semibold shadow-md"
          >
            Hire Developers
          </Link>
        </div>

      </div>

    </section>
  );
}