'use client'
import Link from "next/link";

export default function ContactPage() {

  return (
    <main className="">
      <section className="w-full md:pt-[180px] pt-[132px] pb-[141px]">
        <div className="w-full max-w-[1240px] px-5 mx-auto relative">
          <div className="w-full text-center mb-24 flex flex-col md:gap-8 gap-4 relative z-10">
            <div className="text-sm  font-normal w-fit mx-auto leading-[18px] font-inter rounded-full text-gradient py-2 px-3 inline-block border border-white/[10%] bg-blue4/[3%]">
              <span className="text-gradient2">Contact</span>
            </div>
            <h1 className="md:text-[64px] text-[36px] md:px-0 px-4 tracking-tighter leading-12 text-white text-center font-inter font-medium">
              Contact the Runexo Team
            </h1>

            <p className="text-center font-inter md:text-xl text-base text-white/60 mx-auto max-w-[880px]">
              Have a question about plans, need help with your account, or want to see a demo?
              Our team is here to support you. Reach out and we’ll get back to you quickly.  </p>
          </div>
          <div className="max-w-[1056px] grid md:grid-cols-2 gap-14 mx-auto">
            <div className="md:sticky top-0 left-0">
              <div className="bg-black3 mb-4 rounded-2xl shadow-3xl p-8">
                <div className="flex mb-2.5 items-center gap-3">
                  <img src="/icons/msg-icon.svg" alt="" />
                  <h6 className="text-xl font-normal leading-7 text-white">Contact Sales</h6>
                </div>
                <p className="text-base font-normal leading-5 text-white/60">Connect with us for custom solutions or product insights.</p>
                <ul className="mt-8 space-y-2.5">
                  <li className="flex items-center text-base font-normal leading-5 text-white gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ width: "20px", height: "20px" }}
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>Request a demo
                  </li>
                  <li className="flex items-center text-base font-normal leading-5 text-white gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ width: "20px", height: "20px" }}
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>Sign up and get started
                  </li>
                  <li className="flex items-center text-base font-normal leading-5 text-white gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ width: "20px", height: "20px" }}
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>Onboarding assistance
                  </li>
                </ul>
              </div>
              <div className="bg-black3 rounded-2xl shadow-3xl p-8">
                <div className="flex mb-2.5 items-center gap-3">
                  <img src="/icons/msg-icon.svg" alt="" />
                  <h6 className="text-xl font-normal leading-7 text-white">Support</h6>
                </div>
                <p className="text-base mb-8 font-normal leading-5 text-white/60">Need help with technical issues or products?</p>
                <Link href={"#"} className='login-btn-shadow transition hover:text-white border border-white/40 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-medium text-white/60 bg-black2 py-3 px-[18px]'>info@runexo.ai</Link>
              </div>
            </div>
            <div>
              <div className="bg-gradient relative z-10 rounded-2xl shadow-3xl md:p-8 px-5 py-8">
                <div className="w-10 h-10 mb-8 flex items-center justify-center mx-auto rounded-[10px] icon-bg">
                  <img src="/icons/msg-icon.svg" alt="" />
                </div>
                <h4 className="text-[28px] text-center font-medium leading-[30px] text-white">Tell us how we can help</h4>
                <form action="" className="mt-9">
                  <div className="mb-5">
                    <label htmlFor="" className="text-sm block font-medium text-white/60 mb-2.5">Full Name</label>
                    <input type="text" className="text-base font-normal text-white placeholder:text-white/40 rounded-[10px] p-4 border border-white/8 bg-gray1/40 w-full h-[52px]" placeholder="John Smith" />
                  </div>
                  <div className="mb-5">
                    <label htmlFor="" className="text-sm block font-medium text-white/60 mb-2.5">Email Address</label>
                    <input type="email" className="text-base font-normal text-white placeholder:text-white/40 rounded-[10px] p-4 border border-white/8 bg-gray1/40 w-full h-[52px]" placeholder="Johnsmith@gmail.com" />
                  </div>
                  <div className="mb-5">
                    <label htmlFor="" className="text-sm block font-medium text-white/60 mb-2.5">Company</label>
                    <input type="text" className="text-base font-normal text-white placeholder:text-white/40 rounded-[10px] p-4 border border-white/8 bg-gray1/40 w-full h-[52px]" placeholder="Runexo" />
                  </div>
                  <div className="mb-5">
                    <label htmlFor="" className="text-sm block font-medium text-white/60 mb-2.5">How can we help?</label>
                    <textarea className="text-base font-normal text-white block placeholder:text-white/40 rounded-[10px] px-4 py-2.5 border border-white/8 bg-gray1/40 w-full h-[100px]" placeholder="Tell us more about your needs..." />
                  </div>
                  <Link
                    href="#"
                    className="bg-linear-to-t to-blue1 border w-full border-blue3 from-blue2 inner-shadow-xxl transition duration-500 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]"
                  >
                    Submit
                  </Link>
                  <p className="text-center mt-2.5 text-xs font-medium text-white/40">You can also email us at <Link href="/" className="text-white/60">info@runexo.ai.</Link> </p>
                </form>
                <div className="absolute mask top-0 left-0 -z-10 w-full h-full">
                  <div className="bg-[url(/images/card-bg2.png)] bg-center w-full h-full bg-size-[267.5px_auto] bg-repeat"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="divider h-px w-full block"></div>



    </main>
  )
}
