import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
// API 함수 및 타입 import
import { analyzeJobPosting } from '../api/api';
import { AnalyzeRequest, AnalyzeResponse } from '../api/api.types';

// 1. 전 세계 국가 리스트 (가나다순)
const COUNTRY_LIST = [
    "가나", "가봉", "가이아나", "감비아", "과테말라", "그레나다", "그리스", "기니", "기니비사우", "나미비아", "나우루", "나이지리아", "남수단", "남아프리카공화국", "네덜란드", "네팔", "노르웨이", "뉴질랜드", "니우에", "니제르", "니카라과", "대만", "대한민국", "덴마크", "도미니카공화국", "도미니카연방", "독일", "동티모르", "라오스", "라이베리아", "라트비아", "러시아", "레바논", "레소토", "루마니아", "룩셈부르크", "르완다", "리비아", "리투아니아", "리히텐슈타인", "마다가스카르", "마셜제도", "마이크로네시아", "마카오", "말라위", "말레이시아", "말리", "멕시코", "모나코", "모로코", "모리셔스", "모리타니", "모잠비크", "몬테네그로", "몰도바", "몰디브", "몰타", "몽골", "미국", "미얀마", "바누아투", "바레인", "바베이도스", "바티칸", "바하마", "방글라데시", "베냉", "베네수엘라", "베트남", "벨기에", "벨라루스", "벨리즈", "보스니아헤르체고비나", "보츠와나", "볼리비아", "부룬디", "부르키나파소", "부탄", "북마케도니아", "불가리아", "브라질", "브루나이", "사모아", "사우디아라비아", "산마리노", "상투메프린시페", "세네갈", "세르비아", "세이셸", "세인트루시아", "세인트빈센트그레나딘", "세인트키츠네비스", "소말리아", "솔로몬제도", "수단", "수리남", "스리랑카", "스웨덴", "스위스", "스페인", "슬로바키아", "슬로베니아", "시리아", "시에라리온", "싱가포르", "아랍에미리트", "아르메니아", "아르헨티나", "아이슬란드", "아일랜드", "아제르바이잔", "아프가니스탄", "안도라", "알바니아", "알제리", "앙골라", "앤티가바부다", "에리트레아", "에스와티니", "에스토니아", "에콰도르", "에티오피아", "엘살바도르", "영국", "예멘", "오만", "오스트레일리아", "오스트리아", "온두라스", "요르단", "우간다", "우루과이", "우즈베키스탄", "우크라이나", "이라크", "이란", "이스라엘", "이집트", "이탈리아", "인도", "인도네시아", "일본", "자메이카", "잠비아", "적도기니", "조지아", "중국", "중앙아프리카공화국", "지부티", "짐바브웨", "차드", "체코", "칠레", "카메룬", "카보베르데", "카자흐스탄", "카타르", "캄보디아", "캐나다", "케냐", "코모로", "코스타리카", "코트디부아르", "콜롬비아", "콩고공화국", "콩고민주공화국", "쿠바", "쿠웨이트", "크로아티아", "키르기스스탄", "키리바시", "키프로스", "타지키스탄", "탄자니아", "태국", "튀르키예", "토고", "통가", "투르크메니스탄", "투발루", "튀니지", "트리니다드토바고", "파나마", "파라과이", "파키스탄", "파푸아뉴기니", "팔라우", "팔레스타인", "페루", "포르투갈", "폴란드", "프랑스", "피지", "핀란드", "필리핀", "헝가리", "호주", "홍콩"
];

// 2. 연락 채널 옵션 
const CONTACT_CHANNELS = [
    { label: "이메일 / 채용 플랫폼 (공식)", value: "이메일/플랫폼" },
    { label: "텔레그램 / 카카오톡 / SNS (메신저)", value: "텔레그램/SNS" },
];

// 3. 비자 유형 옵션 
const VISA_TYPES = [
    { label: "정식 취업 비자 (E-7 등)", value: "정식비자" },
    { label: "관광 비자 / 무비자 / 여행 비자", value: "관광비자" },
    { label: "비자 정보 없음 / 모름", value: "정보 없음" },
];

interface MainInputScreenProps {
    onAnalyze: (result: AnalyzeResponse) => void;
}

export function MainInputScreen({ onAnalyze }: MainInputScreenProps) {
    // --- State 관리 ---
    const [jobPosting, setJobPosting] = useState('');
    
    // 사용자 입력 State
    const [hasBusinessNumber, setHasBusinessNumber] = useState(false);
    const [businessNumber, setBusinessNumber] = useState<string | null>(null);
    const [country, setCountry] = useState('');
    const [contactChannel, setContactChannel] = useState('');
    const [visaType, setVisaType] = useState('');

    // API 상태 관리 (로딩, 에러)
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // 사업자번호 포맷팅 핸들러 (하이픈 자동 추가)
    const handleBusinessNumberChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const rawValue = e.target.value.replace(/[^\d]/g, '');
        let formattedValue = '';

        if (rawValue.length > 0) {
            formattedValue = rawValue.substring(0, 3);
        }
        if (rawValue.length > 3) {
            formattedValue += '-' + rawValue.substring(3, 5);
        }
        if (rawValue.length > 5) {
            formattedValue += '-' + rawValue.substring(5, 10);
        }
        setBusinessNumber(formattedValue);
    };

    // --- API 호출 핸들러 ---
    const handleAnalyzeClick = async () => {
        // 유효성 검사 
        if (!jobPosting.trim()) {
            alert("공고 원문을 입력해주세요.");
            return;
        }
        if (!country) {
            alert("근무 국가를 선택해주세요.");
            return;
        }

        setIsLoading(true);
        setError(null);

        // 요청 데이터 구성 
        const requestData: AnalyzeRequest = {
            raw_text: jobPosting,
            user_inputs: {
                country: country,
                // '없음' 선택 시 null, '있음'이지만 비어있으면 null 처리
                business_number: hasBusinessNumber && businessNumber && businessNumber.trim() !== '' 
                    ? businessNumber 
                    : null,
                // 사용자가 선택 안 했으면 기본값 할당 (또는 강제 가능)
                contact_channel: contactChannel || "이메일/플랫폼",
                visa_type: visaType || "정보 없음",
            }
        };

        try {
            // API 호출
            const result = await analyzeJobPosting(requestData);
            
            // 성공 시 부모(App.tsx)로 결과 데이터 전달
            onAnalyze(result);
            
        } catch (err: any) {
            console.error(err);
            setError(err.message || "분석 중 오류가 발생했습니다. 서버 상태를 확인해주세요.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6 pb-8">
            {/* Header */}
            <div className="text-center space-y-4">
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
                {/*사업자등록번호 (Business Number) */}
                <div className="glass-card p-4">
                    <div className="flex items-center justify-between mb-3">
                        <label className="text-[#EFEFEF]">사업자등록번호 유무</label>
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
                                    setBusinessNumber(null);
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
                            value={businessNumber || ''}
                            onChange={handleBusinessNumberChange}
                            placeholder="123-45-67890"
                            className="w-full bg-transparent text-[#EFEFEF] placeholder:text-[#EFEFEF]/30 outline-none border-t border-[#EFEFEF]/10 pt-3"
                            maxLength={12} // 하이픈 포함 12자리
                        />
                    )}
                </div>
                
                {/* 근무 국가 (Country Dropdown) */}
                <div className="glass-card p-4">
                    <label className="block text-[#EFEFEF] mb-2">
                        근무 국가
                    </label>
                    <div className="relative">
                        <select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className={`w-full bg-transparent outline-none appearance-none cursor-pointer ${
                                country ? 'text-[#EFEFEF]' : 'text-[#EFEFEF]/50'
                            }`}
                        >
                            <option value="" className="bg-[#1a1a1a]">
                                근무 국가를 선택하세요
                            </option>
                            {COUNTRY_LIST.map((nation) => (
                                <option
                                    key={nation}
                                    value={nation}
                                    className="bg-[#1a1a1a] text-[#EFEFEF]"
                                >
                                    {nation}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EFEFEF]/50 pointer-events-none" />
                    </div>
                </div>

                {/* 연락 채널 (Contact Channel Dropdown) */}
                <div className="glass-card p-4">
                    <label className="block text-[#EFEFEF] mb-2">
                        주요 연락 수단
                    </label>
                    <div className="relative">
                        <select
                            value={contactChannel}
                            onChange={(e) => setContactChannel(e.target.value)}
                            className={`w-full bg-transparent outline-none appearance-none cursor-pointer ${
                                contactChannel ? 'text-[#EFEFEF]' : 'text-[#EFEFEF]/50'
                            }`}
                        >
                            <option value="" className="bg-[#1a1a1a]">
                                연락 방식을 선택하세요
                            </option>
                            {CONTACT_CHANNELS.map((channel) => (
                                <option
                                    key={channel.value}
                                    value={channel.value}
                                    className="bg-[#1a1a1a] text-[#EFEFEF]"
                                >
                                    {channel.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EFEFEF]/50 pointer-events-none" />
                    </div>
                </div>

                {/* 비자 유형 (Visa Type Dropdown) */}
                <div className="glass-card p-4">
                    <label className="block text-[#EFEFEF] mb-2">
                        비자 지원 유형
                    </label>
                    <div className="relative">
                        <select
                            value={visaType}
                            onChange={(e) => setVisaType(e.target.value)}
                            className={`w-full bg-transparent outline-none appearance-none cursor-pointer ${
                                visaType ? 'text-[#EFEFEF]' : 'text-[#EFEFEF]/50'
                            }`}
                        >
                            <option value="" className="bg-[#1a1a1a]">
                                비자 종류를 선택하세요
                            </option>
                            {VISA_TYPES.map((visa) => (
                                <option
                                    key={visa.value}
                                    value={visa.value}
                                    className="bg-[#1a1a1a] text-[#EFEFEF]"
                                >
                                    {visa.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#EFEFEF]/50 pointer-events-none" />
                    </div>
                </div>

                
            </div>

           {/* Error Message Display */}
            {error && (
                <div className="mb-6 p-4 rounded-xl border border-[#FF453A]/50 bg-[#FF453A]/10 text-[#FF453A] text-center text-sm font-medium animate-pulse flex items-center justify-center gap-2">
                    <svg 
                        width="20" 
                        height="20" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {error}
                </div>
            )}

            {/* Primary Button */}
            <div className="flex justify-center">
                <button
                    onClick={handleAnalyzeClick}
                    disabled={isLoading}
                    className="gradient-button text-white px-8 py-4 rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? '분석 서버와 통신 중...' : 'AI로 위험도 분석하기'}
                </button>
            </div>
        </div>
    );
}