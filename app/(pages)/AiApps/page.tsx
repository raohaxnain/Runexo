'use client'
import { useState } from "react";
import Link from "next/link";
import RunexoFAQ from "../../components/ui/Faqs";
import AiAppCard from "../../components/ui/AiAppCard";
import PricingCard from "@/app/components/ui/PricingCard";
import HighlightedPricingCard from "@/app/components/ui/HighlightedPricingCard";
import Project from "@/app/components/ui/Project";

export default function Page() {
     const [Monthly, setMonthly] = useState("monthly");
     return (
          <main className="overflow-hidden">

               <section className="w-full lg:pt-[153px] pt-20 pb-14">
                    <div className="w-full max-w-[1240px] px-5 mx-auto">
                         <div className="text-center mb-14">
                              <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Supported AI Apps</div>
                              <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">AI Apps Ready to Launch</h2>
                              <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Runexo supports today’s most popular AI tools out of the <br /> box. Pick your app, start instantly, and focus on creating.</p>
                         </div>

                         <div className="w-full grid md:grid-cols-3 gap-4">

                              <AiAppCard
                                   href="#"
                                   title="AUTOMATIC1111 + ControlNet"
                                   description="Highly-featured Stable Diffusion with fine-grained image control"
                                   iconSrc="/images/ai-app-icon-1.avif"
                              />

                              <AiAppCard
                                   href="#"
                                   title="Fooocus"
                                   description="Simple, creative AI image-making"
                                   iconSrc="/images/ai-app-icon-2.avif"
                              />

                              <AiAppCard
                                   href="#"
                                   title="InvokeAI"
                                   description="Production-ready, stable image generation UI"
                                   iconSrc="/images/ai-app-icon-3.avif"
                              />


                              <AiAppCard
                                   href="#"
                                   title="ComfyUI"
                                   description="Powerful node-based workflow builder for AI"
                                   iconSrc="/images/ai-app-icon-4.avif"
                              />

                              <AiAppCard
                                   href="#"
                                   title="RVC WebUI"
                                   description="Voice cloning and speech synthesis"
                                   iconSrc="/images/ai-app-icon-5.avif"
                              />

                              <AiAppCard
                                   href="#"
                                   title="FaceFusion WebUI"
                                   description="AI face swapping and editing"
                                   iconSrc="/images/ai-app-icon-6.avif"
                              />

                              <div className=""></div>

                              <AiAppCard
                                   href="#"
                                   title="Wan Video AI"
                                   description="AI-powered video generation and editing platform."
                                   iconSrc="/images/ai-app-icon-7.avif"
                              />


                         </div>
                    </div>
               </section>
               <section className="w-full lg:pt-[153px] pt-20 pb-14">
                    <div className="w-full max-w-[1240px] px-5 mx-auto">
                         <div className="w-full grid md:grid-cols-2 gap-5">
                              <div className="mb-14">
                                   <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">FAQ</div>
                                   <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium max-w-[520px] md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Got questions? <br /> We've got answers.</h2>
                                   <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Find answers to common questions about Runexo and its capabilities.</p>
                              </div>
                              <RunexoFAQ />
                         </div>
                    </div>
               </section>
               <section className="w-full lg:pt-[153px] pt-20">
                    <div className="w-full max-w-[1240px] px-5 mx-auto">
                         <div className="text-center mb-14">
                              <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Pricing</div>
                              <h2 className="md:text-[48px] text-[32px]  my-3 text-white font-medium mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Plans That Scale With Your Work</h2>
                              <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">From free credits to enterprise scale, Runexo has flexible pricing built for every stage.</p>
                         </div>
                         <div className="w-full flex items-center justify-center">
                              <div className="inline-flex workflow-card-border p-[1] rounded-full">
                                   <div className="inline-flex gap-6 bg-black3 rounded-full relative p-3">

                                        <div className={`${Monthly === "annually" ? 'opacity-100' : 'opacity-0'} absolute z-0 top-0 transition rounded-full right-0 w-1/2 h-full bg-[radial-gradient(circle_at_right,rgba(59,130,246,0.2)_0%,transparent_70%)]`}></div>

                                        <button onClick={() => setMonthly("monthly")} className="flex cursor-pointer items-center justify-center gap-3 outline-0 relative z-10">
                                             <div className="w-6 h-6 rounded-full border border-white flex items-center justify-center">
                                                  {Monthly === "monthly" && <div className="w-2.5 h-2.5 rounded-full bg-blue2 border border-blue1"></div>}
                                             </div>
                                             <span className="text-white font-medium text-sm font-inter">Monthly</span>
                                        </button>

                                        <button onClick={() => setMonthly("annually")} className="flex cursor-pointer items-center justify-center gap-3 outline-0 relative z-10">
                                             <div className="w-6 h-6 rounded-full border border-white flex items-center justify-center">
                                                  {Monthly === "annually" && <div className="w-2.5 h-2.5 rounded-full bg-blue2 border border-blue1"></div>}
                                             </div>
                                             <span className="text-white font-medium text-sm font-inter">Annually</span>
                                             <span className={`${Monthly === "annually" ? 'text-blue3' : 'text-white/40'}  font-medium text-sm`}>Save 15%</span>
                                        </button>
                                   </div>
                              </div>
                         </div>

                         {Monthly === "monthly" ?
                              <div className="grid mb-4 lg:grid-cols-3 md:grid-cols-2 gap-4 mt-14 max-w-[1090px] mx-auto">
                                   <PricingCard
                                        plan="Free"
                                        price="$0"
                                        duration="Forever"
                                        description="Great for solo creators and startups"
                                        billText="Billed monthly."
                                        planInlude="Free Plan includes"
                                        buttonText="Get Started"
                                        features={[
                                             { text: "20GB cloud storage", subtext: "30-day retention" },
                                             { text: "Unlimited GPU sessions", subtext: "pay-per-use" },
                                             { text: "Upload & manage files" },
                                             { text: "Community support" },
                                        ]}
                                   />

                                   <HighlightedPricingCard
                                        plan="Plus"
                                        price="$29"
                                        duration="per month"
                                        description="Powerful tools for growing teams"
                                        buttonText="Get Started"
                                        billingText="Billed monthly."
                                        planInlude="All Free plan features, plus"
                                        features={[
                                             { text: "200GB Persistent storage" },
                                             { text: "Unlimited GPU sessions", subtext: "pay-per-use" },
                                             { text: "Priority session access" },
                                             { text: "Live support included" },
                                        ]}
                                   />

                                   <PricingCard
                                        plan="Pro"
                                        price="$99"
                                        duration="per month"
                                        description="Complete performance for scaling teams"
                                        billText="Billed monthly."
                                        planInlude="All Plus plan features, plus"
                                        buttonText="Get Started"
                                        features={[
                                             { text: "1TB non-volatile storage" },
                                             { text: "Unrestricted GPU sessions", subtext: "pay-per-use" },
                                             { text: "Priority session handling" },
                                             { text: "Advanced monitoring tools" },
                                             { text: "Dedicated live support 24/7" },
                                        ]}
                                   />



                              </div>
                              :
                              <div className="grid mb-4 lg:grid-cols-3 md:grid-cols-2 gap-4 mt-14 max-w-[1090px] mx-auto">
                                   <PricingCard
                                        plan="Free"
                                        price="$0"
                                        duration="Forever"
                                        description="Great for solo creators and startups"
                                        billText="Billed in one annual payment."
                                        planInlude="Free Plan includes"
                                        buttonText="Get Started"
                                        features={[
                                             { text: "20GB cloud storage", subtext: "30-day retention" },
                                             { text: "Unlimited GPU sessions", subtext: "pay-per-use" },
                                             { text: "Upload & manage files" },
                                             { text: "Community support" },
                                        ]}
                                   />

                                   <HighlightedPricingCard
                                        plan="Plus"
                                        price="$199"
                                        duration="per year"
                                        description="Powerful tools for growing teams"
                                        buttonText="Get Started"
                                        billingText="Billed in one annual payment."
                                        planInlude="All Free plan features, plus"
                                        features={[
                                             { text: "200GB Persistent storage" },
                                             { text: "Unlimited GPU sessions", subtext: "pay-per-use" },
                                             { text: "Priority session access" },
                                             { text: "Live support included" },
                                        ]}
                                   />

                                   <PricingCard
                                        plan="Pro"
                                        price="$999"
                                        duration="per year"
                                        description="Complete performance for scaling teams"
                                        billText="Billed in one annual payment."
                                        planInlude="All Plus plan features, plus"
                                        buttonText="Get Started"
                                        features={[
                                             { text: "1TB non-volatile storage" },
                                             { text: "Unrestricted GPU sessions", subtext: "pay-per-use" },
                                             { text: "Priority session handling" },
                                             { text: "Advanced monitoring tools" },
                                             { text: "Dedicated live support 24/7" },
                                        ]}
                                   />
                              </div>
                         }
                    </div>
               </section>
               <Project></Project>
          </main>
     )
}
