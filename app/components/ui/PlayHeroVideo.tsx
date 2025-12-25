"use client";

import { useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";

const PlayHeroVideo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const videoUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ"; 

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-30">
        <button
          onClick={openModal}
          className="w-[73px] group hover:w-[244px] play-btn-outer h-[73px] transition-all duration-700 rounded-full cursor-pointer overflow-hidden flex items-center justify-center"
        >
          <span className="flex items-center justify-center gap-4 group-hover:w-[228px] w-[57px] h-[57px] transition-all duration-700 rounded-full play-btn-inner bg-gray-600">
            <svg
              className="ml-4 transition-all duration-700 group-hover:ml-0"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              style={{ width: "25px", height: "25px", fill: "white" }}
            >
              <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z" />
            </svg>

            <span className="text-white whitespace-nowrap font-inter text-center opacity-0 group-hover:opacity-100 transition-all duration-700 max-w-0 group-hover:max-w-full overflow-hidden">
              See Runexo in Action
            </span>
          </span>
        </button>
      </div>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-999" onClose={closeModal}>
          <div className="fixed inset-0 bg-black/70" />

          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="w-full max-w-[1140px] rounded-2xl overflow-hidden bg-black">
              {isOpen && (
                 <div className="w-full aspect-video">
                    {isOpen && (
                    <iframe
                        className="w-full h-full"
                        src={videoUrl}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                    ></iframe>
                    )}
                </div>
              )}
            </Dialog.Panel>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default PlayHeroVideo;
