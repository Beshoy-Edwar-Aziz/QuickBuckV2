import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { provideAuth0 } from '@auth0/auth0-angular';
import { loadInterceptor } from './core/interceptors/load-interceptor';
import { NgxSpinnerModule } from 'ngx-spinner';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,withInMemoryScrolling({scrollPositionRestoration:'top'}),withComponentInputBinding()), provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(),withInterceptors([authInterceptor,loadInterceptor])),
    provideToastr({progressBar:true,timeOut:2000}),
    importProvidersFrom(NgxSpinnerModule.forRoot({type:'ball-scale-multiple'})),
    (typeof(window)!=='undefined'?[
       provideAuth0({
      domain: "dev-u8mgjze8dgxrkhyq.us.auth0.com",
      clientId: "uGUGUPtEnkbQEmpjAjEm6sOaryAGocks",
      authorizationParams: {
        redirect_uri: `${window.location.origin}/auth/login`,
      },
    }),
    ]:[])
  ]
};
