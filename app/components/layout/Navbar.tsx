'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from "react";
import NavDropdown from '../ui/NavDropdown'
import Timer from '../ui/Timer';

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='w-full bg-gray2 fixed top-0 left-0 z-50 backdrop-blur-xl'>
      <Timer></Timer>
      <div className=' p-5'>
        <nav className='max-w-[1290px] mx-auto'>
          <div
            className={`w-full transition-all lg:overflow-visible duration-500 ease-in-out flex-wrap flex items-center lg:max-h-screen overflow-hidden justify-between 
          ${menuOpen ? "!max-h-[100vh]" : "max-h-[30px]"}`}
          >
            <Link href="/">
              <Image src={"/images/logo.svg"} width={133} height={31} alt='logo' />
            </Link>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="relative z-50 flex flex-col justify-between w-[18px] h-[14px] lg:hidden"
            >
              <span
                className={`block h-0.5 w-full bg-white transform transition-all duration-300 ease-in-out ${menuOpen ? "rotate-45 translate-y-[6px]" : ""}`}
              ></span>
              <span
                className={`block h-0.5 w-full bg-white transform transition-all duration-300 ease-in-out ${menuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`}
              ></span>
            </button>

            {/* Main Menu */}
            <ul
              className={`lg:space-x-6 lg:w-auto w-full md:mt-0 mt-4 lg:flex block items-center justify-center menu ${menuOpen ? "menu-open" : ""
                }`}
            >
              <li className="menu-item"><NavDropdown /></li>
              <li className="menu-item">
                <Link href={"/#features"} className='text-sm py-2 inline-block font-inter transition hover:text-white text-white/60'>Feature</Link>
              </li>
              <li className="menu-item">
                <Link href={"/#benefits"} className='text-sm py-2 inline-block font-inter transition hover:text-white text-white/60'>Benefits</Link>
              </li>
              <li className="menu-item">
                <Link href={"/#pricing"} className='text-sm py-2 inline-block font-inter transition hover:text-white text-white/60'>Pricing</Link>
              </li>
              <li className="menu-item">
                <Link href={"/About"} className='text-sm py-2 inline-block font-inter transition hover:text-white text-white/60'>About</Link>
              </li>
              <li className="menu-item">
                <Link href={"/Contact"} className='text-sm py-2 inline-block font-inter transition hover:text-white text-white/60'>Contact</Link>
              </li>
              <li className="menu-item">
                <Link href={"/Blog"} className='text-sm py-2 inline-block font-inter transition hover:text-white text-white/60'>Blog</Link>
              </li>

              {/* Mobile buttons */}
              <li className="lg:hidden block lg:mt-0 mt-4">
                <Link href={"#"} className='login-btn-shadow w-full transition hover:text-white border border-white/40 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-medium text-white/60 bg-black2 py-3 px-[18px]'>Log in</Link>
              </li>
              <li className="lg:hidden block lg:mt-0 mt-2">
                <Link href={"#"} className='login-btn-shadow w-full bg-linear-to-t from-white to-white hover:to-blue1 hover:from-blue2 hover:border-blue3 inner-shadow-xl transition duration-500 border border-white/40 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]'>Get Started</Link>
              </li>
            </ul>

            {/* Desktop buttons */}
            <div className="lg:inline-flex hidden gap-2 items-center">
              <Link href={"#"} className='login-btn-shadow transition hover:text-white border border-white/40 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-medium text-white/60 bg-black2 py-3 px-[18px]'>Log in</Link>
              <Link href={"#"} className='login-btn-shadow bg-linear-to-t from-white to-white hover:to-blue1 hover:from-blue2 hover:border-blue3 inner-shadow-xl transition duration-500 border border-white/40 h-10 leading-tight inline-flex items-center justify-center rounded-xl text-base font-inter font-bold text-black2 bg-white py-3 px-[18px]'>Get Started</Link>
            </div>
          </div>
        </nav>
        <div className="nav-line w-full h-[1] absolute bottom-0 left-0 z-0"></div>
      </div>
    </header>
  )
}
