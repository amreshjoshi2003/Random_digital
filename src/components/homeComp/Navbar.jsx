"use client";
import { logoBig, navLinks } from "@/data/home";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FaChevronDown } from "react-icons/fa";
import { RiMenu3Fill } from "react-icons/ri";

let hideTimeout;

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const menuRef = useRef(null);
  const router = useRouter();

  const handleDropdownToggle = (id) => {
    setOpenDropdownId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !e.target.closest(".mobile-toggle-button")
      ) {
        setToggle(false);
      }
    };
    if (toggle) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [toggle]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolling(scrollTop > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolling ? "bg-[#0D1B2A] shadow-lg" : "bg-[#0D1B2A]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex justify-between items-center text-white">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <Image src={logoBig} alt="Radoms Digital" height={30} width={200} />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className="relative"
              onMouseEnter={() => {
                clearTimeout(hideTimeout);
                setOpenDropdownId(link.id);
              }}
              onMouseLeave={() => {
                hideTimeout = setTimeout(() => setOpenDropdownId(null), 400);
              }}
            >
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded-md text-[15px] font-medium capitalize cursor-pointer transition-all duration-300 ${
                  active === link.url
                    ? "text-amber-500 border-b-4 border-amber-500"
                    : "text-white"
                } hover:text-amber-400 hover:bg-[#112133]`}
              >
                <Link href={link.url} onClick={() => setActive(link.url)}>
                  {link.title}
                </Link>
                {link.children && (
                  <FaChevronDown
                    size={14}
                    className={`text-gray-400 transition-transform duration-300 ${
                      openDropdownId === link.id ? "rotate-180" : ""
                    }`}
                  />
                )}
              </div>
              <AnimatePresence>
                {link.children && openDropdownId === link.id && (
                  <motion.ul
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => clearTimeout(hideTimeout)}
                    onMouseLeave={() => {
                      hideTimeout = setTimeout(
                        () => setOpenDropdownId(null),
                        400
                      );
                    }}
                    className="absolute top-full left-0 mt-3 w-max flex flex-col backdrop-blur-md bg-[#0D1B2A]/95 border border-white/20 shadow-xl z-20 rounded-lg min-w-[200px]"
                  >
                    {link.children.map((child, idx) => (
                      <Link href={child.url} key={child.url || idx}>
                        <motion.li className="px-4 py-2 text-sm text-white hover:bg-white/10 hover:text-amber-400 transition-all duration-300">
                          {child.title}
                        </motion.li>
                      </Link>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/contact">
            <button className="px-5 py-2 rounded-full text-white text-sm font-semibold bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-red-600 hover:to-yellow-400 shadow-md transition-transform duration-300 hover:scale-105">
              Contact Us
            </button>
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex items-center gap-3">
          {!toggle && (
            <button
              onClick={() => setToggle(true)}
              className="z-50 mobile-toggle-button text-white"
            >
              <RiMenu3Fill size={24} />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className={`md:hidden bg-[#0D1B2A] text-white fixed top-0 right-0 w-[85%] h-full shadow-lg transition-transform duration-300 z-40 ${
          toggle ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <Image src={logoBig} alt="Radoms Digital" width={150} height={30} />
          <button onClick={() => setToggle(false)} className="text-white">
            <AiOutlineClose size={24} />
          </button>
        </div>
        <ul className="flex flex-col gap-4 p-4 overflow-y-auto max-h-[85vh]">
          {navLinks.map((link) => (
            <li key={link.id}>
              <div
                onClick={() =>
                  link.children
                    ? handleDropdownToggle(link.id)
                    : (setToggle(false), setActive(link.url))
                }
                className="flex items-center justify-between px-3 py-2 text-base font-medium rounded hover:bg-[#112133] cursor-pointer"
              >
                <Link
                  href={link.url}
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setToggle(false);
                  }}
                >
                  {link.title}
                </Link>
                {link.children && (
                  <FaChevronDown
                    size={14}
                    className={`ml-2 transition-transform ${
                      openDropdownId === link.id ? "rotate-180" : ""
                    }`}
                  />
                )}
              </div>
              {link.children && openDropdownId === link.id && (
                <ul className="pl-4 mt-1 border-l border-white/20">
                  {link.children.map((child, idx) => (
                    <li key={child.url || idx}>
                      <Link
                        href={child.url}
                        onClick={() => {
                          setToggle(false);
                          setActive(child.url);
                          setOpenDropdownId(null);
                        }}
                        className="block py-2 text-sm text-white hover:bg-white/10 hover:text-amber-400 rounded transition"
                      >
                        {child.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="mt-4">
            <Link href="/contact">
              <button className="w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 text-white py-2 rounded-md hover:opacity-90 transition">
                Contact Us
              </button>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
