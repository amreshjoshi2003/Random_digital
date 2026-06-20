import { chooseUs } from "@/data/aboutUs";

const ChooseUs = () => {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#F5F5F5] text-white bg-center bg-cover px-4 sm:px-10 md:px-14 lg:px-16 py-6 sm:py-10"
    >
      {/* Heading */}
      <header className="mb-8 text-center md:text-left">
        <h2
          id="why-choose-us-heading"
          className="text-black text-3xl sm:text-5xl font-bold leading-tight"
        >
          Why <span className="text-gradient">Choose</span> Us
        </h2>
        <p className="text-gray-600 text-base mt-2 max-w-xl mx-auto md:mx-0">
          Discover the key reasons why businesses trust us to deliver digital excellence.
        </p>
      </header>

      {/* Content */}
      <div className="grid gap-6 md:grid-cols-2">
        {chooseUs.map((choose, index) => (
          <article
            key={index}
            className="flex gap-4 items-start border-b border-gray-300 pb-4"
          >
            <div className="bg-[#dd960c] p-3 rounded-md shrink-0" aria-hidden="true">
              {choose.icon}
            </div>
            <div className="text-left">
              <h3 className="text-[#0b8494] text-lg sm:text-2xl font-semibold mb-1">
                {choose.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {choose.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ChooseUs;
