"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { IoMdNotifications } from "react-icons/io";
import { FaImage } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import { NAV_LINKS as navigation } from "@/constant/navbar";
import { ThemeToggle } from "../ui/ThemeToggle";
import { HiMoon, HiSun } from "react-icons/hi2";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Left: Logo */}
          <div className="flex items-center flex-1">
            <h1 className="text-xl font-bold dark:text-white">benevolent</h1>
          </div>

          {/* Center: NavLinks */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-2 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 py-2 px-4 rounded-xl">
              {navigation.map(item => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`p-2 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow"
                        : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-slate-700"
                    }`}
                    title={item.name}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center space-x-4 flex-1 justify-end">
            <button className="bg-gray-50 border border-gray-100 dark:border-slate-700 dark:bg-slate-800 flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white px-4 py-2 rounded-xl font-medium transition-colors duration-200">
              <FaImage className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              Gallery
            </button>
            <button className="bg-gray-50 border border-gray-100 dark:border-slate-700 dark:bg-slate-800 flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white px-4 py-2 rounded-xl font-medium transition-colors duration-200">
              <BiSupport className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              Support
            </button>
            <button
              className="p-2 rounded-xl border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors duration-200"
              aria-label="Notifications"
            >
              <IoMdNotifications className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </button>

            {/* Theme Toggle */}
            <ThemeToggle
              darkIcon={<HiSun className="h-5 w-5 text-yellow-500" />}
              lightIcon={<HiMoon className="h-5 w-5 text-gray-600" />}
            />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-6">
            <ThemeToggle
              darkIcon={<HiSun className="h-5 w-5 text-yellow-500" />}
              lightIcon={<HiMoon className="h-5 w-5 text-gray-600" />}
            />{" "}
            {/* theme toggle for mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 cursor-pointer dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="px-4 py-3 flex justify-center space-x-6">
            {navigation.map(item => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`p-3 rounded-xl transition-colors duration-200 ${
                    isActive
                      ? "bg-white dark:bg-slate-700 text-blue-600 shadow"
                      : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-slate-700"
                  }`}
                  title={item.name}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
          <div className="px-4 py-4 dark:border-slate-800">
            <button className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-full font-medium transition-colors duration-200">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
