import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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
          <div className="relative w-28 h-28">
            <svg viewBox="0 0 140 140" className="w-full h-full">
              {/* Outer glow */}
              <circle cx="70" cy="70" r="60" fill="url(#logoGlow)" opacity="0.3" />
              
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
              <rect x="40" y="30" width="60" height="2" fill="url(#scanLine1)" opacity="0.4">
                <animate attributeName="y" values="30;110;30" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
              </rect>
              
              {/* Shield border glow */}
              <path 
                d="M70 20 L100 30 L100 60 Q100 85 70 110 Q40 85 40 60 L40 30 Z" 
                fill="none"
                stroke="#00c3ff"
                strokeWidth="1"
                opacity="0.5"
              >
                <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
              </path>
              
              {/* Floating particles around shield */}
              <circle cx="35" cy="45" r="1.5" fill="#00c3ff" opacity="0.8">
                <animate attributeName="cy" values="45;40;45" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="105" cy="50" r="1.5" fill="#8A2BE2" opacity="0.7">
                <animate attributeName="cy" values="50;45;50" dur="2.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="35" cy="90" r="1.5" fill="#007BFF" opacity="0.6">
                <animate attributeName="cy" values="90;85;90" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="105" cy="85" r="1.5" fill="#00c3ff" opacity="0.8">
                <animate attributeName="cy" values="85;80;85" dur="2.3s" repeatCount="indefinite" />
              </circle>
              
              {/* Gradients */}
              <defs>
                <radialGradient id="logoGlow">
                  <stop offset="0%" stopColor="#00c3ff" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#007BFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.2" />
                </radialGradient>
                
                <linearGradient id="shieldMainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00c3ff" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#007BFF" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.2" />
                </linearGradient>
                
                <linearGradient id="shieldInnerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00c3ff" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#007BFF" stopOpacity="0.2" />
                </linearGradient>
                
                <linearGradient id="shieldHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#00c3ff" stopOpacity="0.1" />
                </linearGradient>
                
                <linearGradient id="shieldStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00c3ff" />
                  <stop offset="50%" stopColor="#007BFF" />
                  <stop offset="100%" stopColor="#8A2BE2" />
                </linearGradient>
                
                <linearGradient id="scanLine1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="#00c3ff" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <h1 className="gradient-text">안전 구직 스캐너</h1>
        <p className="text-[#EFEFEF]/80">AI가 공공 데이터와 공고를 교차 분석합니다.</p>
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
          <label className="block text-[#EFEFEF] mb-2">근무 국가</label>
          <div className="relative">
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-transparent text-[#EFEFEF] outline-none appearance-none cursor-pointer"
            >
              <option value="" className="bg-[#1a1a1a] text-[#EFEFEF]">선택하세요</option>
              <option value="korea" className="bg-[#1a1a1a] text-[#EFEFEF]">대한민국</option>
              <option value="usa" className="bg-[#1a1a1a] text-[#EFEFEF]">미국</option>
              <option value="japan" className="bg-[#1a1a1a] text-[#EFEFEF]">일본</option>
              <option value="china" className="bg-[#1a1a1a] text-[#EFEFEF]">중국</option>
            </select>
            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EFEFEF]/50 pointer-events-none" />
          </div>
        </div>

        {/* Unrealistic Salary */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            <label className="text-[#EFEFEF]">비현실적 봉급 여부</label>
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