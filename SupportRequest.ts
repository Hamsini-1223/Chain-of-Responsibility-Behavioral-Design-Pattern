// SupportRequest.ts
export interface SupportRequest {
  issue: string;
  customer: string;
  complexity: number; // 1=easy, 2=medium, 3=hard
}
