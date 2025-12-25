"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

interface AiAppCardProps {
  href?: string;
  title: string;
  description: string;
  iconSrc: string;
}

const AiAppCard: React.FC<AiAppCardProps> = ({
  href = "#",
  title,
  description,
  iconSrc,
}) => {
  return (
    <Link href={href} className="w-full rounded-2xl ai-card-style group">
      <div className="bg-[url(/images/hero-img-dots.png)] bg-repeat bg-top opacity-15 group-hover:opacity-20 absolute w-full h-full bg-dot-style left-0 top-0"></div>
      <div className="p-6 h-full relative z-10 bg-linear-to-t from-black1/40 group-hover:from-black1/50 to-transparent">
        <div className="w-full flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white transition duration-500 shadow-[0_0px_10px_rgba(255,255,255,0.2)] group-hover:shadow-white/50 shadow-transparent flex items-center p-1 justify-center">
            <Image src={iconSrc} width={32} height={32} alt="" />
          </div>
          <h4 className="text-white font-inter font-medium text-base">
            {title}
          </h4>
        </div>
        <p className="text-sm font-inter text-white/40 mt-6">{description}</p>
      </div>
    </Link>
  );
};

export default AiAppCard;
