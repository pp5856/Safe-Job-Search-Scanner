import { motion } from 'motion/react';

export function AnalysisLoadingScreen() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8">
            {/* Radar Animation */}
            <div className="relative w-56 h-56">
                {/* Outer circle - cyan */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(0, 195, 255, 0.2) 0%, transparent 70%)',
                        border: '2px solid rgba(0, 195, 255, 0.4)',
                    }}
                    animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.4, 0, 0.4],
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />

                {/* Middle circle - blue */}
                <motion.div
                    className="absolute inset-6 rounded-full"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(0, 123, 255, 0.3) 0%, transparent 70%)',
                        border: '2px solid rgba(0, 123, 255, 0.6)',
                    }}
                    animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.6, 0, 0.6],
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.4,
                    }}
                />

                {/* Inner circle - purple */}
                <motion.div
                    className="absolute inset-12 rounded-full"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(138, 43, 226, 0.4) 0%, transparent 70%)',
                        border: '2px solid rgba(138, 43, 226, 0.8)',
                    }}
                    animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.8, 0, 0.8],
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 0.8,
                    }}
                />

                {/* Center gradient orb */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        className="w-12 h-12 rounded-full"
                        style={{
                            background:
                                'linear-gradient(135deg, #00c3ff 0%, #007BFF 50%, #8A2BE2 100%)',
                            boxShadow: '0 0 40px rgba(0, 195, 255, 0.8)',
                        }}
                        animate={{
                            boxShadow: [
                                '0 0 40px rgba(0, 195, 255, 0.8)',
                                '0 0 60px rgba(138, 43, 226, 0.8)',
                                '0 0 40px rgba(0, 195, 255, 0.8)',
                            ],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                </div>

                {/* Rotating multi-color radar lines */}
                <motion.div
                    className="absolute top-1/2 left-1/2 w-28 h-1 origin-left"
                    style={{
                        background:
                            'linear-gradient(to right, rgba(0, 195, 255, 0.9), transparent)',
                        transformOrigin: '0% 50%',
                    }}
                    animate={{
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 w-28 h-1 origin-left"
                    style={{
                        background:
                            'linear-gradient(to right, rgba(138, 43, 226, 0.8), transparent)',
                        transformOrigin: '0% 50%',
                    }}
                    animate={{
                        rotate: [120, 480],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 w-28 h-1 origin-left"
                    style={{
                        background:
                            'linear-gradient(to right, rgba(0, 123, 255, 0.9), transparent)',
                        transformOrigin: '0% 50%',
                    }}
                    animate={{
                        rotate: [240, 600],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
            </div>

            {/* Loading Text */}
            <div className="text-center space-y-3">
                <motion.p
                    className="gradient-text text-lg"
                    animate={{
                        opacity: [1, 0.6, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    위험도 측정 중...
                </motion.p>
                <div className="flex items-center justify-center gap-2">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-2 h-2 rounded-full"
                            style={{
                                background:
                                    i === 0
                                        ? '#00c3ff'
                                        : i === 1
                                        ? '#007BFF'
                                        : '#8A2BE2',
                            }}
                            animate={{
                                y: [0, -10, 0],
                                opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
