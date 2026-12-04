import { resolveApiBaseUrl } from '@/services/api/apiClient';
import type { SseEventMessage } from '@/types/api';

export type SseConnectionState = 'disconnected' | 'connecting' | 'connected' | 'error';

export interface SseSubscriptionOptions<T = unknown> {
  endpointPath: string;
  eventNames?: string[];
  onMessage: (message: SseEventMessage<T>) => void;
  onStateChange?: (state: SseConnectionState) => void;
  onError?: (error: Event) => void;
}

/**
 * Server-Sent Events (SSE) abstraction for future real-time agent reasoning streams.
 */
export class EventStreamClient {
  private source: EventSource | null = null;
  private state: SseConnectionState = 'disconnected';

  public getState(): SseConnectionState {
    return this.state;
  }

  public connect<T = unknown>(options: SseSubscriptionOptions<T>): () => void {
    this.disconnect();

    const baseUrl = resolveApiBaseUrl();
    const url = baseUrl ? `${baseUrl}${options.endpointPath}` : options.endpointPath;

    if (typeof EventSource === 'undefined') {
      this.setState('error', options.onStateChange);
      return () => {};
    }

    this.setState('connecting', options.onStateChange);
    const source = new EventSource(url);
    this.source = source;

    source.onopen = () => {
      this.setState('connected', options.onStateChange);
    };

    source.onerror = (event) => {
      this.setState('error', options.onStateChange);
      options.onError?.(event);
    };

    const handlePayload = (eventName: string, rawEvent: MessageEvent<string>) => {
      let parsed: T;
      try {
        parsed = JSON.parse(rawEvent.data) as T;
      } catch {
        parsed = rawEvent.data as unknown as T;
      }
      options.onMessage({
        event: eventName,
        data: parsed,
        receivedAt: new Date().toISOString(),
      });
    };

    source.onmessage = (event) => handlePayload('message', event);

    for (const customEvent of options.eventNames ?? []) {
      source.addEventListener(customEvent, (event) => {
        handlePayload(customEvent, event as MessageEvent<string>);
      });
    }

    return () => {
      this.disconnect();
    };
  }

  public disconnect(): void {
    if (this.source) {
      this.source.close();
      this.source = null;
    }
    this.state = 'disconnected';
  }

  private setState(
    next: SseConnectionState,
    onStateChange?: (state: SseConnectionState) => void
  ): void {
    this.state = next;
    onStateChange?.(next);
  }
}

export const eventService = new EventStreamClient();
