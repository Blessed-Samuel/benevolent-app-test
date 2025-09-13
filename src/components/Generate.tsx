"use client";

import React from "react";
import { GENERATE_CARDS } from "@/constant/generate";
import Container from "./layout/Container";

const Generate = () => {
  return (
    <section className="py-10 lg:py-10">
      <Container>
        {/* Header */}
        <div className="text-start">
          <h1 className="text-3xl text-slate-900 dark:text-gray-200 font-bold mb-10">
            Generate
          </h1>

          {/* Settings Grid */}
          <div className="grid md:grid-cols-4 justify-content-center align-items-center gap-2">
            {GENERATE_CARDS.map((option, index) => (
              <div
                key={option.id}
                className={`group relative bg-gray-50 dark:bg-slate-800 backdrop-blur-sm rounded-xl p-4 sm:p-4 transition-all duration-500 hover:scale-95`}
                style={{
                  animationDelay: `${index * 150}ms`,
                  animation: "fadeInUp 0.8s ease-out forwards",
                }}
              >
                {/* Gradient border effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${option.color} rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    ></div>
                    
                <div className="relative flex justify-between items-center">
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className={`p-2 bg-gradient-to-br ${option.color} rounded-lg text-white transition-all duration-300 group-hover:scale-105`}
                    >
                      {option.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold tracking-tighter text-slate-900 dark:text-gray-200 transition-colors">
                          {option.title}
                        </h3>
                        {!option.available && (
                          <div className="bg-gradient-to-r from-blue-500 to-blue-500 text-white px-2 py-1 rounded-full text-[10px] font-medium">
                            New
                          </div>
                        )}
                      </div>
                      <p className="text-slate-400 text-xs font-manrope leading-relaxed">
                        {option.description}
                      </p>
                    </div>
                  </div>
                        
                  {/* Open Button for available items */}
                  {option && (
                    <div className="">
                      <button className="bg-gray-200/90 dark:bg-slate-700 cursor-pointer text-slate-900 dark:text-gray-200 px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105">
                        Open
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </Container>
    </section>
  );
};

export default Generate;
