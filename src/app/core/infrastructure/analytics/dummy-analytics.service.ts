import { Injectable } from "@angular/core";
import { AnalyticsService } from "../../services/analytics/analytics.service";

@Injectable()
export class DummyAnalyticsService implements AnalyticsService {
  trackEvent(eventName: string, payload?: Record<string, Record<string, number>>): void {
    console.log(`Analytics disable (dev mode): ${eventName}`);
  }
}