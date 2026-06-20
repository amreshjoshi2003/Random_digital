"use client";
import Link from "next/link";
import { useState } from "react";
import Button from "../Button";

const Accordian = ({ job }) => {
  const [accordianOpen, setAccordianOpen] = useState(false);
  const slug = job.jobTitle.toLowerCase().replace(/\s+/g, "-");

  return (
    <div
      className={`text-white my-2 px-4 py-6 border sm:border-none border-blue-950 rounded-none md:rounded-2xl ${
        accordianOpen ? "bg-white" : "bg-slate-50"
      }`}
    >
      <button
        onClick={() => setAccordianOpen(!accordianOpen)}
        className="flex justify-between w-full"
      >
        <span className="text-xl text-black">{job.jobTitle}</span>
        <svg
          className="fill-indigo-500 shrink-0 ml-8"
          width="16"
          height="16"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            y="7"
            width="16"
            height="2"
            rx="1"
            className={`transform origin-center transition duration-200 ease-out ${
              accordianOpen && "!rotate-180"
            }`}
          />
          <rect
            y="7"
            width="16"
            height="2"
            rx="1"
            className={`transform origin-center rotate-90 transition duration-200 ease-out ${
              accordianOpen && "!rotate-180"
            }`}
          />
        </svg>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out text-gray-200 text-sm ${
          accordianOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-base mt-3 text-gray-600">
            <strong className="text-lg text-gray-800">Summary:</strong>{" "}
            {job.jobDescription.summary}
          </p>
          <p className="text-base mt-3">
            <strong className="text-lg text-gray-800 ">Responsibilities:</strong>
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-0 sm:gap-4">
              <h1 className=" text-lg font-semibold rounded-lg text-gray-700">
                Share your resume on:
              </h1>
              <Link href={`mailto:${"hr@radomsdigital.com"}`} target="_blank">
                <p className="text-base underline text-gray-600">hr@radomsdigital.com</p>
              </Link> 
            </div>
          </div>
          <div className="mt-4">
            <Link href={`/career/${slug}`}>
              <Button title={"View in detail"} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordian;
