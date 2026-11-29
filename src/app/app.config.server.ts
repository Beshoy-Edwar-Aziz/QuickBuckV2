import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { AuthService } from '@auth0/auth0-angular';
import { EMPTY } from 'rxjs';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
       provide: AuthService,
      useValue: {
        idTokenClaims$: EMPTY,
        isAuthenticated$: EMPTY,
        user$: EMPTY,
        loginWithRedirect: () => {},
        logout: () => {},
    }
  }
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
