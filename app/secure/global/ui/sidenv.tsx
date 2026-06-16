"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function GlobalSidenvMainpg() {
  const divref = useRef<HTMLDivElement>(null);
  const [isopen, isopenSet] = useState(false);
  const [scroll, scrollSet] = useState(true);
  useEffect(() => {
    const scrollFnc = () => {
      if (window.scrollY == 0) {
        scrollSet(true);
      } else scrollSet(false);
    };
    const mousecFnc = (event: MouseEvent) => {
      if (divref.current && !divref.current.contains(event.target as Node))
        isopenSet(false);
    };
    window.addEventListener("scroll", scrollFnc);
    document.addEventListener("mousedown", mousecFnc);
    return () => {
      window.removeEventListener("scroll", scrollFnc);
      document.removeEventListener("mousedown", mousecFnc);
    };
  }, []);
  return (
    <div className="relative z-50">
      <div className="fixed flex" ref={divref}>
        {/* Side nav */}
        <div
          className={`bg-accent-100 absolute z-0 flex h-screen flex-col items-start justify-center gap-1.5 overflow-hidden duration-500 ${isopen ? "shadow-accent-300 w-screen px-3 shadow-lg md:w-64" : "w-0"}`}
        >
          <div className="hover:bg-accent-200 group flex h-10 w-full cursor-pointer items-center justify-start rounded-md px-1.5 whitespace-nowrap duration-300">
            <div className="whitespace-nowrap">Wellcome Home</div>
          </div>
          <div className="bg-accent-400 hover:bg-accent-500 group flex h-10 w-full cursor-pointer items-center justify-start rounded-md px-1.5 font-semibold whitespace-nowrap text-white duration-300">
            <div className="whitespace-nowrap">Passenger list</div>
          </div>
          <div className="hover:bg-accent-200 group flex h-10 w-full cursor-pointer items-center justify-start rounded-md px-1.5 whitespace-nowrap duration-300">
            <div className="whitespace-nowrap">Appendix data</div>
          </div>
        </div>

        {/* Icon side nav */}
        <div className="z-10 flex items-center justify-center">
          <div
            className={`group z-10 flex h-16 w-16 cursor-pointer items-center justify-center p-4 duration-500 ${scroll || isopen ? "opacity-100" : "opacity-40 hover:opacity-100"}`}
            onClick={() => isopenSet(!isopen)}
          >
            <div
              className={`absolute flex h-full w-full ${isopen ? "rotate-45" : ""} items-center justify-center duration-500`}
            >
              <div
                className={`bg-accent-500 absolute aspect-square origin-center rotate-90 rounded-full duration-500 ease-in-out ${
                  isopen
                    ? "group-hover:bg-accent-400 z-0 h-1 w-3 translate-y-6"
                    : "h-1.5 group-hover:translate-y-6"
                }`}
              />
              <div
                className={`bg-accent-500 absolute aspect-square origin-center -rotate-90 rounded-full duration-500 ease-in-out ${
                  isopen
                    ? "group-hover:bg-accent-400 z-0 h-1 w-3 -translate-y-6"
                    : "h-1.5 group-hover:-translate-y-6"
                }`}
              />
              <div
                className={`bg-accent-500 absolute aspect-square origin-center rounded-full duration-500 ease-in-out ${
                  isopen
                    ? "group-hover:bg-accent-400 z-0 h-1 w-3 translate-x-6"
                    : "h-1.5 group-hover:translate-x-6"
                }`}
              />
              <div
                className={`bg-accent-500 absolute aspect-square origin-center rounded-full duration-500 ease-in-out ${
                  isopen
                    ? "group-hover:bg-accent-400 z-0 h-1 w-3 -translate-x-6"
                    : "h-1.5 group-hover:-translate-x-6"
                }`}
              />
            </div>
            <div className="bg-accent-500 z-10 rounded-full p-2">
              <Image
                className="invert select-none"
                src="/lionairblack.png"
                width={1000}
                height={1000}
                alt=""
              />
            </div>
          </div>
          <div
            className={`text-prmary-300 pointer-events-none z-0 duration-500 ${isopen ? "opacity-100" : "-translate-x-full opacity-0"}`}
          >
            <div className="text-lg font-semibold">Internal control</div>
            <div>Data analyst Website</div>
          </div>
        </div>
      </div>
    </div>
  );
}
