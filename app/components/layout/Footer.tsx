import Link from 'next/link'
import React from 'react'

export const Footer = () => {
  return (
    <footer className='pt-12 pb-[30px]'>
      <div className='max-w-[1240px] px-5 mx-auto'>
        <div className='flex md:gap-5 gap-20 md:flex-nowrap flex-wrap pb-8'>
          <div className='md:w-5/12 w-full'>
            <div className='flex md:flex-col h-full justify-between'>
              <img alt="logo" loading="lazy" className='h-6 w-[104px]' src="/images/logo.svg"></img>
              <ul className='flex gap-3'>
                <li>
                  <Link href="/"><img src="/icons/twiter-icon.svg" alt="" /></Link>
                </li>
                <li>
                  <Link href="/"><img src="/icons/instagram-icon.svg" alt="" /></Link>
                </li>
              </ul>
            </div>
          </div>
          <div className='md:w-7/12 w-full'>
            <div className='md:flex grid grid-cols-2 justify-between md:gap-5 gap-y-12 gap-x-5'>
              <div>
                <h5 className='text-base font-normal leading-[22px] text-white mb-[26px]'>AI Apps</h5>
                <ul className='space-y-[18px]'>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Automatic1111</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Fooocus</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>InvokeAI</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>ComfyUI</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>RVC WebUI</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>FaceFusion</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Wan Video AI</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className='text-base font-normal leading-[22px] text-white mb-[26px]'>Product</h5>
                <ul className='space-y-[18px]'>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Features</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Benefits</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Pricing</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className='text-base font-normal leading-[22px] text-white mb-[26px]'>Company</h5>
                <ul className='space-y-[18px]'>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>About</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Blog</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className='text-base font-normal leading-[22px] text-white mb-[26px]'>Resources</h5>
                <ul className='space-y-[18px]'>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Contact</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Privacy Policy</Link>
                  </li>
                  <li>
                    <Link href="" className='text-sm font-normal leading-5 text-white/[60%]'>Terms & conditions</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className='border-t md:flex-nowrap flex-wrap md:gap-0 gap-5 border-white/8 pt-8 flex items-center md:justify-between justify-center'>
          <p className='text-sm font-normal leading-3.5 text-white/[40%]'>© 2025 Runexo All rights reserved.</p>
          <div className='flex items-center gap-4'>
            <p className='text-sm font-normal leading-3.5 text-white/[60%]'>Secure payments with</p>
            <img src="/images/payments-icon.png" alt="" />

          </div>
        </div>
      </div>
    </footer>
  )
}
