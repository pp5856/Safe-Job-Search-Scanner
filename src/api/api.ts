// src/api/api.ts

import axios, { AxiosError } from 'axios';
import { AnalyzeRequest, AnalyzeResponse, ApiErrorResponse } from './api.types';

// 백엔드 서버 주소 (FastAPI 기본 포트 8000 가정)
const apiClient = axios.create({
  baseURL: 'http://localhost:8000', 
  headers: {
    'Content-Type': 'application/json',
  },
});


//안전 구직 스캐너 분석 요청 
export const analyzeJobPosting = async (
  requestData: AnalyzeRequest
): Promise<AnalyzeResponse> => {


  // 실제 API 호출 부분
  /*try {
    // 엔드포인트 호출
    const response = await apiClient.post<AnalyzeResponse>(
      '/api/v1/predict', 
      requestData
    );
    return response.data;
    
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiErrorResponse>;
      // 백엔드 에러 메시지 또는 기본 메시지
      throw new Error(
        axiosError.response?.data?.error || '서버 통신 중 오류가 발생했습니다.'
      );
    } else {
      throw new Error('알 수 없는 오류가 발생했습니다.');
    }
  }*/


  // ---------------- [테스트 모드 시작] ----------------
    console.log("🚀 [MOCK API] 요청 데이터 전송됨:", requestData);
  // 가짜 응답을 2초 뒤에 돌려줍니다. (로딩 화면 테스트용)
  return new Promise((resolve) => {
    setTimeout(() => {
      // 원하는 테스트 시나리오에 맞춰 아래 값을 바꿔보세요!

      // 시나리오 A: '매우 위험' 결과
      // resolve({
      //   risk_level: "매우위험",
      //   probability: 0.95
      // });

      // 시나리오 B: '안심' 결과 (테스트할 때 주석 풀고 위를 주석 처리)
      
      resolve({
        risk_level: "안심",
        probability: 0.05
      });
      
    }, 1000); 
  });
  // ---------------- [테스트 모드 끝] ----------------
};