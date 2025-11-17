import React from 'react';

interface LogoProps {
    className?: string;
}

export function Logo({ className }: LogoProps) {
    return (
        <div className={className}>
            <svg viewBox="0 0 140 140" className="w-full h-full">
                {/* Outer glow */}
                <circle
                    cx="70"
                    cy="70"
                    r="60"
                    fill="url(#logoGlow)"
                    opacity="0.3"
                />

                {/* Shield shape - Main */}
                <path
                    d="M70 20 L100 30 L100 60 Q100 85 70 110 Q40 85 40 60 L40 30 Z"
                    fill="url(#shieldMainGradient)"
                    stroke="url(#shieldStroke)"
                    strokeWidth="2.5"
                />

                {/* Shield layer 2 - Inner */}
                <path
                    d="M70 30 L92 38 L92 60 Q92 80 70 100 Q48 80 48 60 L48 38 Z"
                    fill="url(#shieldInnerGradient)"
                    opacity="0.6"
                />

                {/* Shield layer 3 - Highlight */}
                <path
                    d="M70 35 L85 41 L85 58 Q85 72 70 88 Q55 72 55 58 L55 41 Z"
                    fill="url(#shieldHighlight)"
                    opacity="0.4"
                />

                {/* Scan line animation effect */}
                <rect
                    x="40"
                    y="30"
                    width="60"
                    height="2"
                    fill="url(#scanLine1)"
                    opacity="0.4"
                >
                    <animate
                        attributeName="y"
                        values="30;110;30"
                        dur="3s"
                        repeatCount="indefinite"
                    />
                    <animate
                        attributeName="opacity"
                        values="0.4;0.8;0.4"
                        dur="3s"
                        repeatCount="indefinite"
                    />
                </rect>

                {/* Shield border glow */}
                <path
                    d="M70 20 L100 30 L100 60 Q100 85 70 110 Q40 85 40 60 L40 30 Z"
                    fill="none"
                    stroke="#00c3ff"
                    strokeWidth="1"
                    opacity="0.5"
                >
                    <animate
                        attributeName="opacity"
                        values="0.3;0.8;0.3"
                        dur="2s"
                        repeatCount="indefinite"
                    />
                </path>

                {/* Floating particles around shield */}
                <circle cx="35" cy="45" r="1.5" fill="#00c3ff" opacity="0.8">
                    <animate
                        attributeName="cy"
                        values="45;40;45"
                        dur="2.5s"
                        repeatCount="indefinite"
                    />
                </circle>
                <circle cx="105" cy="50" r="1.5" fill="#8A2BE2" opacity="0.7">
                    <animate
                        attributeName="cy"
                        values="50;45;50"
                        dur="2.8s"
                        repeatCount="indefinite"
                    />
                </circle>
                <circle cx="35" cy="90" r="1.5" fill="#007BFF" opacity="0.6">
                    <animate
                        attributeName="cy"
                        values="90;85;90"
                        dur="3s"
                        repeatCount="indefinite"
                    />
                </circle>
                <circle cx="105" cy="85" r="1.5" fill="#00c3ff" opacity="0.8">
                    <animate
                        attributeName="cy"
                        values="85;80;85"
                        dur="2.3s"
                        repeatCount="indefinite"
                    />
                </circle>

                {/* Gradients */}
                <defs>
                    <radialGradient id="logoGlow">
                        <stop
                            offset="0%"
                            stopColor="#00c3ff"
                            stopOpacity="0.6"
                        />
                        <stop
                            offset="50%"
                            stopColor="#007BFF"
                            stopOpacity="0.4"
                        />
                        <stop
                            offset="100%"
                            stopColor="#8A2BE2"
                            stopOpacity="0.2"
                        />
                    </radialGradient>
                    <linearGradient
                        id="shieldMainGradient"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop
                            offset="0%"
                            stopColor="#00c3ff"
                            stopOpacity="0.4"
                        />
                        <stop
                            offset="50%"
                            stopColor="#007BFF"
                            stopOpacity="0.3"
                        />
                        <stop
                            offset="100%"
                            stopColor="#8A2BE2"
                            stopOpacity="0.2"
                        />
                    </linearGradient>
                    <linearGradient
                        id="shieldInnerGradient"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop
                            offset="0%"
                            stopColor="#00c3ff"
                            stopOpacity="0.5"
                        />
                        <stop
                            offset="100%"
                            stopColor="#007BFF"
                            stopOpacity="0.2"
                        />
                    </linearGradient>
                    <linearGradient
                        id="shieldHighlight"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop
                            offset="0%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.6"
                        />
                        <stop
                            offset="100%"
                            stopColor="#00c3ff"
                            stopOpacity="0.1"
                        />
                    </linearGradient>
                    <linearGradient
                        id="shieldStroke"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="#00c3ff" />
                        <stop offset="50%" stopColor="#007BFF" />
                        <stop offset="100%" stopColor="#8A2BE2" />
                    </linearGradient>
                    <linearGradient
                        id="scanLine1"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="transparent" />
                        <stop offset="50%" stopColor="#00c3ff" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
}
