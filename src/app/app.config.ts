import { ApplicationConfig } from '@angular/core';

import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { UsersService } from './core/users/users.service';
import { GoogleAnalyticsService } from './core/infrastructure/analytics/google-analytics.service';
import { DummyAnalyticsService } from './core/infrastructure/analytics/dummy-analytics.service';
import { API_SERVICE } from './core/services/api/api.token';
import { apiFactory } from './core/infrastructure/api/api-factory/api.factory';
import { ANALYTICS_SERVICE } from './core/services/analytics/analytics.token';
import { analyticsFactory } from './core/infrastructure/analytics/analytics.factory';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    UsersService,
    {
      provide: API_SERVICE,
      useFactory: apiFactory,
      deps: [UsersService],
    },
    GoogleAnalyticsService,
    DummyAnalyticsService,
    {
      provide: ANALYTICS_SERVICE,
      useFactory: analyticsFactory,
    },
  ],
};
