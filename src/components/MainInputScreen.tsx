import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Logo } from './Logo';

interface MainInputScreenProps {
    onAnalyze: () => void;
}

export function MainInputScreen({ onAnalyze }: MainInputScreenProps) {
    const [jobPosting, setJobPosting] = useState('');
    const [hasBusinessNumber, setHasBusinessNumber] = useState(false);
    const [businessNumber, setBusinessNumber] = useState('');
    const [country, setCountry] = useState('');
    const [unrealisticSalary, setUnrealisticSalary] = useState(false);

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="text-center space-y-4">
                {/* Logo */}
                <div className="flex items-center justify-center mb-2">
                    <Logo className="relative w-28 h-28" />
                </div>
                <h1 className="gradient-text">안전 구직 스캐너</h1>
                <p className="text-[#EFEFEF]/80">
                    AI 분석으로 채용 공고의 위험도를 확인해 보세요.
                </p>
            </div>

            {/* Text Area Card */}
            <div className="glass-card p-4">
                <textarea
                    value={jobPosting}
                    onChange={(e) => setJobPosting(e.target.value)}
                    placeholder="의심스러운 공고 원문을 붙여넣으세요."
                    className="w-full h-40 bg-transparent text-[#EFEFEF] placeholder:text-[#EFEFEF]/50 resize-none outline-none"
                />
            </div>

            {/* Checklist */}
            <div className="space-y-3">
                {/* Business Number */}
                <div className="glass-card p-4">
                    <div className="flex items-center justify-between mb-3">
                        <label className="text-[#EFEFEF]">사업자등록번호</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setHasBusinessNumber(true)}
                                className={`px-3 py-1 rounded-lg transition-all text-sm ${
                                    hasBusinessNumber
                                        ? 'bg-[#007BFF] text-white'
                                        : 'bg-[#EFEFEF]/10 text-[#EFEFEF]/50 hover:bg-[#EFEFEF]/20'
                                }`}
                            >
                                예
                            </button>
                            <button
                                onClick={() => {
                                    setHasBusinessNumber(false);
                                    setBusinessNumber('');
                                }}
                                className={`px-3 py-1 rounded-lg transition-all text-sm ${
                                    !hasBusinessNumber
                                        ? 'bg-[#EFEFEF]/30 text-white'
                                        : 'bg-[#EFEFEF]/10 text-[#EFEFEF]/50 hover:bg-[#EFEFEF]/20'
                                }`}
                            >
                                아니오
                            </button>
                        </div>
                    </div>
                    {hasBusinessNumber && (
                        <input
                            type="text"
                            value={businessNumber}
                            onChange={(e) => setBusinessNumber(e.target.value)}
                            placeholder="123-45-67890"
                            className="w-full bg-transparent text-[#EFEFEF] placeholder:text-[#EFEFEF]/30 outline-none border-t border-[#EFEFEF]/10 pt-3"
                        />
                    )}
                </div>

                {/* Country Dropdown */}
                <div className="glass-card p-4">
                    <label className="block text-[#EFEFEF] mb-2">
                        근무 국가
                    </label>
                    <div className="relative">
                        <select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full bg-transparent text-[#EFEFEF] outline-none appearance-none cursor-pointer"
                        >
                            <option
                                value=""
                                className="bg-[#1a1a1a] text-[#EFEFEF]"
                            >
                                선택하세요
                            </option>
                            <option
                                value="korea"
                                className="bg-[#1a1a1a] text-[#EFEFEF]"
                            >
                                대한민국
                            </option>
                            <option
                                value="usa"
                                className="bg-[#1a1a1a] text-[#EFEFEF]"
                            >
                                미국
                            </option>
                            <option
                                value="japan"
                                className="bg-[#1a1a1a] text-[#EFEFEF]"
                            >
                                일본
                            </option>
                            <option
                                value="china"
                                className="bg-[#1a1a1a] text-[#EFEFEF]"
                            >
                                중국
                            </option>
                        </select>
                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EFEFEF]/50 pointer-events-none" />
                    </div>
                </div>

                {/* Unrealistic Salary */}
                <div className="glass-card p-4">
                    <div className="flex items-center justify-between">
                        <label className="text-[#EFEFEF]">
                            비현실적 봉급 여부
                        </label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setUnrealisticSalary(true)}
                                className={`px-3 py-1 rounded-lg transition-all text-sm ${
                                    unrealisticSalary
                                        ? 'bg-[#007BFF] text-white'
                                        : 'bg-[#EFEFEF]/10 text-[#EFEFEF]/50 hover:bg-[#EFEFEF]/20'
                                }`}
                            >
                                예
                            </button>
                            <button
                                onClick={() => setUnrealisticSalary(false)}
                                className={`px-3 py-1 rounded-lg transition-all text-sm ${
                                    !unrealisticSalary
                                        ? 'bg-[#EFEFEF]/30 text-white'
                                        : 'bg-[#EFEFEF]/10 text-[#EFEFEF]/50 hover:bg-[#EFEFEF]/20'
                                }`}
                            >
                                아니오
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Primary Button */}
            <div className="flex justify-center">
                <button
                    onClick={onAnalyze}
                    className="gradient-button text-white px-8 py-4 rounded-xl transition-all transform hover:scale-[1.02]"
                >
                    AI로 위험도 분석하기
                </button>
            </div>
        </div>
    );
}
