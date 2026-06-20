import React from "react";
import { whatsapp } from "@/data/home";
import Image from "next/image";
import Link from "next/link";

const Whatsapp = () => {
  return (
    <div className="text-[#25d366] fixed bottom-6 left-6 z-50 hover:scale-125 transition ease-in-out duration-300 cursor-pointer">
      <Link href="https://wa.me/919415770571" target="_blank">
        <div className="block sm:hidden">
          <Image src={whatsapp} height={35} width={35} alt="Whatsapp" />
        </div>
        <div className="hidden sm:block">
          <Image src={whatsapp} height={50} width={50} alt="Whatsapp" />
        </div>
      </Link>
    </div>
  );
};

export default Whatsapp;
