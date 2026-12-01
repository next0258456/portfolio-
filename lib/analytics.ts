export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-SDM4KQS4JS";

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (!GA_ID || typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", eventName, params);
}
