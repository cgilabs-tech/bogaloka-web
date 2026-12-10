import type {
  AnalyticsEvent,
  AnalyticsPayload,
} from "@/types";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Analytics abstraction. No third-party script is loaded by default.
 * Once a provider and consent policy are approved, forward these events
 * from this single function.
 */
export function trackEvent(
  event: AnalyticsEvent,
  payload: AnalyticsPayload = {},
) {
  if (typeof window === "undefined") return;

  const detail = {
    event,
    ...payload,
    timestamp: new Date().toISOString(),
  };

  window.dataLayer?.push(detail);

  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", detail);
  }
}
