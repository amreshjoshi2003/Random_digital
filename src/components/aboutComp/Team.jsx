import React from "react";
import { teamsImage } from "@/data/aboutUs";
import Image from "next/image";

const Team = () => {
  return (
    <div className="w-full max-w-7xl p-5 pb-10 mx-auto mb-10 gap-5 columns-3 space-y-5">
      {teamsImage.map((url, index) => (
        <Image
          key={index}
          src={url}
          alt="team"
          className="rounded-md"
          width={600}
          height={400}
        />
      ))}
    </div>
  );
};

export default Team;

