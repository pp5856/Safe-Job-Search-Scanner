// src/api/api.types.ts

// 요청 타입
export interface AnalyzeRequest {
  raw_text: string; // 공고 원문 
  user_inputs: {
    country: string; // 근무 국가
    business_number: string | null; // 사업자번호 (없으면 null)
    contact_channel: string; // 연락 채널
    visa_type: string; // 비자 유형
  };
}

// 응답: 4단계 등급과 확률
export interface AnalyzeResponse {
  risk_level: "안심" | "주의" | "위험" | "매우위험"; // 4단계 등급
  probability: number; // 0.0 ~ 1.0 확률
}

// (선택) 에러 응답 타입
export interface ApiErrorResponse {
  error: string;
}