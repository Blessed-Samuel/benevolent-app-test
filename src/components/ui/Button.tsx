"use client";

import { useState } from "react";

type ButtonProps = {
  primaryText: string;
  variant?: "blue" | "outline";
  hoverText?: string;
  onClick?: () => void;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  primaryText,
  variant = "blue",
  hoverText,
  onClick,
  className = "",
  ...props
}: ButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const variantStyles = {
    blue: "bg-blue-700 text-gray-200 dark:text-gray-200 hover:bg-blue-800",
    outline:
      "bg-gray-50 border-2 text-slate-900 dark:text-gray-100 border-none dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 hover:bg-gray-100",
  };

  return (
    <button
      type="button"
      aria-label={
        props["aria-label"] ??
        (isHovered ? hoverText ?? primaryText : primaryText)
      }
      aria-disabled={props.disabled}
      className={`
        ${variantStyles[variant]}
        inline-flex justify-center items-center px-4 py-2 md:px-3 h-10 md:h-12 rounded-full
        cursor-pointer font-medium text-sm transition-all duration-300 ease-out hover:-translate-y-0.5
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/20
        relative overflow-hidden
        ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={onClick}
      {...props}
    >

      {/* Rolling Text Container */}
      <div className="relative overflow-hidden h-10 md:h-12" aria-live="polite">
        <div
          className={`
            transition-transform duration-500 ease-out
            ${isHovered ? "-translate-y-12" : "translate-y-0"}
          `}
        >
          {/* Primary Text */}
          <div
            className="h-10 md:h-12 flex items-center justify-center whitespace-nowrap"
            aria-hidden={!!hoverText && isHovered}
          >
            {primaryText}
          </div>

          {/* Hover Text */}
          <div
            className="h-10 md:h-12 flex items-center justify-center whitespace-nowrap"
            aria-hidden={!isHovered}
          >
            {hoverText}
          </div>
        </div>
      </div>
    </button>
  );
};

export default Button;
