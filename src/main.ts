import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { DataService } from './app/services/data';

bootstrapApplication(App, appConfig)
  .then(() => {
    // Make DataService available globally for onclick handlers
    const injector = (window as any).ng?.getInjector?.();
    if (injector) {
      const dataService = injector.get(DataService);
      (window as any).dataService = dataService;
    }
  })
  .catch((err) => console.error(err));
