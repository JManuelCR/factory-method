import { InjectionToken } from "@angular/core";
import { AnalyticsService } from "./analytics.service";

export const ANALYTICS_SERVICE = new InjectionToken<AnalyticsService>('ANALYTICS_SERVICE');