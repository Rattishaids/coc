import axios, { type AxiosError, type AxiosInstance, type AxiosRequestConfig } from 'axios';
import type { ApiErrorPayload } from '@/types/api';

const DEFAULT_TIMEOUT_MS = 15_000;

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly isTimeout: boolean;
  public readonly details?: Record<string, unknown>;

  constructor(payload: ApiErrorPayload & { isTimeout?: boolean }) {
    super(payload.message);
    this.name = 'ApiClientError';
    this.status = payload.status;
    this.code = payload.code;
    this.isTimeout = Boolean(payload.isTimeout);
    this.details = payload.details;
  }
}

export function resolveApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL;
  return typeof configured === 'string' ? configured.trim().replace(/\/+$/, '') : '';
}

export function resolveApiTimeoutMs(): number {
  const raw = Number(import.meta.env.VITE_API_TIMEOUT_MS);
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_TIMEOUT_MS;
}

export function normalizeAxiosError(error: unknown): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ code?: string; message?: string; details?: Record<string, unknown> }>;
    const isTimeout = axiosErr.code === 'ECONNABORTED' || axiosErr.message.toLowerCase().includes('timeout');
    const status = axiosErr.response?.status ?? 0;
    const responseData = axiosErr.response?.data;

    return new ApiClientError({
      status,
      code: responseData?.code ?? (isTimeout ? 'REQUEST_TIMEOUT' : 'NETWORK_ERROR'),
      message:
        responseData?.message ??
        (isTimeout
          ? 'The War Room backend request timed out.'
          : axiosErr.message || 'Unable to reach the War Room API.'),
      details: responseData?.details,
      isTimeout,
    });
  }

  return new ApiClientError({
    status: 0,
    code: 'UNKNOWN_ERROR',
    message: error instanceof Error ? error.message : 'An unexpected error occurred.',
  });
}

export function createApiClient(baseURL: string = resolveApiBaseUrl()): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: resolveApiTimeoutMs(),
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(normalizeAxiosError(error))
  );

  return client;
}

export const apiClient = createApiClient();

export async function apiRequest<T>(config: AxiosRequestConfig): Promise<T> {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw normalizeAxiosError(error);
  }
}
