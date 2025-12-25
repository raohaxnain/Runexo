import Link from "next/link";
import AnimatedContactBg from './AnimatedContactBg'

function Project() {
     return (
          <section className="w-full relative lg:pt-[153px] pt-20  pb-14">
               <div className="w-full relative z-10 max-w-[1240px] px-5 mx-auto">
                    <div className="text-center md:max-w-[500px] max-w-[300px] mx-auto mb-14">
                         <h2 className="md:text-[64px] text-[36px] mb-5 text-gradient font-medium mx-auto md:leading-[70px] tracking-[-1.92px]">Ready to Power Your AI Project?</h2>
                         <p className="text-base font-normal leading-5 text-white/60 tracking-[-0.32px]">Spin up GPUs, launch apps, and scale in seconds with Runexo. No setup, no hardware, just seamless AI workflows.</p>
                         <div className="w-full flex md:mt-10 mt-5 items-center justify-center">
                              <Link className="bg-linear-to-t to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]" href="#">
                                   Start for Free</Link>
                         </div>
                    </div>

               </div>
               <AnimatedContactBg></AnimatedContactBg>
          </section>
     )
}

export default Project
