export type AnalyticsEventName =
  | 'nav_click'
  | 'project_filter'
  | 'case_study_open'
  | 'code_tab_switch'
  | 'code_copy'
  | 'system_layer_select'
  | 'theme_toggle'
  | 'contact_submit_attempt';

export interface AnalyticsAdapter {
  track: (event: AnalyticsEventName, properties?: Record<string, string | boolean>) => void;
}

/**
 * Privacy-first no-op analytics adapter by default.
 * Zero cookies, zero cross-site identifiers, zero PII transmission.
 * Wire a cookieless adapter (e.g., Plausible or self-hosted Umami) in one place when desired.
 */
const noopAdapter: AnalyticsAdapter = {
  track() {
    // Intentionally empty until an approved privacy-safe adapter is configured.
  },
};

export function trackEvent(
  event: AnalyticsEventName,
  properties?: Record<string, string | boolean>,
): void {
  if (typeof window === 'undefined') return;
  noopAdapter.track(event, properties);
}
