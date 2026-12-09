import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// appConfig fournit le routeur, HttpClient et l'intercepteur JWT.
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
