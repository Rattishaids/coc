/**
 * Provisional API transport and SSE event contract definitions.
 * Status: Awaiting backend API contract confirmation.
 */

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  requestId?: string;
  timestamp: string;
  isMockData?: boolean;
}

export interface ApiErrorPayload {
  code: string;
  message: string;
  status: number;
  details?: Record<string, unknown>;
}

export interface SseEventMessage<T = unknown> {
  event: string;
  data: T;
  receivedAt: string;
}
