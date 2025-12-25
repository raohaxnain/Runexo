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
                                   <h4 className="font-inter text-sm mb-4 text-white/60">Automation</h4>
                                   <h2 className="md:text-[48px] text-[32px] mb-3 font-medium md:leading-[52px] leading-[36px] text-white">The Future of Artificial Intelligence: What to Expect in 2026</h2>
                                   <h6 className="font-inter mb-10 text-sm text-white/60">October 30, 2024</h6>
                                   <img src="/images/blog-img4.png" className="w-full border border-white/10 rounded-xl max-h-[416px] object-cover object-center" alt="" />
                                   <p className="font-inter mt-10 mb-20 text-base text-white/60 font-normal">
                                        AI adoption is accelerating across industries. This article explores key trends that will shape the AI landscape in the coming year, from generative AI in business workflows to the rise of open-source models.   </p>
                                   <p className="font-inter mb-5 text-base text-white/60 font-normal">
                                        Artificial Intelligence is no longer a niche technology — it’s becoming the backbone of how companies innovate. As we head into 2026, here are the top trends to watch:

                                   </p>
                                   <ul className="list-disc ml-5">
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">Generative AI at Work – Beyond chatbots and image generators, generative AI is now powering marketing campaigns, legal document reviews, and even creative design. Businesses that adopt early are finding efficiency gains across departments.</p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">Open-Source Models Rising – Tools like Stable Diffusion and LLaMA are proving that open-source AI can compete with commercial systems. Expect more developers to choose open and customizable frameworks.
                                             </p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">AI in the Enterprise – Companies are moving from pilot programs to large-scale deployments. This means AI will increasingly be treated as core infrastructure, like cloud or data systems.
                                             </p>
                                        </li>
                                        <li className="list-disc text-base text-white/60">
                                             <p className="font-inter  text-base text-white/60 font-normal">AI + Regulation – With adoption comes scrutiny. Governments worldwide are working on AI safety, transparency, and data privacy regulations, which will shape how companies build and deploy models.
                                             </p>
                                        </li>
                                   </ul>
                                   <p className="font-inter mt-5 text-base text-white/60 font-normal">
                                        The bottom line: AI in 2026 will be less about experiments and more about practical business impact.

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
