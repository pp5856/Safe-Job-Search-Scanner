// src/api/api.ts

import axios, { AxiosError } from 'axios';
// 1. v2.0 타입 import
import {
  AnalyzeRequest,
  AnalyzeResponse,
  ApiErrorResponse,
} from './api.types';

// 2. v2.0 baseURL로 수정 (v1: 5000 -> v2: 8000)
const apiClient = axios.create({
  baseURL: 'http://localhost:8000', // 명세서 예시의 8000 포트
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 공고 분석 API 호출 함수 
 * @param postingData - AnalyzeRequest (business_number: string | null)
 * @returns Promise<AnalyzeResponse> (risk_level: "안심" | "위험" | "주의" | "매우위험")
 */

export const analyzeJobPosting = async (
  postingData: AnalyzeRequest
): Promise<AnalyzeResponse> => {
  try {
    const response = await apiClient.post<AnalyzeResponse>(
      '/api/v1/check-scam', ///api/v1/check-scam
      postingData
    );

    return response.data;
  } catch (error) {
    // 에러 핸들링 
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiErrorResponse>;
      console.error(
        'API Error:',
        axiosError.response?.data?.error || axiosError.message
      );
      throw new Error(
        axiosError.response?.data?.error || 'API request failed'
      );
    } else {
      console.error('Unexpected Error:', error);
      throw new Error('An unexpected error occurred');
    }
  }
};