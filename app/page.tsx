'use client'
import Image from "next/image";
import Link from "next/link";
import GlowBackground from "./components/ui/glow";
import PlayHeroVideo from "./components/ui/PlayHeroVideo";
import RunexoFAQ from "./components/ui/Faqs";
import WorkflowCard from "./components/ui/WorkflowCard";
import { useState } from "react";
import PricingCard from "./components/ui/PricingCard";
import HighlightedPricingCard from "./components/ui/HighlightedPricingCard";
import AiAppCard from "./components/ui/AiAppCard";
import WorkOutBox from "./components/ui/work-out-box";
import Automation from "./components/ui/automation";
import Communication from "./components/ui/communication";
import Communication2 from "./components/ui/communication-2";
import Storage from "./components/ui/storage";
import TaskView from "./components/ui/tasks-view";
import IndustrySlider from "./components/IndustrySlider";
import Card from "./components/ui/Card";
import FeatureCard from "./components/ui/FeatureCard";
import TestimonialCard from "./components/ui/TestimonialCard";
import ParticleGlow from "./components/ParticleGlow";
import AnimatedContactBg from "./components/ui/AnimatedContactBg";
import Project from "./components/ui/Project";
export default function Home() {
  const [Monthly, setMonthly] = useState("monthly");
  const features = [
    {
      icon: "/icons/grapgh-icon.svg",
      title: "Enterprise GPUs",
      description:
        "Instant access to high-performance GPUs ready for any workload.",
    },
    {
      icon: "/icons/insight-icon.svg",
      title: "Built to Scale",
      description:
        "From indie projects to enterprise deployments, scale seamlessly.",
    },
    {
      icon: "/icons/grid-icon.svg",
      title: "Run More Apps",
      description:
        "Handle multiple AI applications at the same time with ease.",
      maxWidth: "max-w-[204px]",
    },
    {
      icon: "/icons/timer-icon.svg",
      title: "Always Available",
      description:
        "24/7 global uptime keeps your work moving without interruption.",
    },
    {
      icon: "/icons/storage-icon.svg",
      title: "Secure Storage",
      description:
        "AWS S3-backed storage ensures safe, persistent file management.",
    },
    {
      icon: "/icons/support-icon.svg",
      title: "Real-Time Support",
      description:
        "Get live help and expert guidance included with every paid plan.",
    },
  ];
  const testimonials = [
    {
      text: "Runexo made deploying AI apps effortless. What used to take hours of setup now takes minutes — it’s been a huge productivity boost.",
      author: "Sarah Li",
    },
    {
      text: "The pay-as-you-go GPUs are a game-changer. We scale up for big jobs and cut back when we don’t need the extra power, all without wasted spend.",
      author: "Daniel Brooks",
    },
    {
      text: "Our team relies on Runexo every day. The ability to switch between GPU types instantly has sped up experimentation like never before.",
      author: "Priya Nair",
    },
    {
      text: "Having cloud storage built in is such a win. Our datasets are always ready to go, no matter which GPU we’re running on.",
      author: "Robert Kim",
    },
    {
      text: "We scaled from a single project to multiple AI workloads with zero downtime. Runexo is the backbone of our operations now.",
      author: "Eric Rodriguez",
    },
    {
      text: "The simplicity blew me away. One click, and my environment was ready. For a startup like ours, that kind of speed is invaluable.",
      author: "Michael Tanaka",
    },
  ];

  return (
    <main className="overflow-hidden">
      <section className="w-full md:pt-[180px] pt-[132px]">
        <div className="w-full max-w-[1240px] px-5 mx-auto relative">
          <div className="w-full text-center flex flex-col md:gap-8 gap-4 relative z-10">
            <div className="w-full flex items-center opacity-0 justify-center gap-2 fade-in" style={{ animationDelay: "0.3s" }}>
              <p className="bg-blue2 rounded-full py-0.5  px-2 text-[10px] font-inter text-center uppercase font-bold text-white">NEW</p>
              <p className="text-sm bg-linear-to-r from-blue3 to-white bg-clip-text text-transparent">Runexo is now available!</p>
            </div>

            <h1 className="md:text-[64px] text-[36px] opacity-0 tracking-tighter leading-12 text-white text-center font-inter font-medium fade-up" style={{ animationDelay: "0.5s" }}>
              Power your AI.Wherever you are.
            </h1>

            <p className="text-center font-inter opacity-0 md:text-xl text-base text-white/60 max-w-[600px] mx-auto fade-up" style={{ animationDelay: "0.8s" }}>
              Launch AI apps in seconds with pay-as-you-go GPUs and secure cloud storage. No setup, no hardware required.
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
              <Image src="/images/hero-img.avif" width={1200} height={680} className="w-[1200px] lg:h-[680px] h-full" alt="" />
              <GlowBackground
                height={680}
                radius="16px"
                className="!absolute !w-full top-0 lg:!w-full  lg:!h-[680px] !h-full -z-10"
              />
            </div>
            <PlayHeroVideo />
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

      <section id="features" className="w-full lg:pt-[153px] pt-20 pb-14">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Features</div>
            <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium max-w-[440px] mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Better AI Workflows
              with Strong Features</h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Discover how Runexo helps you develop, train, and scale AI projects at unprecedented velocities.</p>
          </div>
          <div className="grid mb-4 lg:grid-cols-2 grid-cols-1 gap-4">
            <Card
              title="On-Demand GPU Power"
              description="Spin up world-class GPUs in seconds. Select your model, launch your AI app, and start building instantly with no waiting or setup."
            >
              <Automation locale="en" providedwindow="true" />
            </Card>

            <Card
              title="Zero Setup AI Environments"
              description="Runexo takes care of drivers, dependencies, and setups. The AI app works out of the box."
            >
              <Communication locale="en" />
            </Card>
          </div>

          {/* Second row */}
          <div className="grid lg:grid-cols-3 gap-4">
            <Card
              title="Smooth Co-Operation"
              description="Upload and share models, datasets, and configs with cloud storage. Your files follow you across each GPU session. Shared Storage"
              className="pb-0 flex flex-col justify-between"
            >
              <Storage locale="en" />
            </Card>

            <Card
              title="Transparent Pricing"
              description="Pay only for what you use. Track GPU utilization in real time with transparent, usage-based costs."
            >
              <Communication2 locale="en" />
            </Card>

            <Card
              title="Advanced Monitoring"
              description="Get real-time logs, GPU session tracking, and burn reports of credits for complete visibility."
              className="pb-0 pr-0"
            >
              <div className="max-w-[224px] max-h-[224px]">
                <TaskView locale="en" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section id="benefits" className="w-full lg:pt-[153px] pt-20 pb-14">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Benefits</div>
            <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Why Developers and Teams Choose Runexos</h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Unlock the full potential of your AI projects with a platform built for speed, scale, and simplicity.</p>
          </div>
          <div className="grid mb-4 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>


      <section className="w-full lg:pt-[153px] pt-20 md:pb-14">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Supported AI Apps</div>
            <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium max-w-[520px] mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">AI Apps That Work
              Out of the Box</h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Launch ComfyUI, Fooocus, RVC, and more with one click. No installs, no setup.</p>
            <div className="w-full flex items-center justify-center mt-6">
              <Link href={"#"} className="text-base transition hover:opacity-60 gap-2 font-inter font-semibold inline-flex items-center justify-center text-white">
                Learn More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--token-ca560a63-a71e-4898-a0f9-6ef1fc861efb, rgb(255, 255, 255))"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1={5} y1={12} x2={19} y2={12} />
                  <polyline points="12 5 19 12 12 19" />
                </svg>

              </Link>

            </div>
          </div>

          <div className="w-full flex items-center justify-center">
            <WorkOutBox locale="en" />
          </div>
        </div>
      </section>


      <section className="w-full lg:pt-[153px] pt-20">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Testimonials</div>
            <h2 className="md:text-[48px] text-[32px]  my-3 text-white font-medium max-w-[345px] mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Don't Just Take
              Our Word for It</h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">See how real users are building faster and smarter with Runexo.</p>
          </div>
          <div className="grid mb-4 md:grid-cols-3 gap-4">
            {testimonials.map((t, index) => (
              <TestimonialCard key={index} text={t.text} author={t.author} />
            ))}
          </div>
        </div>
      </section>


      <section id="pricing" className="w-full lg:pt-[153px] pt-20">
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


      <section className="w-full lg:pt-[153px] pb-14">
        <div className="w-full max-w-[1240px]  mx-auto">
          <div className="text-center mb-8">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">Built for Speed</div>
            <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Built to Power Your Imagination</h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Run workflows instantly at full GPU speed</p>
          </div>
          <div className="relative h-[500px] w-full bg-no-repeat bg-top bg-[url(/images/bg-runexo-style-1.png)] bg-blend-overlay">
            <div className="absolute inset-0 mix-blend-lighten"></div>
            <div className="absolute top-0 h-14 inset-0 bg-linear-to-b from-black1 to-transparent"></div>
            <div className="absolute bottom-0 h-14 w-full bg-linear-to-b to-black1 from-transparent"></div>
          </div>
          <div className="w-full relative -mt-[370px]">
            <div className="bg-linear-to-l to-black1 from-transparent w-[300px] h-full absolute top-0 z-10 left-0"></div>
            <div className="bg-linear-to-l from-black1 to-transparent w-[300px] h-full absolute top-0 z-10 right-0"></div>

            <div className="w-full overflow-hidden flex">
              <div className="animate-marquee-2 flex gap-4">
                <div className="min-w-fit flex gap-4">
                  <Image src={"/images/marquee-img-1.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-2.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-6.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-3.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-4.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-7.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-8.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-9.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-10.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-11.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                </div>
                <div className="min-w-fit flex gap-4">
                  <Image src={"/images/marquee-img-1.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-2.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-6.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-3.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-4.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-7.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-8.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-9.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-10.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-11.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                </div>
              </div>



            </div>

            <div className="w-full overflow-hidden flex mt-4">
              <div className="animate-marquee-right-2 flex gap-4">
                <div className="min-w-fit flex gap-4">
                  <Image src={"/images/marquee-img-12.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-13.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-14.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-15.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-16.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-17.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-18.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-19.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-20.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-21.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-22.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                </div>
                <div className="min-w-fit flex gap-4">
                  <Image src={"/images/marquee-img-12.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-13.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-14.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-15.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-16.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-17.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-18.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-19.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-20.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-21.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                  <Image src={"/images/marquee-img-22.avif"} width={250} height={250} className="min-w-[250px] h-[250px] object-cover bg-cover rounded-2xl" alt="" />
                </div>
              </div>



            </div>

            <div className="w-full flex items-center justify-center absolute bottom-4">
              <div className="inline-flex text-blue1 font-medium text-xs font-inter uppercase text-center px-4 py-3 bg-gray8 rounded-2xl border border-gray9">POWERED BY RUNEXO</div>

            </div>
          </div>


        </div>
      </section>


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
      <Project></Project>
    </main>
  );
}
