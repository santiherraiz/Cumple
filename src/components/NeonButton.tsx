"use client";

import React from "react";

type NeonColor = "pink" | "cyan" | "green";

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    color?: NeonColor;
    children: React.ReactNode;
    fullWidth?: boolean;
}

const colorMap: Record<NeonColor, { border: string; text: string; shadow: string; hoverBg: string }> = {
    pink: {
        border: "border-neon-pink",
        text: "text-neon-pink",
        shadow: "shadow-glow-pink",
        hoverBg: "hover:bg-neon-pink/20",
    },
    cyan: {
        border: "border-neon-cyan",
        text: "text-neon-cyan",
        shadow: "shadow-glow-cyan",
        hoverBg: "hover:bg-neon-cyan/20",
    },
    green: {
        border: "border-neon-green",
        text: "text-neon-green",
        shadow: "shadow-glow-green",
        hoverBg: "hover:bg-neon-green/20",
    },
};

export default function NeonButton({
    color = "cyan",
    children,
    fullWidth = false,
    className = "",
    ...props
}: NeonButtonProps) {
    const c = colorMap[color];

    return (
        <button
            className={`
        relative overflow-hidden
        border-2 ${c.border} ${c.text}
        bg-transparent ${c.hoverBg}
        hover:${c.shadow}
        px-8 py-3 rounded-lg
        font-bold uppercase tracking-widest
        transition-all duration-300 ease-out
        hover:scale-105 active:scale-95
        cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
            {...props}
        >
            {/* Glow backdrop on hover */}
            <span
                className={`
          absolute inset-0 opacity-0 hover:opacity-100
          transition-opacity duration-300
          bg-gradient-to-r from-transparent via-white/5 to-transparent
        `}
            />
            <span className="relative z-10">{children}</span>
        </button>
    );
}
