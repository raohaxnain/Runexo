import Link from "next/link";
import React from "react";

interface HowItWorksSectionProps {
     buttonText: string;
     buttonLink?: string;
}

const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
     buttonText,
     buttonLink = "#",
}) => {
     return (
          <section className="w-full lg:pt-[153px] pt-20">
               <div className="w-full max-w-[1240px] px-5 mx-auto">
                    {/* Header */}
                    <div className="text-center mb-14">
                         <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
                              <span className="text-gradient2">How It Works</span>
                         </div>
                         <h2 className="md:text-[48px] text-[32px] my-3 text-white font-medium mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">
                              Get Started in 3 Simple Steps
                         </h2>
                    </div>

                    {/* Video */}
                    <video
                         autoPlay
                         muted
                         controls
                         loop
                         className="rounded-[20px]"
                         src="https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4"
                         poster="https://framerusercontent.com/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg"
                    ></video>

                    {/* Steps */}
                    <div className="grid mt-4 md:grid-cols-3 gap-4">
                         <div className="shadow-3xl p-6 rounded-2xl card-bg">
                              <h4 className="text-xl font-normal leading-7 text-white flex items-center gap-4">
                                   <span>1.</span> Choose Your GPU
                              </h4>
                         </div>
                         <div className="shadow-3xl p-6 rounded-2xl card-bg">
                              <h4 className="text-xl font-normal leading-7 text-white flex items-center gap-4">
                                   <span>2.</span> Launch [App Name]
                              </h4>
                         </div>
                         <div className="shadow-3xl p-6 rounded-2xl card-bg">
                              <h4 className="text-xl font-normal leading-7 text-white flex items-center gap-4">
                                   <span>3.</span> Save & Scale Easily
                              </h4>
                         </div>
                    </div>

                    {/* Button */}
                    <div className="text-center mt-14">
                         <Link
                              href={buttonLink}
                              className="bg-linear-to-t to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
                         >
                              {buttonText}
                         </Link>
                         <p className="text-sm mt-3 font-medium leading-[22.4px] text-white/[60%]">
                              No setup. No downtime. Just compute power.
                         </p>
                    </div>
               </div>
          </section>
     );
};

export default HowItWorksSection;
