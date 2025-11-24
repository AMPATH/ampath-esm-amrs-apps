import { ApplicationRef, enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { singleSpaAngular } from 'single-spa-angular';
import { Router, NavigationStart } from '@angular/router';
import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { singleSpaPropsSubject, SingleSpaProps } from './single-spa-props';

if (environment.production) {
  enableProdMode();
}

const lifecycles = singleSpaAngular({
  bootstrapFunction: async (singleSpaProps) => {
    singleSpaPropsSubject.next(singleSpaProps as SingleSpaProps);

    const ngModuleRef = await platformBrowserDynamic().bootstrapModule(AppModule, {
      ngZone: 'noop',
    });

    const appRef = ngModuleRef.injector.get(ApplicationRef);
    const router = ngModuleRef.injector.get(Router);

    const popstateListener = () => {
      appRef.tick();
    };
    window.addEventListener('popstate', popstateListener);

    // Subscribe to router events before initial navigation
    const routerSub = router.events.subscribe(() => {
      appRef.tick();
    });

    // Trigger initial navigation
    router.initialNavigation();
    appRef.tick();

    ngModuleRef.onDestroy(() => {
      window.removeEventListener('popstate', popstateListener);
      routerSub.unsubscribe();
    });

    return ngModuleRef;
  },
  template: '<my-app-root />',
  NgZone: 'noop',
  Router,
  NavigationStart,
});

export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;
