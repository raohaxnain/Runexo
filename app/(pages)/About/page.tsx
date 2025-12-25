'use client'
import Link from "next/link";
import { useState } from "react";
import FeatureCard from "../../components/ui/FeatureCard";
import Mission from "../../components/ui/mission";
import Project from "@/app/components/ui/Project";


export default function AboutPage() {
  const [Monthly, setMonthly] = useState("monthly");
  const features = [
    {
      icon: "/icons/globe-icon.svg",
      title: "Global Reach",
      description:
        "Instantly launch AI workloads on high-performance GPUs anywhere in the world.",
    },
    {
      icon: "/icons/grapgh-icon2.svg",
      title: "Scalable Power",
      description:
        "Easily grow from small projects to large enterprise deployments.",
    },
    {
      icon: "/icons/grapgh-icon3.svg",
      title: "Simple Experience",
      description:
        "Start in one click, track in real time, and pay only for what you use.",
      maxWidth: "max-w-[204px]",
    },
    {
      icon: "/icons/shield-icon.svg",
      title: "Trusted Foundation",
      description:
        "Built in Ontario, Canada with transparency and long-term reliability.",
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
            <div className="text-sm font-normal w-fit mx-auto leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
              <span className="text-gradient2">About</span>
            </div>
            <h1 className="md:text-[64px] text-[36px] tracking-tighter leading-12 text-white text-center font-inter font-medium">
              Power your AI. Wherever you are.
            </h1>

            <p className="text-center font-inter md:text-xl text-base text-white/60 mx-auto max-w-[880px]">
              At Runexo Inc., we believe that access to world-class computing should not be a privilege of a few. Runexo Inc. was founded in 2025 and happily registered in Ontario, Canada.
            </p>
            <div className="grid md:grid-cols-2 mt-[56px] gap-10 items-start">
              <div className="text-start">
                <h2 className="md:text-[48px] text-[32px] mb-8 text-white font-medium  md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Scale your AI workloads in minutes, not months.
                </h2>
                <Link
                  href="#"
                  className="bg-linear-to-t to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
                >
                  Start for Free
                </Link>
              </div>
              <p className="text-base -ml-3 font-normal text-start leading-5 text-white/60 tracking-[-0.32px]">Runexo makes world-class AI computing faster, smarter, and more affordable—built for developers, researchers, and enterprises everywhere.
                <br />   <br />
                Spin up on-demand GPU power for anything from massive model training to stunning visuals in Stable Diffusion, ComfyUI, or ControlNet.
                <br />   <br />
                Whether you’re an indie dev, a scaling startup, or a global research team, Runexo delivers high-performance computing at your fingertips in just a few clicks.
              </p>

            </div>
          </div>
        </div>
      </section>
      <section className="mt-[153px]">
        <div className="w-full max-w-[1240px] px-5 mx-auto relative">
          <div className="shadow-3xl md:flex-nowrap flex-wrap flex items-center justify-between md:p-0 p-6 lg:pl-[72px] pl-5 bg-gradient relative z-10 rounded-2xl">
            <div className="md:order-1 order-2">
              <span className="text-base font-medium leading-[22.4px] text-white/[60%]">Our Mission</span>
              <h4 className="md:text-2xl text-xl max-w-[597px] font-medium mt-8  text-white leading-[28px]">
                Our mission is simple: to remove barriers between people
                and the computing that they need. No hidden fees, no
                elaborate deployments—just easy access to high-quality
                storage, GPUs, and one-click AI instances.
              </h4>
            </div>
            <div className="md:order-2 md:w-auto w-full order-1">
              <Mission locale="en" />
            </div>
            <div className="absolute mask top-0 left-0 -z-10 w-full h-full">
              <div className="bg-[url(/images/card-bg2.png)] bg-center w-full h-full bg-size-[267.5px_auto] bg-repeat"></div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full lg:pt-[153px] pt-20 pb-14">
        <div className="w-full max-w-[1240px] px-5 mx-auto">
          <div className="text-center max-w-[640px] mx-auto mb-14">
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
              <span className="text-gradient2">Why Runexo</span>
            </div>
            <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium mx-auto md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Innovate Forward
            </h2>
            <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">AI is moving at a mile a minute, and we’re here to keep you up to date. Runexo combines robust infrastructure with a human-centered approach—enabling creators, teams, and businesses with what it takes to build without limitations</p>
          </div>
          <div className="grid mb-4 lg:grid-cols-4 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>
      <Project></Project>


    </main>
  )
}
