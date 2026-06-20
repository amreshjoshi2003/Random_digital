export const dynamic = 'force-static';
import Accordian from "@/components/careerComp/Accordian";
import { jobs, OfficeImg } from "@/data/career";
import Image from "next/image";
import Link from "next/link"; // Added

export const metadata = {
  title: "Careers | Radoms Digital",
  description:
    "Be part of a dynamic team driving innovation and creating impactful solutions. Join us and grow together.",
  keywords:
    "Radoms Digital, careers, software development, IT services, custom apps, web solutions, digital agency",
  openGraph: {
    title: "Careers Radoms Digital",
    description:
      "Be part of a dynamic team driving innovation and creating impactful solutions. Join us and grow together.",
    images: [
      {
        url: "/clients.webp",
        width: 1200,
        height: 630,
        alt: "Careers Radoms Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radoms Digital - Careers",
    description:
      "Be part of a dynamic team driving innovation and creating impactful solutions. Join us and grow together.",
    images: ["/clients.webp"],
  },
};

const Career = () => {
  return (
    <div className="bg-[#f5f5f5]">
      <div
        style={{ backgroundImage: `url("/clients.webp")` }}
        className="h-[40vh] sm:h-[60vh] bg-center bg-cover flex items-center justify-center flex-col sm:flex-col text-white text-center md:flex-row px-6 sm:px-10 md:px-14 lg:px-16"
      >
        <div>
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-center sm:text-left text-white">
            Career
          </h1>
        </div>
      </div>

      <div className="my-8">
        <h2 className="text-center font-black md:text-[40px] sm:text-[30px] xs:text-[25px] text-[25px] mb-2 text-black">
          Let&apos;s make it happen
        </h2>
        <p className="text-center text-gray-800">
          Be part of a dynamic team driving innovation and creating impactful
          solutions. Join us and grow together.
        </p>
      </div>
      <div className="w-full max-w-7xl p-5 pb-10 mx-auto mb-10 gap-5 space-y-5 columns-1 sm:columns-2 lg:columns-3">
  {OfficeImg.map((url, index) => (
    <Image
      key={index}
      src={url}
      alt="team"
      className="rounded-md w-full"
      width={500}
      height={300}
    />
  ))}
</div>


      <div className="bg-[#f5f5f5] py-6">
        <div>
          <h2 className="text-center text-black font-black md:text-[40px] sm:text-[30px] xs:text-[25px] text-[25px] mb-2">
            Our open positions
          </h2>
          <p className="text-center text-gray-800">
            We are always on the lookout for talented people
          </p>
        </div>
        <div className="max-w-7xl mx-auto mt-10 bg-white rounded-2xl">
          {jobs.length > 0 ? (
            jobs.map((job, index) => <Accordian key={index} job={job} />) // Updated
          ) : (
            <div className="py-5 flex flex-col items-center justify-center">
              <h1 className="text-lg text-white px-4 py-2 rounded-lg">
                Currently no vacancies, but we&apos;re always eager to connect!
                Share your resume with us.
              </h1>
              <Link href={`mailto:hr@radomsdigital.com`} target="_blank">
                <p className="bg-[#050816] rounded-md px-4 py-2 text-lg font-semibold text-white">
                  hr@radomsdigital.com
                </p>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Career;
