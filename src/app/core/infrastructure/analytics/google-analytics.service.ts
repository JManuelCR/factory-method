import { Injectable } from "@angular/core";
import { AnalyticsService } from "../../services/analytics/analytics.service";

@Injectable()
export class GoogleAnalyticsService implements AnalyticsService {
  trackEvent(eventName: string, payload?: Record<string, Record<string, number>>): void {
    console.log(`Google Analytics: Tracking event - ${eventName}`, payload);
  }
}
