"use client"; // This is required because we are using onClick events

import Link from "next/link";
import React from "react";

const Navbar = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    // 1. Prevent the default behavior (jumping to the ID directly)
    e.preventDefault();

    // 2. Get the href attribute (e.g., "#work")
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*\#/, ""); // extract just the ID

    // 3. Find the element
    const elem = document.getElementById(targetId);

    // 4. Smooth scroll logic with offset
    if (elem) {
      // Determine offset based on screen width (Mobile vs Desktop)
      // On mobile (stacked menu), the header is taller (~140px)
      // On desktop, the header is shorter (~80px)
      const headerOffset = 60;

      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900 text-white px-4 z-50">
      <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-4 md:gap-0">
        <h1 className="text-lg md:text-xl font-black">NR</h1>

        <ul className="flex gap-4 md:gap-6 text-sm md:text-base py-2">
          <li>
            <Link
              href="#hero"
              onClick={handleScroll}
              className="hover:text-blue-400 block py-3"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="#work"
              onClick={handleScroll}
              className="hover:text-blue-400 block py-3"
            >
              Work
            </Link>
          </li>
          <li>
            <Link
              href="#about"
              onClick={handleScroll}
              className="hover:text-blue-400 block py-3"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              onClick={handleScroll}
              className="hover:text-blue-400 block py-3"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
