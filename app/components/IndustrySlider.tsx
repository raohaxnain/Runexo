import Image from "next/image";

function IndustrySlider() {
     return (
          <div className="flex animate-marquee-right w-fit">
               {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-[800px] flex items-center gap-[100px] h-10">
                         <div className="opacity-50">
                              <Image src="/images/marquee-1.avif" width={100} height={34} alt="" className="max-h-8 object-contain" />
                         </div>
                         <div className="opacity-50">
                              <Image src="/images/marquee-2.avif" width={100} height={34} alt="" className="max-h-8 object-contain" />
                         </div>
                         <div className="opacity-50">
                              <Image src="/images/marquee-3.avif" width={100} height={34} alt="" className="max-h-8 object-contain" />
                         </div>
                         <div className="opacity-50">
                              <Image src="/images/marquee-4.avif" width={100} height={34} alt="" className="max-h-8 object-contain" />
                         </div>
                    </div>
               ))}
          </div>
     )
}

export default IndustrySlider
