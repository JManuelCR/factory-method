import { isDevMode, inject } from '@angular/core';
import { AnalyticsService } from '../../services/analytics/analytics.service';
import { DummyAnalyticsService } from './dummy-analytics.service';
import { GoogleAnalyticsService } from './google-analytics.service';

export function analyticsFactory(): AnalyticsService {
  return isDevMode()
    ? inject(DummyAnalyticsService)
    : inject(GoogleAnalyticsService);
}
