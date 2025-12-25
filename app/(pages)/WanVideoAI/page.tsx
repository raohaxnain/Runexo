'use client'
import Image from "next/image";
import Link from "next/link";
import GlowBackground from "../../components/ui/glow";
import RunexoFAQ from "../../components/ui/Faqs";
import WorkflowCard from "../../components/ui/WorkflowCard";
import AiAppCard from "../../components/ui/AiAppCard";
import IndustrySlider from "../../components/IndustrySlider";
import Testimonials from "@/app/components/ui/Testimonials";
import SpecialOfferSection from "@/app/components/ui/SpecialOfferSection";
import HowItWorksSection from "@/app/components/ui/HowItWorksSection";
import WhyRunexoSection from "@/app/components/ui/WhyRunexoSection";
import LimitedOfferSection from "@/app/components/ui/LimitedOfferSection";
import Imagination from "@/app/components/ui/Imagination";
import Project from "@/app/components/ui/Project";

export default function Page() {

  return (
    <main className="overflow-hidden">
      <section className="w-full md:pt-[180px] pt-[132px]">
        <div className="w-full max-w-[1240px] px-5 mx-auto relative">
          <div className="w-full text-center flex flex-col md:gap-8 gap-4 relative z-10">
            <div className="w-full flex items-center opacity-0 justify-center gap-2 fade-in" style={{ animationDelay: "0.3s" }}>
              <p className="bg-blue2 rounded-full py-0.5  px-2 text-[10px] font-inter text-center uppercase font-bold text-white">70% SAVINGS</p>
              <p className="text-sm bg-linear-to-r from-blue3 to-white bg-clip-text text-transparent">Save up to 70% on cloud storage for new users.</p>
            </div>

            <h1 className="md:text-[64px] text-[36px] max-w-[900px] mx-auto opacity-0 tracking-tighter md:leading-16 leading-12 text-white text-center font-inter font-medium fade-up" style={{ animationDelay: "0.5s" }}>
              Run Wan Video AI on Enterprise GPUs. One Click. No Setup.
            </h1>

            <p className="text-center font-inter opacity-0 md:text-xl text-base text-white/60 max-w-[640px] mx-auto fade-up" style={{ animationDelay: "0.8s" }}>
              A100 / H100 GPUs in your browser. Pay as you go. Cancel anytime.
            </p>
            <div className="w-full flex items-center opacity-0 justify-center fade-up" style={{ animationDelay: "1s" }}>
              <Link
                href="#"
                className="bg-linear-to-t to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
              >
                Start for Free
              </Link>
            </div>
          </div>
          <div className="w-full absolute top-[200px] h-[100px] bg-linear-to-t to-black1 from-transparent"></div>
          <div className="w-full relative opacity-0 mt-[100px] fade-in" style={{ animationDelay: "1.3s" }}>
            <div className="w-full absolute bottom-0 h-3/4 bg-linear-to-t from-black1 to-transparent"></div>
            <div className="w-full bg-black1 flex items-center justify-center max-w-[1200px] mx-auto overflow-hidden rounded-2xl ">
              <Image src="/images/wan-ai.png" width={1200} height={680} className="w-[1200px] lg:h-[680px] h-full" alt="" />
              <GlowBackground
                height={680}
                radius="16px"
                className="!absolute !w-full top-0 lg:!w-full  lg:!h-[680px] !h-full -z-10"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="w-full lg:pt-24 pt-16">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="w-full text-center  flex flex-col gap-8">
            <h4 className="text-center font-inter text-sm text-white/40">Powered by industry leaders</h4>
            <div className="w-full max-w-[800px] mx-auto overflow-hidden relative">
              <div className="bg-linear-to-r from-black1 to-transparent absolute left-0 w-32 h-full z-10"></div>
              <div className="bg-linear-to-l from-black1 to-transparent absolute right-0 w-32 h-full z-10"></div>
              <IndustrySlider></IndustrySlider>
            </div>

          </div>
        </div>
      </section>
      <WhyRunexoSection buttonText="Launch Wan Video AI Instantly" buttonLink="/launch" />;
      <HowItWorksSection buttonText="Launch Wan Video AI Instantly" buttonLink="/launch" />;
      <SpecialOfferSection buttonText="Launch Wan Video AI Instantly" buttonLink="/" />;
      <Testimonials></Testimonials>
      <LimitedOfferSection
        buttonText="Launch Wan Video AI Instantly"
        buttonLink="/launch"
      />
      <section className="w-full lg:pt-[153px] pt-20 pb-14">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">GPU Selection</div>
            <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium max-w-[520px] mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Choose the Power That Fits Your Workflow</h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Instantly deploy your preferred GPU configuration with transparent hourly pricing.</p>
          </div>
          <div className="w-full grid md:grid-cols-3 gap-4">
            <WorkflowCard
              title="A6000"
              price="$0.99/hr"
              specs={{
                vram: "24 GB VRAM",
                max: "1 max",
                memory: "41 GB RAM 8 vCPU",
                performance: "High",
              }}
            />

            <WorkflowCard
              title="H100"
              price="$3.49/hr"
              specs={{
                vram: "80 GB VRAM",
                max: "1 max",
                memory: "125 GB RAM 16 vCPU",
                performance: "High",
              }}
            />

            <WorkflowCard
              title="A5000"
              price="$0.99/hr"
              specs={{
                vram: "24 GB VRAM",
                max: "1 max",
                memory: "48 GB RAM 8 vCPU",
                performance: "High",
              }}
            />

            <WorkflowCard
              title="A40"
              price="$1.19/hr"
              specs={{
                vram: "24 GB VRAM",
                max: "1 max",
                memory: "41 GB RAM 8 vCPU",
                performance: "High",
              }}
            />

            <WorkflowCard
              title="A800"
              price="$1.99/hr"
              specs={{
                vram: "32 GB VRAM",
                max: "1 max",
                memory: "64 GB RAM 12 vCPU",
                performance: "High",
              }}
            />

            <WorkflowCard
              title="L40s"
              price="$1.99/hr"
              specs={{
                vram: "48 GB VRAM",
                max: "1 max",
                memory: "62 GB RAM 16 vCPU",
                performance: "High",
              }}
            />


          </div>
        </div>
      </section>
      <Imagination></Imagination>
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
      <Project></Project>
    </main>
  )
}
