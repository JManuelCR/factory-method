export interface AnalyticsService {
trackEvent(eventName: string, payload?: Record<string, Record<string, number>>): void;
}
