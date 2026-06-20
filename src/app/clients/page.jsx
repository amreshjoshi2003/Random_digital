export const dynamic = 'force-static';
import { clients } from "@/data/home";
import Image from "next/image";

export const metadata = {
  title: "Our Clients | Radoms Digital",
  description:
    "Explore the diverse range of clients who trust Radoms Digital for innovative software solutions. From startups to enterprises, we deliver excellence across industries.",
  keywords:
    "Radoms Digital, careers, software development, IT services, custom apps, web solutions, digital agency",
  openGraph: {
    title: "Our Clients  Radoms Digital",
    description:
      "Explore the diverse range of clients who trust Radoms Digital for innovative software solutions. From startups to enterprises, we deliver excellence across industries.",
    images: [
      {
        url: "/clients.webp",
        width: 1200,
        height: 630,
        alt: "Our Clients Radoms Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radoms Digital - Our Clients",
    description:
      "Explore the diverse range of clients who trust Radoms Digital for innovative software solutions. From startups to enterprises, we deliver excellence across industries.",
    images: ["/clients.webp"],
  },
};

const Clients = () => {
  return (
    <div className="bg-[#F5F5F5]">
      <div
        style={{
          backgroundImage: ` url("/clients.webp")`,
        }}
        className="h-[40vh] sm:h-[60vh] bg-center bg-cover flex items-center justify-center flex-col sm:flex-col text-white text-center md:flex-row px-6 sm:px-10 md:px-14 lg:px-16"
      >
        <div className="text-white">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-center sm:text-left">
            Clients
          </h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-10">
        <div className="flex flex-wrap items-center justify-center gap-5">
          {clients.map((client) => (
            <div
              key={client.id}
              className="w-[250px] h-[250px] bg-white shadow-custom cursor-pointer rounded-lg flex justify-center items-center"
            >
              <Image
                src={client.logo}
                alt={client.name}
                width={200}
                height={200}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Clients;

