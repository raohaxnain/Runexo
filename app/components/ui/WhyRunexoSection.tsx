import Link from "next/link";
import Mission from "../../components/ui/mission";
import React from "react";

interface WhyRunexoSectionProps {
     buttonText: string;
     buttonLink?: string;
}

const WhyRunexoSection: React.FC<WhyRunexoSectionProps> = ({
     buttonText,
     buttonLink = "#",
}) => {
     return (
          <section className="w-full lg:pt-[153px] pt-20 pb-14">
               <div className="w-full max-w-[1240px] px-5 mx-auto">
                    {/* Header */}
                    <div className="text-center mb-14">
                         <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
                              <span className="text-gradient2">Why Runexo</span>
                         </div>
                         <h2 className="md:text-[48px] text-[32px] my-4 text-white font-medium md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">
                              Save Time and Money
                         </h2>
                         <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">
                              Stop wasting $2,000+ on a GPU rig. Stop losing hours on installs.
                         </p>
                    </div>

                    {/* Two-column comparison */}
                    <div className="grid md:grid-cols-2 gap-6">
                         {/* Traditional Setup */}
                         <div className="w-full p-[1] rounded-[20px] pricing-card-bg transition-all duration-300">
                              <div className="w-full rounded-4xl p-8">
                                   <h5 className="text-lg font-inter font-medium text-white/60 mb-6">
                                        Traditional Setup
                                   </h5>
                                   <h3 className="text-[28px] mb-3 leading-[30px] font-inter font-medium text-white">
                                        Local Setup
                                   </h3>
                                   <p className="text-base font-medium text-white/60 tracking-tighter mb-8">
                                        Hours wasted, crashes, $2,000 RTX 4090
                                   </p>
                                   <div className="h-[1] w-full bg-white/10 mt-8"></div>

                                   <h4 className="text-base font-medium font-inter text-white my-6">
                                        Problems with Local Setup
                                   </h4>
                                   <ul className="space-y-3">
                                        {[
                                             "Installing dependencies manually",
                                             "Waiting on long renders",
                                             "Crashes breaking your flow",
                                        ].map((item, idx) => (
                                             <li key={idx} className="flex gap-3 items-center">
                                                  <svg
                                                       xmlns="http://www.w3.org/2000/svg"
                                                       width="24"
                                                       height="24"
                                                       viewBox="0 0 24 24"
                                                       fill="none"
                                                       stroke="rgba(255, 255, 255, 0.6)"
                                                       strokeWidth="2"
                                                       strokeLinecap="round"
                                                       strokeLinejoin="round"
                                                  >
                                                       <line x1="18" y1="6" x2="6" y2="18" />
                                                       <line x1="6" y1="6" x2="18" y2="18" />
                                                  </svg>
                                                  <p className="text-base text-white/60 font-medium font-inter">
                                                       {item}
                                                  </p>
                                             </li>
                                        ))}
                                   </ul>
                              </div>
                         </div>

                         {/* Cloud-Native Setup */}
                         <div className="w-full p-[1] bg-[url(/images/pricing-bg.png)] shadow-4xl bg-cover bg-no-repeat rounded-[20px] transition-all duration-300">
                              <div className="w-full rounded-4xl p-8">
                                   <h5 className="text-lg font-inter font-medium text-white/60 mb-6">
                                        Cloud-Native Setup
                                   </h5>
                                   <div className="flex mb-3 items-center gap-3">
                                        <img src="/images/logo.svg" className="h-8" alt="Runexo logo" />
                                        <h3 className="text-[28px] leading-[30px] font-inter font-medium text-white">
                                             Setup
                                        </h3>
                                   </div>
                                   <p className="text-base font-medium text-white/60 tracking-tighter mb-8">
                                        A100/H100, 1-click, starts at $0.99/hr
                                   </p>
                                   <div className="h-[1] w-full bg-white/10 mt-8"></div>

                                   <h4 className="text-base font-medium font-inter text-white my-6">
                                        The Runexo Solution
                                   </h4>
                                   <ul className="space-y-2">
                                        {[
                                             "1-Click environments with zero setup",
                                             "Persistent storage across sessions",
                                             "Scale instantly without extra cost or hardware",
                                        ].map((item, idx) => (
                                             <li key={idx} className="flex gap-3 items-center">
                                                  <svg
                                                       xmlns="http://www.w3.org/2000/svg"
                                                       viewBox="0 0 24 24"
                                                       fill="none"
                                                       stroke="var(--icon-color, rgb(255, 255, 255))"
                                                       strokeWidth="2"
                                                       strokeLinecap="round"
                                                       strokeLinejoin="round"
                                                       style={{ width: "24px", height: "24px" }}
                                                  >
                                                       <polyline points="20 6 9 17 4 12"></polyline>
                                                  </svg>
                                                  <p className="text-base text-white font-medium font-inter">
                                                       {item}
                                                  </p>
                                             </li>
                                        ))}
                                   </ul>
                              </div>
                         </div>
                    </div>

                    {/* Bottom CTA Section */}
                    <div className="mt-5 automatic-box">
                         <div className="w-full relative">
                              <div className="shadow-3xl md:flex-nowrap flex-wrap flex items-center justify-between md:p-0 p-6 lg:pl-10 pl-5 bg-gradient overflow-hidden relative z-10 rounded-2xl">
                                   <div className="md:order-1 order-2">
                                        <h4 className="md:text-[28px] text-xl max-w-[597px] font-medium mb-12 text-white leading-[28px]">
                                             Ready to Launch Your App in Seconds?
                                        </h4>

                                        {/* ✅ Reusable Button */}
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
                                   <div className="md:order-2 md:w-auto w-full order-1">
                                        <Mission locale="en" />
                                   </div>
                                   <div className="absolute mask2 top-0 left-0 -z-10 w-full h-full">
                                        <div className="bg-[url(/images/bg-1.png)] bg-center w-full h-full bg-size-[267.5px_auto] bg-repeat"></div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     );
};

export default WhyRunexoSection;
