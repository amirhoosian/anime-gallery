"use client";
import {
  Bars3Icon,
  BookmarkIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  MoonIcon,
  SunIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useState, useEffect } from "react";
export const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 760) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="bg-neutral fixed top-0 left-0 right-0 z-50 h-15 flex justify-between items-center px-5">
      <div className="flex gap-4 items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="btn btn-ghost btn-circle md:hidden"
          aria-label="menu"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>

        <div
          className={`absolute top-14 inset-x-0 bg-base-100 border-b border-base-200 shadow z-50 w-full min-h-screen ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <ul className="w-full menu menu-vertical menu-md p-2  space-y-6 ">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Pages</a>
            </li>

            <li className="p-0">
              <details className="group">
                <summary className="flex items-center justify-between px-4 py-3 text-base leading-6 cursor-pointer">
                  <span>Browse</span>
                </summary>

                {/* بدنه زیرمنو */}
                <ul className="menu menu-sm bg-base-200/60 px-2 py-2 space-y-4">
                  <li>
                    <a className="py-2">Category</a>
                  </li>
                  <li>
                    <a className="py-2">Typography</a>
                  </li>
                  <li>
                    <a className="py-2">Download Now</a>
                  </li>
                  <li>
                    <a className="py-2">Web Documentation</a>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <a>Releases</a>
            </li>
          </ul>
        </div>

        {/* Logo */}
        <Image
          src="/animeHub.png"
          alt=""
          aria-hidden
          width={74}
          height={74}
          sizes="74px"
          className="rounded-full object-cover"
        />

        <ul className="hidden md:flex gap-4 items-center  text-sm text-base-content ">
          <li>
            <a href="">Home</a>
          </li>
          <li>
            <a href="">Page</a>
          </li>
          <li>
            <a href="">Anime</a>
          </li>
          <li className="relative group">
            <a className="flex items-center gap-2 cursor-pointer">
              Browse
              <ChevronDownIcon className="h-4 w-4" />
            </a>
            <ul
              className="absolute left-0 top-full hidden group-hover:block bg-base-100 rounded-box p-2 shadow z-50
      menu menu-sm  border border-base-200
      min-w-44"
            >
              <li>
                <a>Action</a>
              </li>
              <li>
                <a>Comedy</a>
              </li>
              <li>
                <a>Drama</a>
              </li>
            </ul>
          </li>

          <li>
            <a href="">Releases</a>
          </li>
        </ul>
      </div>

      <div className="flex gap-2 items-center">
        {/* Search */}
        <button className="btn btn-ghost btn-circle">
          <MagnifyingGlassIcon className="h-6 w-6" />
        </button>

        {/* Theme icon (فقط دارک) */}
        <button className="btn btn-ghost btn-circle relative">
          <BookmarkIcon className="h-6 w-6" />
          <span className="badge badge-xs badge-error absolute -top-1 -right-1">
            0
          </span>
        </button>

        {/* Profile */}
        <button className="btn btn-ghost btn-circle">
          <UserCircleIcon className="h-6 w-6" />
        </button>

        {/* Mobile menu */}
        <button className="btn btn-ghost btn-circle md:hidden">
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>
    </nav>
  );
};
