import { useState } from 'react';
import { Share2, ThumbsUp, ThumbsDown, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';
import { AnalyzeResponse } from '../api/api.types';

interface ResultScreenProps {
    result: AnalyzeResponse; // 백엔드 데이터 받기
    onReset: () => void;
}

// 위험도 단계별 색상 및 멘트 설정 헬퍼 함수
const getRiskConfig = (level: string) => {
    switch (level) {
        case "안심":
            return {
                color: "#28CD41", // Green
                gradient: ["#28CD41", "#32D74B", "#00C3FF"],
                icon: CheckCircle,
                title: "안전한 공고로 보입니다",
                desc: "특이한 위험 신호가 발견되지 않았습니다."
            };
        case "주의":
            return {
                color: "#FFC107", // Amber/Yellow
                gradient: ["#FFC107", "#FFD60A", "#FF9F0A"],
                icon: Info,
                title: "주의가 필요합니다",
                desc: "일부 의심스러운 정황이 포착되었습니다. 꼼꼼히 확인하세요."
            };
        case "위험":
            return {
                color: "#FF9F0A", // Orange
                gradient: ["#FF9F0A", "#FF6B58", "#FF453A"],
                icon: AlertTriangle,
                title: "사기 위험이 높습니다",
                desc: "텔레그램 연락이나 비자 정보 등을 다시 한번 확인하세요."
            };
        case "매우위험":
        default:
            return {
                color: "#FF453A", // Red
                gradient: ["#FF453A", "#FF6B58", "#FF9F0A"],
                icon: AlertTriangle,
                title: "매우 위험한 공고입니다",
                desc: "즉시 지원을 중단하고, 절대 금전 거래를 하지 마세요."
            };
    }
};

export function ResultScreen({ result, onReset }: ResultScreenProps) {
    const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
    const [isReported, setIsReported] = useState(false);

    // 1. 백엔드 데이터 가공
    // probability(0.0 ~ 1.0) -> 백분율(0 ~ 100)
    const riskPercentage = Math.round(result.probability * 100);
    const config = getRiskConfig(result.risk_level);

    // 2. 차트 데이터 구성
    const chartData = [
        { name: 'Risk', value: riskPercentage },
        { name: 'Safe', value: 100 - riskPercentage },
    ];

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: '안전 구직 스캐너 분석 결과',
                text: `위험도 ${riskPercentage}% - ${result.risk_level}`,
            });
        } else {
            alert("공유하기 기능을 지원하지 않는 브라우저입니다.");
        }
    };

    const handleReport = () => {
        // 여기서 실제로는 /api/v1/report 로 요청을 보냅니다. (Pending 상태로 저장)
        // 지금은 UI 상으로만 처리합니다.
        if (!isReported && window.confirm("이 공고를 실제 사기 의심 사례로 신고하시겠습니까?\n(관리자 검토 후 학습 데이터로 활용됩니다)")) {
            setIsReported(true);
            alert("신고가 접수되었습니다. 안전한 구직 환경을 만들어주셔서 감사합니다.");
        }
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="gradient-text">분석 결과</h1>
                <button
                    onClick={handleShare}
                    className="p-2.5 glass-card hover:glass-card-accent rounded-xl transition-all"
                >
                    <Share2 className="w-6 h-6 text-[#00c3ff]" />
                </button>
            </div>

            {/* Donut Chart Card */}
            <div className="glass-card p-8 relative overflow-hidden">
                {/* Background Glow */}
                <div
                    className="absolute inset-0 opacity-20 transition-colors duration-500"
                    style={{
                        background: `radial-gradient(circle at center, ${config.color} 0%, transparent 70%)`,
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
                                <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor={config.gradient[0]} />
                                    <stop offset="50%" stopColor={config.gradient[1]} />
                                    <stop offset="100%" stopColor={config.gradient[2]} />
                                </linearGradient>
                            </defs>
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Center Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-center"
                        >
                            <div
                                className="mb-2 font-bold"
                                style={{
                                    fontSize: '3.5rem',
                                    lineHeight: '1',
                                    background: `linear-gradient(135deg, ${config.gradient[0]} 0%, ${config.gradient[2]} 100%)`,
                                    WebkitBackgroundClip: 'text',
                                    backgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                }}
                            >
                                {riskPercentage}%
                            </div>
                            <div
                                style={{ color: config.color, fontSize: '1.5rem', fontWeight: 'bold' }}
                            >
                                {result.risk_level}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Analysis Summary (Risk Factors 대체) */}
            <div className="glass-card p-6">
                <div className="flex items-center  gap-4">
                    <config.icon className="w-6 h-6" style={{ color: config.color }} />
                    <div>
                        <h3 className="text-lg font-semibold text-[#EFEFEF] mb-1">
                            {config.title}
                        </h3>
                        <p className="text-[#EFEFEF]/80 text-sm leading-relaxed">
                            {config.desc}
                        </p>
                    </div>
                </div>
                
                {/* 룰 기반 차단(100%)인 경우 추가 메시지 */}
                {riskPercentage === 100 && (
                    <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-200 text-xs">
                        🚨 <strong>시스템 감지:</strong> 외교부 여행금지 국가이거나, 폐업된 사업자 번호 등 명확한 위험 요인이 발견되었습니다.
                    </div>
                )}
            </div>

            {/* Feedback & Report Section */}
            <div className="glass-card-accent p-6 space-y-6">
                {/* Thumbs Up/Down */}
                <div className="space-y-3">
                    <p className="text-[#EFEFEF] text-center text-sm">
                        이 분석 결과가 도움이 되었나요?
                    </p>
                    <div className="flex items-center justify-center gap-4">
                        <button
                            onClick={() => setFeedback('up')}
                            className={`glass-card p-3 hover:scale-110 transition-all ${
                                feedback === 'up' ? 'bg-[#28CD41]/20 border-[#28CD41]' : ''
                            }`}
                        >
                            <ThumbsUp className={`w-8 h-8 ${feedback === 'up' ? 'text-[#28CD41]' : 'text-[#EFEFEF]'}`} />
                        </button>
                        <button
                            onClick={() => setFeedback('down')}
                            className={`glass-card p-3 hover:scale-110 transition-all ${
                                feedback === 'down' ? 'bg-[#FF453A]/20 border-[#FF453A]' : ''
                            }`}
                        >
                            <ThumbsDown className={`w-8 h-8 ${feedback === 'down' ? 'text-[#FF453A]' : 'text-[#EFEFEF]'}`} />
                        </button>
                    </div>
                </div>
                
               
                {/* Report Button (사용자 신고) */}
                <div className="text-center space-y-3">
                    <p className="text-[#EFEFEF] text-sm text-bold">
                        결과와 상관없이 사기가 확실한가요?
                    </p>
                    <button
                        onClick={handleReport}
                        aria-disabled={isReported}
                        className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 ease-in-out ${
                            isReported
                                ? 'bg-gray-600/50  text-[#EFEFEF] border-[#FF9F0A] cursor-not-allowed'
                                : 'transform hover:scale-[1.02] bg-transparent  text-[#FF453A] border-[#FF453A] hover:bg-[#FF453A] hover:text-white hover:border-transparent'
                        }`}
                    >
                        {isReported
                            ? '✅ 신고가 접수되었습니다'
                            : '🚨 실제 사기 공고로 신고하기'}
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