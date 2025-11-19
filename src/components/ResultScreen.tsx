import { useState } from 'react';
import { Share2, ThumbsUp, ThumbsDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

interface ResultScreenProps {
    onReset: () => void;
}

export function ResultScreen({ onReset }: ResultScreenProps) {
    const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

    const riskScore = 82; // 위험도

    const chartData = [
        //PieChart 데이터
        { name: 'Risk', value: riskScore },
        { name: 'Safe', value: 100 - riskScore },
    ];

    const riskFactors = [
        { label: "사업자번호 '휴폐업' 확인", value: 28 },
        { label: '비현실적 급여 제시', value: 19 },
    ];

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: '안전 구직 스캐너 분석 결과',
                text: `위험도 ${riskScore}% - 매우 위험`,
            });
        }
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Header with Share Button */}
            <div className="flex items-center justify-between">
                <h1 className="gradient-text">분석 결과</h1>
                <button
                    onClick={handleShare}
                    className="p-2.5 glass-card hover:glass-card-accent rounded-xl transition-all"
                >
                    <Share2 className="w-6 h-6 text-[#00c3ff]" />
                </button>
            </div>

            {/* Donut Chart */}
            <div className="glass-card p-8 relative overflow-hidden">
                {/* Background gradient accent */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        background:
                            'radial-gradient(circle at center, rgba(255, 69, 58, 0.3) 0%, transparent 70%)',
                    }}
                />
                <div className="relative">
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={80}
                                outerRadius={120}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                strokeWidth={0}
                            >
                                <Cell fill="url(#riskGradient)" />
                                <Cell fill="rgba(255, 255, 255, 0.08)" />
                            </Pie>
                            <defs>
                                <linearGradient
                                    id="riskGradient"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%"
                                >
                                    <stop offset="0%" stopColor="#FF453A" />
                                    <stop offset="50%" stopColor="#FF6B58" />
                                    <stop offset="100%" stopColor="#FF9F0A" />
                                </linearGradient>
                            </defs>
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Center Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-center"
                        >
                            <div
                                className="mb-2"
                                style={{
                                    fontSize: '3.5rem',
                                    lineHeight: '1',
                                    background:
                                        'linear-gradient(135deg, #FF453A 0%, #FF9F0A 100%)',
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                {riskScore}%
                            </div>
                            <div
                                className="text-[#FF453A]"
                                style={{ fontSize: '1.25rem' }}
                            >
                                매우 위험
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* XAI Explanation Section */}
            {/* <div className="glass-card p-6 space-y-4 relative overflow-hidden"> */}
            {/* Background accent */}
            {/*                 
                <div
                    className="absolute top-0 left-0 w-full h-1"
                    style={{
                        background:
                            'linear-gradient(90deg, #FF453A 0%, #FF9F0A 50%, #FF453A 100%)',
                    }}
                />
                <h2 className="text-[#EFEFEF]">AI가 발견한 핵심 위험 신호</h2>

                <div className="space-y-3">
                    {riskFactors.map((factor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 * index }}
                            className="space-y-2"
                        >
                            <div className="flex items-center justify-between text-[#EFEFEF]/90">
                                <span>{factor.label}</span>
                                <span
                                    style={{
                                        background:
                                            'linear-gradient(135deg, #FF453A 0%, #FF9F0A 100%)',
                                        WebkitBackgroundClip: 'text',
                                        backgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    +{factor.value}%
                                </span>
                            </div>
                            <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${factor.value}%` }}
                                    transition={{
                                        duration: 0.8,
                                        delay: 0.2 * index,
                                    }}
                                    className="h-full rounded-full"
                                    style={{
                                        background:
                                            'linear-gradient(90deg, #FF453A 0%, #FF6B58 50%, #FF9F0A 100%)',
                                        boxShadow:
                                            '0 0 10px rgba(255, 69, 58, 0.5)',
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div> */}

            {/* Feedback Section */}
            <div className="glass-card-accent p-6 space-y-4">
                <p className="text-[#EFEFEF] text-center">
                    이 분석이 도움이 되었나요?
                </p>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={() => setFeedback('up')}
                        className={`glass-card p-4 hover:scale-110 transition-all ${
                            feedback === 'up'
                                ? 'bg-gradient-to-br from-[#28CD41]/20 to-[#00c3ff]/20 border-[#28CD41]'
                                : ''
                        }`}
                    >
                        <ThumbsUp
                            className={`w-6 h-6 ${
                                feedback === 'up'
                                    ? 'text-[#28CD41]'
                                    : 'text-[#EFEFEF]'
                            }`}
                        />
                    </button>

                    <button
                        onClick={() => setFeedback('down')}
                        className={`glass-card p-4 hover:scale-110 transition-all ${
                            feedback === 'down'
                                ? 'bg-gradient-to-br from-[#FF9F0A]/20 to-[#FF453A]/20 border-[#FF9F0A]'
                                : ''
                        }`}
                    >
                        <ThumbsDown
                            className={`w-6 h-6 ${
                                feedback === 'down'
                                    ? 'text-[#FF9F0A]'
                                    : 'text-[#EFEFEF]'
                            }`}
                        />
                    </button>
                </div>
            </div>

            {/* Reset Button */}
            <button
                onClick={onReset}
                className="w-full glass-card p-4 text-[#EFEFEF] hover:glass-card-accent transition-all"
            >
                새로운 분석 시작
            </button>
        </div>
    );
}
