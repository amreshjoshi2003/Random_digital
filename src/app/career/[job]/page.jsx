"use client";

import { jobs } from "@/data/career";
import {
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "next-share";
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaCheckCircle, FaRegCopy, FaShare } from "react-icons/fa";

const JobDetail = ({ params }) => {
  const { job } = params;
  const [selectedJob, setSelectedJob] = useState(null);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    const foundJob = jobs.find(
      (item) => item.jobTitle.toLowerCase().replace(/\s+/g, "-") === job
    );
    setSelectedJob(foundJob);

    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, [job]);

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      })
      .catch((err) => console.log("failed to copy url", err));
  };

  if (!selectedJob) {
    return (
      <div className="text-white p-6 bg-[#050816] min-h-screen">
        Job not found
      </div>
    );
  }

  const pageUrl = `https://yourdomain.com/career/${selectedJob.jobTitle
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  return (
    <div className="text-white bg-white min-h-screen p-4 sm:p-6">
      <Head>
        <title>{selectedJob.jobTitle}</title>
        <meta name="description" content={selectedJob.jobDescription.summary} />
        <meta property="og:title" content={selectedJob.jobTitle} />
        <meta property="og:description" content={selectedJob.jobDescription.summary} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={selectedJob.jobTitle} />
        <meta name="twitter:description" content={selectedJob.jobDescription.summary} />
      </Head>

      <div className="max-w-3xl mx-auto bg-gray-50 p-4 sm:p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">{selectedJob.jobTitle}</h1>

        <div>
          <h2 className="text-xl font-semibold mt-4 text-gray-800">Summary:</h2>
          <p className="text-base mt-2 text-gray-600">{selectedJob.jobDescription.summary}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mt-4 text-gray-800">Responsibilities:</h2>
          <ul className="list-disc ml-4">
            {selectedJob.jobDescription.responsibilities.map((item, index) => (
              <li className="text-base mt-2 text-gray-600" key={index}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mt-4 text-gray-800">Requirements:</h2>
          <ul className="list-disc ml-4">
            {selectedJob.jobDescription.requirements.map((item, index) => (
              <li className="text-base mt-2 text-gray-600" key={index}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
          <div className="flex flex-col sm:flex-row items-center  gap-2 sm:gap-4 text-center sm:text-left">
            <h1 className="text-lg font-semibold text-blue-600">
              Share your resume on:
            </h1>
            <Link href="mailto:hr@radomsdigital.com" target="_blank">
              <p className="text-base underline text-[#e9965b]">hr@radomsdigital.com</p>
            </Link>
          </div>

          <div className="relative ">
            <button
              className="p-3 border-2 border-gray-600 text-gray-400 rounded-full"
              onClick={() => setShowSharePopup(!showSharePopup)}
            >
              <FaShare />
            </button>

            {showSharePopup && (
              <div className="absolute right-4 top-full mt-2 w-[90vw] max-w-xs bg-white text-black rounded-lg shadow-lg z-10 p-3">
                <div className="flex items-center border rounded-md p-2 mb-3">
                  <input
                    className="flex-1 text-sm outline-none min-w-[200px] max-w-[280px]"
                    value={currentUrl}
                    readOnly
                  />
                  <button className="ml-2" onClick={copyToClipboard}>
                    {copied ? (
                      <FaCheckCircle color="green" size={19} />
                    ) : (
                      <FaRegCopy size={19} />
                    )}
                  </button>
                </div>
                <div className="flex justify-center gap-3 flex-wrap">
                  <FacebookShareButton url={currentUrl}><FacebookIcon size={32} round /></FacebookShareButton>
                  <WhatsappShareButton url={currentUrl}><WhatsappIcon size={32} round /></WhatsappShareButton>
                  <TwitterShareButton url={currentUrl}><TwitterIcon size={32} round /></TwitterShareButton>
                  <LinkedinShareButton url={currentUrl}><LinkedinIcon size={32} round /></LinkedinShareButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
