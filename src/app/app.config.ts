import { ApplicationConfig } from '@angular/core';
import { apiFactory } from './services/api-factory/api.factory';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { UsersService } from './users/users.service';
import { API_SERVICE } from './services/api.token';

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
  ],
};
