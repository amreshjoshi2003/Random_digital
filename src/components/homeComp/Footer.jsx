"use client";

import { useState } from "react";
import { footerColumns } from "@/data/footer";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaLinkedin,
} from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const logoBig = "/images/logo-big.png";

const Footer = () => {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <footer className="bg-[#0c1c2c] text-white w-full text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-16 py-6 sm:py-10">
        {/* Grid columns */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 sm:gap-6 mb-6">
          {footerColumns.map((column, index) => (
            <div
              key={index}
              className="space-y-1 sm:space-y-2 col-span-1 sm:col-span-1"
            >
              <h3 className="text-base font-semibold whitespace-nowrap">
                {column.title}
              </h3>

              <ul
                className={`space-y-1 transition-all duration-300 ease-in-out ${
                  openSections[index] ? "block" : "hidden"
                } sm:block`}
              >
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white text-xs sm:text-sm transition duration-200"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="sm:hidden">
                <button
                  onClick={() => toggleSection(index)}
                  className="text-xs text-blue-400 hover:underline focus:outline-none"
                >
                  {openSections[index] ? "Show Less" : "Read More"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-4 sm:pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <div className="flex gap-3">
            <Link
              href="https://www.facebook.com/profile.php?id=61565541203303"
              target="_blank"
            >
              <FaFacebookSquare
                size={18}
                className="hover:text-[#1877F2] transition transform hover:scale-125 duration-300"
              />
            </Link>
            <Link
              href="https://www.instagram.com/radomsdigital"
              target="_blank"
            >
              <FaInstagramSquare
                size={18}
                className="hover:text-[#FE4691] transition transform hover:scale-125 duration-300"
              />
            </Link>
            <Link
              href="https://linkedin.com/in/radomsdigital"
              target="_blank"
            >
              <FaLinkedin
                size={18}
                className="hover:text-[#0077B5] transition transform hover:scale-125 duration-300"
              />
            </Link>
            <Link href="https://www.x.com/radomsdigital/" target="_blank">
              <FaSquareXTwitter
                size={18}
                className="hover:text-[#1DA1F2] transition transform hover:scale-125 duration-300"
              />
            </Link>
          </div>

          <div className="text-gray-400 text-xs flex items-center gap-2">
            <span>
              © {new Date().getFullYear()} - {new Date().getFullYear() + 1}
            </span>
            <span>|</span>
            <Link href="/" className="hover:underline">
              <Image
                src={logoBig}
                alt="Radoms Digital"
                width={100}
                height={30}
                className="object-contain"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;