
import SocialProof from "../../components/ui/social-proof-animation";
function Testimonials() {
     return (
          <section className="mt-[153px] ">
               <div className="w-full max-w-[1240px] px-5 mx-auto">
                    <div className="text-center mb-14">
                         <div className="text-sm font-normal leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
                              <span className="text-gradient2">Testimonials</span>
                         </div>
                         <h2 className="md:text-[48px] text-[32px]  my-4 text-white font-medium md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">Trusted by <br /> Creators Like You
                         </h2>
                    </div>
                    <div className="automatic-box">
                         <div className="w-full  relative">
                              <div className="shadow-3xl md:flex-nowrap flex-wrap flex items-center justify-between md:p-0 p-6 lg:pl-[72px] pl-5 bg-gradient overflow-hidden relative z-10 rounded-2xl">
                                   <div className="md:order-1 order-2 flex-1">
                                        <h4 className="md:text-2xl text-xl tracking-[-1.2px] max-w-[600px] font-medium mb-12 text-white leading-7">
                                             "Runexo saved us hours of setup and thousands in hardware costs. Spinning up GPUs is instant, the sessions stay stable, and our models run exactly how we expect."
                                        </h4>
                                        <div>
                                             <h6 className="text-base font-medium leading-[22px] text-white/60 mb-2">Lead AI Engineer</h6>
                                             <span className="block text-xs font-normal leading-4 text-white/40">Independent Studio</span>
                                        </div>
                                   </div>
                                   <div className="md:order-2 order-1">
                                        <img src="/images/testimonails-img.png" alt="" />
                                   </div>
                                   <div className="absolute mask2 top-0 left-0 -z-10 w-full h-full">
                                        <div className="bg-[url(/images/bg-1.png)] bg-center w-full h-full bg-size-[267.5px_auto] bg-repeat"></div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
               <div className="flex items-center mt-14 justify-center">
                    <SocialProof locale="en"></SocialProof>
               </div>
          </section>
     )
}

export default Testimonials
