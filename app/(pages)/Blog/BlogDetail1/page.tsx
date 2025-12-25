import Link from "next/link";
function page() {
     return (
          <div>
               <section className="w-full md:pt-[180px] pt-[132px] pb-[129px]">
                    <div className="w-full max-w-[1210px] px-5 mx-auto relative">
                         <div className="flex lg:gap-14 gap-4  mb-[153px] justify-center place-items-start  md:flex-nowrap flex-wrap ">
                              <div className="md:max-w-[275px] w-full md:mb-0 mb-10 md:sticky top-[180px] left-0">
                                   <Link href="/Blog" className="flex items-center py-2 opacity-60 transition-all ease-in-out duration-500 hover:opacity-100 text-sm font-normal leading-4 text-white gap-2.5"><img src="/icons/left-arrow.svg" alt="" />Blog</Link>
                                   <div className="mt-12">
                                        <h4 className="font-inter text-sm mb-4 text-white/60">Written by</h4>
                                        <div className="flex items-center mb-10 gap-2.5">
                                             <img src="/icons/runexo-logo.svg" alt="" />
                                             <div>
                                                  <h6 className="font-inter mb-1 leading-5 text-base text-white">Anna Rasumussen</h6>
                                                  <span className="text-sm font-normal leading-[18px] text-white/40 block">Marketing Director</span>
                                             </div>
                                        </div>
                                        <Link
                                             href="#"
                                             className="bg-linear-to-t to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
                                        >
                                             Start for Free
                                        </Link>
                                   </div>
                              </div>
                              <div className="md:flex-1 max-w-[740px]">
                                   <h4 className="font-inter text-sm mb-4 text-white/60">Collaboration</h4>
                                   <h2 className="md:text-[48px] text-[32px] mb-3 font-medium md:leading-[52px] leading-[36px] text-white">The Hidden Costs of Poor GPU
                                        Management in AI Projects</h2>
                                   <h6 className="font-inter mb-10 text-sm text-white/60">October 30, 2024</h6>
                                   <img src="/images/blog-detail-big.png" alt="" />
                                   <p className="font-inter mt-10 mb-20 text-base text-white/60 font-normal">
                                        Mismanaging GPU resources can lead to skyrocketing costs and stalled projects. This article explores
                                        common pitfalls and how teams can avoid them.
                                   </p>
                                   <p className="font-inter mb-5 text-base text-white/60 font-normal">
                                        AI projects live and die by GPU performance. Yet many teams underestimate how quickly costs can
                                        spiral when resources aren’t managed correctly.
                                   </p>
                                   <h6 className="font-inter text-base text-white/60 font-bold">Common pitfalls include:</h6>
                                   <ul className="ml-5">
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal"><strong>Idle GPU sessions:</strong> Leaving compute power running when not in use.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal"><strong>Over-provisioning: </strong> Choosing high-end GPUs for tasks that don’t need them.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal"><strong>Lack of monitoring: </strong> Not tracking usage in real time, leading to surprise billing.</p>
                                        </li>
                                   </ul>
                                   <h6 className="font-inter mt-5 text-base text-white/60 font-bold">How to avoid these issues:</h6>
                                   <ul className="ml-5">
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal"><strong>Right-size workloads.</strong>  Match GPU type to the task at hand.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal"><strong>Automate shutdowns. </strong>  Ensure sessions end when not in active use.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal"><strong>Track in real time. </strong>  Use dashboards and alerts to stay on top of usage.</p>
                                        </li>
                                   </ul>
                                   <p className="font-inter text-base text-white/60 font-normal">
                                        By approaching GPU usage with intention, companies can unlock high-performance AI without
                                        draining their budgets.
                                   </p>
                              </div>
                         </div>
                         <div className="grid md:grid-cols-3 gap-6">
                              <Link href="/Blog/BlogDetail2" className="pb-6">
                                   <img src="/images/blog-img2.png" alt="" />
                                   <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Automation</h4>
                                   <p className="text-base font-normal text-white leading-[22px]">5 Practical Use Cases of AI Transforming
                                        Businesses Today</p>
                              </Link>
                              <Link href="/Blog/BlogDetail3" className="pb-6">
                                   <img src="/images/blog-img3.png" alt="" />
                                   <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Collaboration</h4>
                                   <p className="text-base font-normal text-white leading-[22px]">Why Cloud Infrastructure is the Backbone of
                                        Modern AI</p>
                              </Link>
                              <Link href="/Blog/BlogDetail4" className="pb-6">
                                   <img src="/images/blog-img4.png" alt="" />
                                   <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Automation</h4>
                                   <p className="text-base font-normal text-white leading-[22px]">The Future of Artificial Intelligence: What to Expect
                                        in 2026</p>
                              </Link>
                         </div>
                    </div>
               </section>
          </div>
     )
}

export default page
