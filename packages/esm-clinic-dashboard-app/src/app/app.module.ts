import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { APP_BASE_HREF } from '@angular/common';

import { AppComponent } from './app.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
import { FormEntryModule } from '@openmrs/ngx-formentry';

import { SingleSpaPropsService } from './single-spa-props/single-spa-props.service';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './navigation/home/home.component';
import { ReportsComponent } from './navigation/reports/reports.component';

export function appBaseHrefFactory(singleSpaProps: SingleSpaPropsService): string {
  const basePath = singleSpaProps.getProp('basePath');
  const spaBase = window?.getOpenmrsSpaBase?.() ?? '/';
  
  // The routeRegex is "^clinic-dashboard", so the app is mounted at /openmrs/spa/clinic-dashboard
  // We need to set APP_BASE_HREF to this path so Angular router strips it and matches routes correctly
  let result = basePath;
  
  // If basePath is not provided, extract it from the current URL
  if (!result && window.location.pathname) {
    const pathname = window.location.pathname;
    // Match the pattern /openmrs/spa/clinic-dashboard
    const match = pathname.match(/^(\/openmrs\/spa\/clinic-dashboard)/);
    if (match) {
      result = match[1];
    }
  }
  
  // Fallback: construct from spaBase + 'clinic-dashboard'
  if (!result) {
    result = spaBase.endsWith('/') 
      ? `${spaBase}clinic-dashboard` 
      : `${spaBase}/clinic-dashboard`;
  }
  
  return result;
}

@NgModule({
  declarations: [AppComponent, EmptyRouteComponent, HomeComponent, ReportsComponent],
  imports: [
    BrowserModule,
    FormEntryModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    AppRoutingModule,
  ],
  providers: [
    SingleSpaPropsService,
    {
      provide: APP_BASE_HREF,
      useFactory: appBaseHrefFactory,
      deps: [SingleSpaPropsService],
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
