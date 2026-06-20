"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaHeadphonesAlt } from "react-icons/fa";
import { LuMail, LuPhoneCall } from "react-icons/lu";

const Call = () => {
  const [isOpen, setIsOpen] = useState(false);
  const callRef = useRef(null);

  const handleCallOpen = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (callRef.current && !callRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      <div
        ref={callRef}
        className="mr-3 sm:mr-0 relative border-[1px] z-5 border-[#a5a5a547] duration-300 bg-white hover:bg-[#DB9739] p-2 rounded-full cursor-pointer"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="animate-ping absolute inline-flex h-6 sm:h-12 w-6 sm:w-12 rounded-full bg-[#e8a548] opacity-75"></span>
          <span className="animate-ping absolute inline-flex h-8 sm:h-16 w-8 sm:w-16 rounded-full bg-[#e8a548] opacity-50"></span>
          <span className="animate-ping absolute inline-flex h-10 sm:h-20 w-10 sm:w-20 rounded-full bg-[#e8a548] opacity-25"></span>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex items-center justify-center">
          <LuPhoneCall size={22} color="#000000" onClick={handleCallOpen} />
        </div>
      </div>

      {isOpen && (
        <div
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          className="absolute right-[50px] sm:right-[100px] top-[50px] sm:top-[72px] z-10 w-3/4 sm:w-1/4 bg-[#343131] rounded-lg overflow-hidden"
        >
          <div className="flex text-white gap-5 bg-[#DB9739] p-4">
            <FaHeadphonesAlt size={28} />
            <p className="font-semibold">
              Lets Contact With Radoms Digital Team
            </p>
          </div>
          <div className="border-b border-gray-500 px-4 py-2 text-white font-bold uppercase">
            For Quick connect
          </div>
          <div className="px-4 py-3 text-white">
            <div className="flex items-center gap-3 cursor-pointer">
              <LuPhoneCall />
              <Link href={"tel: +919415770571"}>
                <p className="hover:underline text-sm">+91 94157 70571</p>
              </Link>
            </div>
            <div className="flex items-center gap-3 cursor-pointer mt-2">
              <LuMail />
              <Link href={`mailto:info@radomsdigital.com`} target="_blank">
                <p className="hover:underline text-sm">
                  info@radomsdigital.com
                </p>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Call;
