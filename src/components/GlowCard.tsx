import React from "react";

type GlowColor = "pink" | "cyan" | "green";

interface GlowCardProps {
    children: React.ReactNode;
    color?: GlowColor;
    className?: string;
}

const glowBorderMap: Record<GlowColor, string> = {
    pink: "border-neon-pink/30 shadow-glow-pink",
    cyan: "border-neon-cyan/30 shadow-glow-cyan",
    green: "border-neon-green/30 shadow-glow-green",
};

export default function GlowCard({
    children,
    color = "cyan",
    className = "",
}: GlowCardProps) {
    return (
        <div
            className={`
        relative
        bg-dark-card/80 backdrop-blur-md
        border ${glowBorderMap[color]}
        rounded-2xl p-8
        transition-shadow duration-500
        hover:shadow-lg
        ${className}
      `}
        >
            {children}
        </div>
    );
}
