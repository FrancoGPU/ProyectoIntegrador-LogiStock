import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { environment } from '../environments/environment';

import { routes } from './app.routes';
import { MockInterceptor } from './mocks/mock.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    // 🎭 Registrar interceptor mock solo en desarrollo
    ...(environment.features.useMockData ? [
      {
        provide: HTTP_INTERCEPTORS,
        useClass: MockInterceptor,
        multi: true
      }
    ] : [])
  ]
};
