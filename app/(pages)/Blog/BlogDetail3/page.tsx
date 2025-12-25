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
                                   <h2 className="md:text-[48px] text-[32px] mb-3 font-medium md:leading-[52px] leading-[36px] text-white">Why Cloud Infrastructure is the Backbone of Modern AI
                                   </h2>
                                   <h6 className="font-inter mb-10 text-sm text-white/60">October 30, 2024</h6>
                                   <img src="/images/blog-img3.png" className="w-full border border-white/10 rounded-xl max-h-[416px] object-cover object-center" alt="" />
                                   <p className="font-inter mt-10 mb-20 text-base text-white/60 font-normal">
                                        AI workloads are growing, and cloud infrastructure is what makes them possible. This post explains why cloud is central to AI, from scalability to cost efficiency.
                                   </p>
                                   <p className="font-inter mb-5 text-base text-white/60 font-normal">
                                        Behind every successful AI application is a strong cloud foundation. Here’s why cloud infrastructure is essential for AI: </p>
                                   <ul className="ml-5">
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">Scalability on Demand – Training a large model or running thousands of simultaneous inferences requires massive computing power. Cloud lets teams spin up GPUs only when needed, avoiding the cost of owning hardware.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">Global Access – Developers, researchers, and teams across continents can collaborate seamlessly, with cloud making data and compute universally accessible.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">Cost Efficiency – Instead of investing millions into physical infrastructure, businesses can pay for only what they use. This “as-a-service” model keeps AI development accessible.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">Integration with AI Tools – Many AI frameworks are now optimized for cloud environments, making it easier to get from concept to production.
                                             </p>
                                        </li>
                                   </ul>
                                   <p className="font-inter mt-5 text-base text-white/60 font-normal">
                                        As AI adoption grows, the companies that succeed will be the ones that pair smart cloud strategies with innovative AI solutions.
                                   </p>
                              </div>
                         </div>
                         <div className="grid md:grid-cols-3 gap-6">
                              <Link href="/Blog/BlogDetail1" className="pb-6">
                                   <img src="/images/blog-detail-big.png" alt="" />
                                   <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Collaboration</h4>
                                   <p className="text-base font-normal text-white leading-[22px]">The Hidden Costs of Poor GPU Management in AI Projects</p>
                              </Link>
                              <Link href="/Blog/BlogDetail2" className="pb-6">
                                   <img src="/images/blog-img2.png" alt="" />
                                   <h4 className="font-inter text-sm mt-5 mb-3.5 text-white/40">Automation</h4>
                                   <p className="text-base font-normal text-white leading-[22px]">5 Practical Use Cases of AI Transforming Businesses Today</p>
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
