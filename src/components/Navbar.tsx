"use client";

import { useState } from "react";
import clsx from "clsx";
import GlassSurface from "../../components/GlassSurface";

interface NavbarProps {
  scrollToSection: (id: string) => void;
}

const Navbar = ({ scrollToSection }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const items = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (label: string, href: string) => {
    setActive(label);
    setIsOpen(false);

    setTimeout(() => {
      const id = href.replace("#", "");
      scrollToSection(id);
    }, 100);
  };

  return (
    <div className="fixed top-5 left-0 right-0 z-50 font-poppins">

     
      <div className="mx-auto w-[70%] hidden md:block">
        <GlassSurface
          width="100%"
          height={70}
          borderRadius={9999}
          displace={10}
          distortionScale={-120}
          redOffset={5}
          greenOffset={10}
          blueOffset={15}
          brightness={100}
          opacity={0.7}
          mixBlendMode="screen"
          className="px-4 sm:px-6 py-2 sm:py-3 flex items-center justify-between transition-all duration-300"
        >
          <div className="hidden md:block w-20" />

          <ul className="flex space-x-8 text-base mx-auto font-medium tracking-wide text-white">
            {items.map((item) => (
              <li
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                className={clsx(
                  "cursor-pointer relative transition-all duration-300 hover:text-gray-300 whitespace-nowrap",
                  active === item.label && "text-red-300 font-semibold"
                )}
              >
                {item.label}
                <span
                  className={clsx(
                    "absolute left-0 -bottom-1 h-[1.5px] bg-white transition-all duration-300",
                    active === item.label ? "w-full" : "w-0 hover:w-full"
                  )}
                />
              </li>
            ))}
          </ul>

          <div className="hidden md:block w-20" />
        </GlassSurface>
      </div>


      
      <div className="md:hidden flex items-center justify-between px-5 py-2">

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col gap-1"
        >
          <span className="w-6 h-0.5 bg-white rounded" />
          <span className="w-6 h-0.5 bg-white rounded" />
          <span className="w-6 h-0.5 bg-white rounded" />
        </button>
      </div>


      
      {isOpen && (
        <div
          className="
            md:hidden
            bg-white/20
            backdrop-blur-xl
            rounded-xl
            mt-2 mx-4 py-3
            overflow-hidden
            animate-[dropdown_0.25s_ease-out_forwards]
            opacity-0
          "
          style={{
            animation: "dropdown 0.25s ease-out forwards",
          }}
        >
          <style>{`
            @keyframes dropdown {
              0% {
                opacity: 0;
                transform: translateY(-10px) scaleY(0.9);
              }
              100% {
                opacity: 1;
                transform: translateY(0) scaleY(1);
              }
            }
          `}</style>

          <ul className="flex flex-col gap-4 text-white text-base tracking-wide p-3">
            {items.map((item) => (
              <li
                key={item.label}
                onClick={() => handleNavClick(item.label, item.href)}
                className="cursor-pointer transition-all hover:text-gray-300"
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
};

export default Navbar;
