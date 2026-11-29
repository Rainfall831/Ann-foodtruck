/**
 * Analytics stub — ready for GA4 / conversion hooks.
 * Do NOT load third-party scripts until analyticsConfig.enabled is true
 * and a real measurement ID is configured.
 */

import { analyticsConfig } from "@/data";

type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, payload?: AnalyticsPayload): void {
  if (!analyticsConfig.enabled || !analyticsConfig.gaMeasurementId) {
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics:stub]", name, payload ?? {});
    }
    return;
  }

  // FUTURE: window.gtag?.("event", name, payload);
  // FUTURE: window.dataLayer?.push({ event: name, ...payload });
}

export function trackCtaClick(cta: string, location: string): void {
  trackEvent("cta_click", { cta, location });
}

export function trackFormSubmit(form: string, success: boolean): void {
  trackEvent("form_submit", { form, success });
}

export function trackOutboundOrder(): void {
  trackEvent("outbound_order_click", { destination: "order_url" });
}
