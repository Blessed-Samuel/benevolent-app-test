"use client";

import React, { useState, useEffect } from "react";
import { CARD_DATA } from "@/constant/cards";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import Button from "./Button";

export default function CardSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  //   // Auto-play functionality
  //   useEffect(() => {
  //     const interval = setInterval(() => {
  //       setCurrentIndex(prev => (prev + 1) % CARD_DATA.length);
  //     }, 5000);

  //     return () => clearInterval(interval);
  //   }, []);

  // Fade in animation
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + CARD_DATA.length) % CARD_DATA.length);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % CARD_DATA.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="py-10 flex items-center justify-center transition-colors duration-300">
      <div
        className={`w-full transition-all duration-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Card Container - Full width with overflow */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(calc(1.5% - ${currentIndex * 30}%))`,
                width: `${CARD_DATA.length * 30}%`,
              }}
            >
              {CARD_DATA.map((card, index) => (
                <div
                  key={card.id}
                  className={`relative group transition-all duration-700 ${"w-3/5"} ${
                    // Add spacing between cards except for the last card
                    index < CARD_DATA.length - 1 ? "pr-4 md:pr-6 lg:pr-8" : ""
                  }`}
                  style={{
                    flexBasis: `${(100 / CARD_DATA.length) * 2}%`,
                    flexShrink: 0,
                  }}
                >
                  <div className="h-64 md:h-72 lg:h-80 rounded-2xl overflow-hidden relative">
                    {/* Background Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${card.imageUrl})` }}
                    />

                    {/* Overlay for better text visibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-10 text-white z-10">
                      <div className="flex flex-col md:flex-row items-start md:items-end md:justify-between gap-6 md:gap-8">
                        {/* Text Content */}
                        <div className="flex-1">
                          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold transform transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                            {card.title}
                          </h2>

                          <p className="text-xs md:text-base opacity-90 max-w-full sm:max-w-3xl leading-snug transform transition-all duration-700 delay-100 translate-y-4 group-hover:translate-y-0">
                            {card.description}
                          </p>
                        </div>

                        {/* Button */}
                        <div className="flex-shrink-0">
                          <Button
                            primaryText="Try WAN 2.2"
                            hoverText="Try WAN 2.2"
                            // onClick={handleClick}
                            className="gap-1 px-6 py-2 text-[10px] sm:gap-2 h-10 sm:px-4 sm:py-2 sm:text-sm md:px-6 md:py-3 md:text-sm lg:px-8 lg:py-3"
                            aria-label="demo button"
                            variant="outline"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section with Indicators and Navigation */}
        <div className="flex items-center justify-between mt-6 md:mt-8 px-4 md:px-6">
          {/* Indicators - Center */}
          <div className="flex-1 flex justify-center">
            <div className="flex space-x-4">
              {CARD_DATA.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 md:w-2 md:h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-slate-700 dark:bg-blue-700 scale-125 shadow-lg"
                      : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 hover:scale-110"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Far Right */}
          <div className="flex gap-3">
            <button
              onClick={goToPrevious}
              className="bg-white cursor-pointer dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-700 dark:text-gray-300 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200 dark:border-gray-600"
              aria-label="Previous card"
            >
              <FaChevronLeft className="w-3 h-3" />
            </button>
            <button
              onClick={goToNext}
              className="bg-white cursor-pointer dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-slate-700 dark:text-gray-300 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 border border-gray-200 dark:border-gray-600"
            >
              <FaChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
