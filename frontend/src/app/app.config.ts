import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  provideClientHydration,
  withEventReplay
} from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import {
  provideHttpClient,
  withInterceptorsFromDi,
  withFetch
} from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // ✅ Manejo global de errores
    provideBrowserGlobalErrorListeners(),

    // ✅ Optimización de detección de cambios
    provideZoneChangeDetection({ eventCoalescing: true }),

    // ✅ Configuración de rutas
    provideRouter(routes),

    // ✅ Hidratación (SSR opcional)
    provideClientHydration(withEventReplay()),

    // ✅ Configuración moderna de HttpClient con fetch API
    provideHttpClient(withInterceptorsFromDi(), withFetch()),

    // ✅ Animaciones (reemplaza a BrowserAnimationsModule)
    provideAnimations(),

    // ✅ Configuración de Toastr global
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      progressBar: true,
      closeButton: true
    })
  ]
};
