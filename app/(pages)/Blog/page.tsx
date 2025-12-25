
import Link from "next/link";


export default function Blog() {
  return (
    <main className="">
      <section className="w-full md:pt-[180px] pt-[132px]">
        <div className="w-full max-w-[1240px] px-5 mx-auto relative">
          <div className="w-full text-center mb-24 flex flex-col md:gap-8 gap-4 relative z-10">
            <div className="text-sm font-normal w-fit mx-auto leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
              <span className="text-gradient2">Blog</span>
            </div>
            <h1 className="md:text-[64px] text-[36px] tracking-tighter leading-12 text-white text-center font-inter font-medium">
              Insights & Updates
            </h1>
            <p className="text-center font-inter md:text-xl text-base text-white/60 mx-auto max-w-[880px]">
              Discover industry trends, tips, and <br /> success stories to inspire your journey.
            </p>
          </div>
          <Link href="Blog/BlogDetail1" className="flex lg:flex-nowrap flex-wrap gap-5">
            <div className="lg:w-7/12 w-full">
              <img src="/images/blog-img1.png" alt="" />
            </div>
            <div className="lg:w-5/12 w-full">
              <div className="lg:ml-9">
                <h4 className="font-inter text-sm mb-6 text-white/40">Collaboration</h4>
                <h2 className="md:text-[28px] text-[24px] mb-[18px] font-medium leading-[30px] text-white tracking-[-1.12px]">The Hidden Costs of Poor GPU
                  Management in AI Projects</h2>
                <p className="text-base font-normal leading-5 text-white/60">Mismanaging GPU resources can lead to skyrocketing costs and
                  stalled projects. This article explores common pitfalls and how
                  teams can avoid them.</p>
              </div>
            </div>
          </Link>
        </div>
      </section>
      <section className="mt-[153px] pb-[129px]">
        <div className="w-full max-w-[1240px] px-5 mx-auto relative">
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="Blog/BlogDetail2" className="pb-6">
              <img src="/images/blog-img2.png" alt="" />
              <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Automation</h4>
              <p className="text-base font-normal text-white leading-[22px]">5 Practical Use Cases of AI Transforming
                Businesses Today</p>
            </Link>
            <Link href="Blog/BlogDetail3" className="pb-6">
              <img src="/images/blog-img3.png" alt="" />
              <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Collaboration</h4>
              <p className="text-base font-normal text-white leading-[22px]">Why Cloud Infrastructure is the Backbone of
                Modern AI</p>
            </Link>
            <Link href="Blog/BlogDetail4" className="pb-6">
              <img src="/images/blog-img4.png" alt="" />
              <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Automation</h4>
              <p className="text-base font-normal text-white leading-[22px]">The Future of Artificial Intelligence: What to Expect
                in 2026</p>
            </Link>
          </div>
        </div>
      </section>
      <div className="divider h-px w-full block"></div>
    </main>
  )
}
