import Link from "next/link";

interface SpecialOfferSectionProps {
  buttonText: string;
  buttonLink?: string;
}

const SpecialOfferSection = ({
  buttonText,
  buttonLink = "#",
}: SpecialOfferSectionProps) => {
  return (
    <section className="w-full lg:pt-[153px] pt-20 pb-14">
      <div className="w-full max-w-[1240px] px-5 mx-auto">
        <div className="w-full grid md:grid-cols-2 gap-5">
          {/* Left content */}
          <div>
            <div className="text-sm font-normal leading-[18px] font-inter rounded-full py-2 px-3 inline-block border border-white/10 bg-black3">
              <span className="text-gradient2">Special Offer</span>
            </div>
            <h2 className="md:text-[48px] text-[32px] my-4 text-white font-medium max-w-[520px] md:leading-[52px] leading-[38px] md:tracking-[-1.92px]">
              Claim Up to 70% Off Storage Add-Ons
            </h2>
            <p className="text-base font-normal max-w-[400px] leading-5 text-white/60 tracking-[-0.32px]">
              Store all your models, checkpoints, and projects securely in the cloud — at a fraction of normal cost.
            </p>
            <div className="mt-14">
              <Link
                href={buttonLink}
                className="bg-linear-to-t to-blue1 border border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
              >
                {buttonText}
              </Link>
              <p className="text-sm mt-3 font-medium leading-[22.4px] text-white/60">
                No setup. No downtime. Just compute power.
              </p>
            </div>
          </div>

          {/* Right content */}
          <div>
            <div className="w-full p-[1] bg-[url(/images/pricing-bg.png)] shadow-4xl bg-cover bg-no-repeat rounded-[20px] transition-all duration-300">
              <div className="w-full rounded-4xl p-8">
                <div className="flex items-center mb-5 justify-between">
                  <h5 className="text-lg font-inter font-medium text-white/60">
                    Runexo Storage
                  </h5>
                  <div className="text-sm font-normal leading-[18px] font-inter rounded-full py-2 px-3 inline-block border border-white/[10%] bg-black3">
                    <span className="text-gradient2">70% Saving</span>
                  </div>
                </div>
                <h2 className="text-[48px] leading-[52px] mb-5 font-inter text-white font-medium tracking-[-2.4px]">
                  $99 <span className="text-sm font-medium tracking-[-0.5px]">per year</span>
                </h2>
                <p className="text-base font-medium text-white/60 tracking-tighter">
                  Persistent AI-Optimized storage
                </p>
              </div>
            </div>
            <div className="text-center my-2 relative">
              <div className="bg-white/10 h-px block absolute right-0 top-2 w-[46%]"></div>
              <h6 className="text-sm font-normal leading-[18px] text-white/60">VS</h6>
              <div className="bg-white/10 h-px block absolute left-0 top-2 w-[46%]"></div>
            </div>
            <div className="w-full p-[1] shadow-3xl bg-cover bg-no-repeat rounded-[20px] transition-all duration-300">
              <div className="w-full rounded-4xl p-8">
                <div className="mb-5">
                  <h5 className="text-lg font-inter font-medium text-white/60">
                    AWS S3
                  </h5>
                </div>
                <h2 className="text-[48px] leading-[52px] mb-5 font-inter text-white font-medium tracking-[-2.4px]">
                  $200 <span className="text-sm font-medium tracking-[-0.5px]">per year</span>
                </h2>
                <p className="text-base font-medium text-white/60 tracking-tighter">
                  Standard enterprise storage
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOfferSection;
