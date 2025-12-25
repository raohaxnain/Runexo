import React from "react";
import Image from "next/image";
import Link from "next/link";
interface LimitedOfferSectionProps {
     buttonText: string;
     buttonLink?: string;
}

const LimitedOfferSection: React.FC<LimitedOfferSectionProps> = ({
     buttonText,
     buttonLink = "#",
}) => {
     return (
          <section className="w-full lg:pt-[153px] pt-20">
               <div className="w-full max-w-[1240px] px-5 mx-auto">
                    <div className="w-full grid md:grid-cols-2 gap-5">
                         {/* Left Content */}
                         <div>
                              {/* Tag */}
                              <div className="text-sm font-normal leading-[18px] font-inter rounded-full py-2 px-3 inline-block border border-white/10 bg-black3">
                                   <span className="text-gradient2">Limited Offer</span>
                              </div>

                              {/* Heading */}
                              <h2 className="md:text-[48px] text-[32px] my-4 text-white font-medium max-w-[520px] md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">
                                   Irresistible Offer: Pay Only for What You Use
                              </h2>

                              {/* Features */}
                              <ul className="space-y-3 mb-10">
                                   {[
                                        "GPU Time: From $0.99/hr",
                                        "Storage Add-Ons: Save up to 70% (limited time)",
                                        "Comparison: $200/month AWS vs $59/month Runexo Storage",
                                   ].map((item, index) => (
                                        <li key={index} className="flex gap-3 items-center">
                                             <svg
                                                  xmlns="http://www.w3.org/2000/svg"
                                                  viewBox="0 0 20 20"
                                                  fill="none"
                                                  stroke="rgb(255, 255, 255 , 0.6)"
                                                  strokeWidth="2"
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                  style={{ width: "20px", height: "20px" }}
                                             >
                                                  <polyline points="20 6 9 17 4 12"></polyline>
                                             </svg>
                                             <p className="text-base text-white/60 font-medium font-inter">
                                                  {item}
                                             </p>
                                        </li>
                                   ))}
                              </ul>

                              {/* Price */}
                              <h2 className="text-[48px] leading-[52px] mb-14 font-inter text-white font-medium tracking-[-2.4px]">
                                   $99 <span className="text-sm font-medium">per year</span>
                              </h2>

                              {/* Payment info */}
                              <div className="flex items-center gap-[15px]">
                                   <h6 className="text-sm font-medium leading-5 text-white/60">
                                        Secure payments with
                                   </h6>
                                   <Image
                                        src="/images/payments-icon.png"
                                        alt="Payment options"
                                        width={120}
                                        height={24}
                                   />
                              </div>

                              {/* Button + Subtext */}
                              <div className="mt-6 ">
                                   <Link
                                        href={buttonLink}
                                        className="bg-linear-to-t w-full to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
                                   >
                                        {buttonText}
                                   </Link>
                                   <p className="text-sm mt-3 font-medium leading-[22.4px] text-white/60">
                                        No setup. No downtime. Just compute power.
                                   </p>
                              </div>
                         </div>

                         {/* Right Image */}
                         <div className="w-full relative -mt-[108px] rounded-2xl">
                              <img
                                   src="/images/auto11-img.png"
                                   alt="Runexo Offer"
                                   className="md:max-w-[inherit] rounded-2xl"
                              />
                         </div>
                    </div>
               </div>
          </section>
     );
};

export default LimitedOfferSection;
