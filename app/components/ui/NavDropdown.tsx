'use client'

import { Menu, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import Link from "next/link";

export default function NavDropdown() {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative inline-block lg:w-auto w-full"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Menu as="div" className="relative">
        {({ open }) => (
          <>
            <Menu.Button
              className="text-sm cursor-pointer py-2 lg:inline-flex flex justify-between lg:w-auto w-full gap-2 items-center text-white/75 font-inter font-medium"
              aria-haspopup="true"
              aria-expanded={open || hover}
            >
              AI Apps
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`${open || hover ? "-rotate-180" : "rotate-0"} transition`}
                width={14}
                height={14}
                fill="none"
              >
                <path
                  d="M 3 5.5 L 7 9.5 L 11 5.5"
                  fill="transparent"
                  strokeWidth={2}
                  stroke="#888"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Menu.Button>

            <Transition
              as={Fragment}
              show={hover || open}
              enter="transition ease-out duration-150"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-100"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items
                className={`w-fit lg:min-w-[200px] min-w-full ai-app-dropdown lg:p-2.5 lg:mt-7 lg:-ml-14 lg:bg-gray-900/60 rounded-3xl lg:absolute static z-50 ${open || hover ? "menu-open" : ""
                  }`}
              >
                <ul className="w-full">
                  {[
                    { name: "Automatic1111", href: "/Automatic1111" },
                    { name: "Fooocus", href: "/Fooocus" },
                    { name: "InvokeAI", href: "/InvokeAI" },
                    { name: "ComfyUI", href: "/ComfyUI" },
                    { name: "RVC WebUI", href: "/RVCWebUI" },
                    { name: "FaceFusion WebUI", href: "/FaceFusion" },
                    { name: "Wan Video AI", href: "/WanVideoAI" },
                  ].map((item) => (
                    <li key={item.name} className="menu-item">
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            href={item.href}
                            className={`text-sm w-full hover:text-white leading-tight inline-flex items-center p-2.5 font-inter transition ${active ? "text-white" : "text-white/60"
                              }`}
                          >
                            {item.name}
                          </Link>
                        )}
                      </Menu.Item>
                    </li>
                  ))}

                  <li className="border-t border-white/10 menu-item">
                    <Menu.Item>
                      {({ active }) => (
                        <Link
                          href="/AiApps"
                          className={`text-sm w-full hover:text-white leading-tight inline-flex items-center justify-between p-2.5 pt-4 font-inter transition ${active ? "text-white" : "text-white/60"
                            }`}
                        >
                          View All
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="-rotate-90"
                            width={14}
                            height={14}
                            fill="none"
                          >
                            <path
                              d="M 3 5.5 L 7 9.5 L 11 5.5"
                              fill="transparent"
                              strokeWidth={2}
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                      )}
                    </Menu.Item>
                  </li>
                </ul>
              </Menu.Items>
            </Transition>
          </>
        )}
      </Menu>
    </div>
  );
}
